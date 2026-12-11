<?php

class User_settings {
	private static $user_id;

	public function __construct() {
		$current_user  = wp_get_current_user();
		self::$user_id = $current_user->ID;
	}

	public static function get_user_dock( $key = 'user_dock_items' ) {
		$user_dock = get_user_meta( self::$user_id, $key, true ) ? get_user_meta( self::$user_id, $key, true ) : false;

		if ( false === $user_dock ) {
			// Need to get default dock set
			$new_dock = self::get_default_dock_items();

			update_user_meta( self::$user_id, $key, $new_dock );

			return $new_dock;
		} else {
			return $user_dock;
		}
	}

	public static function get_single_dock_items( $dock_id ) {
		$response = self::get_api_response( 'dock-items' );

		if ( false === $response ) {
			return false;
		}

		return $response->{$dock_id};
	}

	public static function get_api_response( $path = '' ) {
		$api_response      = wp_remote_get( get_rest_url() . "wp/v2/{$path}" );
		$api_response_body = wp_remote_retrieve_body( $api_response );

		if ( ! is_wp_error( $api_response_body ) ) {
			return json_decode( $api_response_body );
		} else {
			return false;
		}
	}

	public static function update_dock_sorting( $list, $user_id ) {
		$list_to_save = [];
		foreach ( $list as $dock_item ) {
			$this_row       = self::get_single_dock_items( $dock_item );
			$list_to_save[] = [
				'id'         => $dock_item,
				'title'      => $this_row->title,
				'first_char' => $this_row->first_char,
				'url'        => $this_row->url,
				'icon_url'   => $this_row->icon_url,
			];
		}
		update_user_meta( $user_id, 'user_dock_items', $list_to_save );
	}

	public static function update_user_settings( $data, $user_id ) {
		update_user_meta( $user_id, 'user_opehuone_settings', $data );
	}
	
	public function get_user_settings() {
		$user_settings = get_user_meta( self::$user_id, 'user_opehuone_settings', true ) ? get_user_meta( self::$user_id, 'user_opehuone_settings', true ) : false;

		if ( false === $user_settings ) {
			// Need to get default set
			$default_user_settings = [
				'theme'                   => 'light',
				'highlight_color'         => 'metro',
				'header_color'            => 'light',
				'what_to_show_categories' => [
					'category'     => Utils()->get_all_term_ids_of_taxonomy( 'category' ),
					'cornerlabels' => Oppiaste_settings_updater::get_oppiaste_array(),
					'article_lang' => Utils()->get_all_term_ids_of_taxonomy( 'article_lang' ),
				],
			];

			update_user_meta( self::$user_id, 'user_opehuone_settings', $default_user_settings );

			return $default_user_settings;
		} else {
			return $user_settings;
		}
	}

	public static function get_user_own_links( $user_id ) {
		$user_links = get_user_meta( $user_id, 'user_opehuone_own_links', true ) ? get_user_meta( $user_id, 'user_opehuone_own_links', true ) : false;

		if ( false === $user_links ) {
			// Need to get default set
			$default_user_own_links = [
				'removed_default_urls' => [],
				'added_custom_links'   => [],
			];

			update_user_meta( $user_id, 'user_opehuone_own_links', $default_user_own_links );

			return $default_user_own_links;
		} else {
			return $user_links;
		}
	}

	public static function get_default_dock_items() {
		$items = [];

		if ( have_rows( 'dock_items', 'option' ) ) {
			while ( have_rows( 'dock_items', 'option' ) ) {
				the_row();
				$dock_title = get_sub_field( 'dock_title' );
				$first_char = substr( $dock_title, 0, 1 );
				$dock_icon  = get_sub_field( 'dock_icon' );
				$icon_url   = wp_get_attachment_image_src( $dock_icon, 'full' );
				$dock_url   = get_sub_field( 'dock_url' );

				$args = [
					'id'         => sanitize_title( $dock_title ),
					'title'      => $dock_title,
					'url'        => $dock_url,
					'icon_url'   => $icon_url[0],
					'first_char' => $first_char,
				];

				$items[] = $args;
			}
		}

		return $items;
	}

	/**
	 * Get links for user, sorted alphabetically. Used by the links-box template partial.
	 *
	 * @param int    $user_id User ID.
	 * @param string $type    Which links to return: 'all' (default), 'default' or 'custom'.
	 * @return array[]
	 */
	public static function get_sorted_links_for_user( $user_id, $type = 'all' ) {
		$own_links = self::get_user_own_links( $user_id );

		// Fallback to empty set if no data
		if ( ! is_array( $own_links ) ) {
			$own_links = array(
				'removed_default_urls' => array(),
				'added_custom_links'   => array(),
			);
		}

		$include_default = in_array( $type, array( 'all', 'default' ), true );
		$include_custom  = in_array( $type, array( 'all', 'custom' ), true );

		$all_links = array();

		// Default links
		if ( $include_default ) {
			// Get pre-selected default term based on oppiaste-checker value or fallback to ACF options
			$user_term_ids = (array) ( Oppiaste_checker::get_oppiaste_options_term_value() ?: array() );
			$user_term_ids = array_values( array_filter( array_map( 'intval', $user_term_ids ) ) );

			// ACF options ONLY if user has no terms
			$default_term_ids = array();
			if ( empty( $user_term_ids ) ) {
				$raw = get_field( 'oppiaste_term_default', 'option' );
				$raw = is_array( $raw ) ? $raw : ( $raw ? array( $raw ) : array() );
				foreach ( $raw as $t ) {
					$default_term_ids[] = ( $t instanceof \WP_Term ) ? (int) $t->term_id : (int) $t;
				}
				$default_term_ids = array_values( array_filter( $default_term_ids ) );
			}

			$link_terms = ! empty( $user_term_ids ) ? $user_term_ids : $default_term_ids;

			// Default query
			if ( ! empty( $link_terms ) ) {
				$args = array(
					'post_type'      => 'links',
					'posts_per_page' => -1,
					'tax_query'      => array(
						array(
							'taxonomy'         => 'cornerlabels',
							'field'            => 'term_id',
							'terms'            => $link_terms,
							'operator'         => 'IN',
							'include_children' => false,
						),
					),
				);

				$query = new \WP_Query( $args );

				if ( $query->have_posts() ) {
					while ( $query->have_posts() ) {
						$query->the_post();
						$link_array = get_field( 'link' );
						$url        = $link_array['url']   ?? '';
						$title      = $link_array['title'] ?? '';

						// Skip if user has removed this default link
						if ( in_array( $url, $own_links['removed_default_urls'], true ) ) {
							continue;
						}

						$all_links[] = array(
							'title'  => $title,
							'url'    => $url,
							'type'   => 'default',
							'legacy' => false,
						);
					}
				}
				wp_reset_postdata();
			}
		}

		// User-added custom links
		if ( $include_custom ) {
			foreach ( $own_links['added_custom_links'] as $row ) {
				$all_links[] = array(
					'title'  => $row['url_name'],
					'url'    => $row['url'],
					'type'   => 'custom',
					'legacy' => ! empty( $row['legacy'] ), // marks migrated links
				);
			}
		}

		// Order alphabetically
		usort( $all_links, function( $a, $b ) {
			return strcasecmp( $a['title'], $b['title'] );
		});

		return $all_links;
	}

	/**
	 * One-time migration: copy a user's legacy own services (from user_own_services table) into custom_links (that are used at links-box.php).
	 * Runs once per user!
	 *
	 * @param int $user_id User ID.
	 */
	public static function maybe_migrate_legacy_services( $user_id ) {
		global $wpdb;

		$user_id  = (int) $user_id;
		$flag_key = 'user_opehuone_services_migrated';

		if ( ! $user_id || get_user_meta( $user_id, $flag_key, true ) ) {
			return;
		}

		$table = $wpdb->prefix . 'user_own_services';

		// Table may not exist on every environment. esc_like because "_" is a wildcard in LIKE.
		$like = $wpdb->esc_like( $table );
		if ( $wpdb->get_var( $wpdb->prepare( 'SHOW TABLES LIKE %s', $like ) ) !== $table ) {
			update_user_meta( $user_id, $flag_key, time() );
			return;
		}

		$wpdb->last_error = '';

		$rows = $wpdb->get_results(
			$wpdb->prepare(
				"SELECT service_name, service_url FROM `$table` WHERE user_id = %d ORDER BY id ASC",
				$user_id
			)
		);

		// get_results() returns an empty array on error, so check last_error.
		// Do not set the flag, try again on next load.
		if ( '' !== $wpdb->last_error ) {
			return;
		}

		$own_links = self::get_user_own_links( $user_id );
		if ( ! is_array( $own_links ) ) {
			$own_links = array(
				'removed_default_urls' => array(),
				'added_custom_links'   => array(),
			);
		}
		if ( ! isset( $own_links['added_custom_links'] ) || ! is_array( $own_links['added_custom_links'] ) ) {
			$own_links['added_custom_links'] = array();
		}

		$normalize = function ( $u ) {
			return untrailingslashit( rawurldecode( trim( html_entity_decode( (string) $u, ENT_QUOTES ) ) ) );
		};

		// URLs already in the user's own links
		$seen = array();
		foreach ( $own_links['added_custom_links'] as $row ) {
			$seen[ $normalize( $row['url'] ?? '' ) ] = true;
		}

		$added = 0;

		foreach ( (array) $rows as $row ) {
			$name = mb_substr( sanitize_text_field( $row->service_name ), 0, 50 );
			$url  = esc_url_raw( trim( (string) $row->service_url ) );

			if ( '' === $name || '' === $url ) {
				continue;
			}

			$key = $normalize( $url );
			if ( isset( $seen[ $key ] ) ) {
				continue; // same URL already exists (also covers duplicates inside legacy rows)
			}
			$seen[ $key ] = true;

			$own_links['added_custom_links'][] = array(
				'url_name' => $name,
				'url'      => $url,
				'legacy'   => true,
			);
			$added++;
		}

		if ( $added > 0 ) {
			$saved = update_user_meta( $user_id, 'user_opehuone_own_links', $own_links );

			// update_user_meta() returns false on failure (or if the value is unchanged,
			// which cannot happen here because we just added rows). Retry on next load.
			if ( false === $saved ) {
				return;
			}
		}

		// Flag only after a successful save
		update_user_meta( $user_id, $flag_key, time() );
	}
}
