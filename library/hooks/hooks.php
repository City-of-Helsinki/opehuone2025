<?php

namespace Opehuone\Hooks;

/**
 * Add scripts to head
 *
 * @hook wp_head
 */
add_action(
	'wp_head',
	function () {
		?>
		<?php
	},
	999
);

/**
 * Add scripts to footer
 *
 * @hook wp_footer
 */
add_action(
	'wp_footer',
	function () {
		?>
		<?php
	},
	999
);

/**
 * Add scripts after opening body
 */
add_action(
	'wp_body_open',
	function () {
		?>
		<?php
	}, 1
);

add_filter(
	'excerpt_more',
	function () {
		return '...';
	}
);

/**
 * Redirect non-logged in users, just uncomment hook to have normal functionality
 */
function redirect_non_logged_in() {
	// No need for this is local/development envs
	if ( \wp_get_environment_type() === 'local' || \wp_get_environment_type() === 'development' ) {
		return;
	}

	if ( ! \is_user_logged_in() ) {
		\wp_redirect( wp_login_url() );
		exit;
	}
}

//add_action( 'template_redirect', __NAMESPACE__ . '\\redirect_non_logged_in' );

/**
 * Remove WordPress default logged out notice so only custom message is shown.
 *
 * @param \WP_Error $errors Login error container.
 * @return \WP_Error
 */
function remove_default_loggedout_message( $errors ) {
    if ( isset( $_GET['loggedout'] ) && 'true' === $_GET['loggedout'] ) {
        $errors->remove( 'loggedout' );
    }

    return $errors;
}
add_filter( 'wp_login_errors', __NAMESPACE__ . '\remove_default_loggedout_message' );

/**
 * Custom logged out message with link to login page
 * 
 * @param string $message The existing login message.
 * @return string Modified login message.
 */
function custom_logged_out_message( $message ) {
    if ( isset( $_GET['loggedout'] ) && 'true' === $_GET['loggedout'] ) {
        return '<div class="custom-login-message notice notice-info message"><p>Olet nyt kirjautunut ulos Opehuoneesta. <a href="' . esc_url( wp_login_url() ) . '">Tästä</a> linkistä pääset takaisin kirjautumaan.</p></div>';
    }

    return $message;
}
add_filter( 'login_message', __NAMESPACE__ . '\custom_logged_out_message' );

function render_dock_updater_button_in_acf( $field ) {
    echo '<h3>Päivitä käyttäjien dockit tästä</h3>';
    echo '<button id="dock-update-btn">Päivitä</button>';
}

// Update dock button to dock items acf field
add_action( 'acf/render_field/name=dock_items', __NAMESPACE__ . '\render_dock_updater_button_in_acf');

function render_dock_updater_js_admin_footer() {
    ?>
    <script type="text/javascript">
        (function ($) {
            var opehuone_ajax_url = '<?php echo admin_url( 'admin-ajax.php' ); ?>';
            var updateBtn = $('#dock-update-btn');
            var categoriesUpdateBtn = $('#oppiaste-categories-update-btn');
            var copyBtn = $('#training-copy-btn');
            updateBtn.on('click', function (e) {
                e.preventDefault();
                updateBtn.prop('disabled', true);
                updateBtn.text('Päivitetään...');

                $.ajax({
                    url: opehuone_ajax_url,
                    type: 'POST',
                    data: ({
                            action: 'update_dock_items',
                        }
                    ),
                    success: function () {
                        $('#dock-update-btn').text('Päivitetty!!');
                        updateBtn.prop('disabled', false);
                    }
                });
            });

            categoriesUpdateBtn.on('click', function (e) {
                e.preventDefault();
                categoriesUpdateBtn.prop('disabled', true);
                categoriesUpdateBtn.text('Päivitetään...');

                $.ajax({
                    url: opehuone_ajax_url,
                    type: 'POST',
                    data: ({
                            action: 'update_users_oppiaste_settings',
                        }
                    ),
                    success: function () {
                        categoriesUpdateBtn.text('Päivitetty!!');
                        categoriesUpdateBtn.prop('disabled', false);
                    }
                });
            });

            copyBtn.on('click', function (e) {
                e.preventDefault();
                copyBtn.prop('disabled', true);
                copyBtn.text('Kopioidaan...');
                var post_id = $(this).attr('data-training-id');

                $.ajax({
                    url: opehuone_ajax_url,
                    type: 'POST',
                    data: ({
                            postID: post_id,
                            action: 'copy_training_to_articles',
                        }
                    ),
                    success: function (content) {
                        console.log(content);
                        copyBtn.text('Kopioitu!!');
                        copyBtn.prop('disabled', false);
                    }
                });
            });
        })(jQuery);
    </script>
    <?php
}

add_action( 'admin_footer', __NAMESPACE__ . '\render_dock_updater_js_admin_footer' );

add_action( 'after_setup_theme', function () {
    register_nav_menus([
        'footer_top_menu' => __('Alatunnisteen ylävalikko', 'helsinki-universal'),
    ]);
} );

// add_action('helsinki_footer_bottom', function() {

// }, 10);

function increment_monthly_post_views() {
    if ( ! is_single() ) return; // only for single post pages

    global $post;
    if ( get_post_type( $post ) !== 'post' ) return;

    $post_id = $post->ID;
    $current_month = date('Y-m'); // e.g. 2025-08

    $stored_month = get_post_meta( $post_id, 'monthly_views_timestamp', true );
    $count = (int) get_post_meta( $post_id, 'monthly_views_count', true );

    if ( $stored_month !== $current_month ) {
        $count = 0;
        update_post_meta( $post_id, 'monthly_views_timestamp', $current_month );
    }

    $count++;
    update_post_meta( $post_id, 'monthly_views_count', $count );
}
add_action( 'wp', __NAMESPACE__ . '\increment_monthly_post_views' );

// If we try to access training archive page, redirect to the correct page
add_action( 'template_redirect', function() {
    if ( is_post_type_archive( 'training' ) ) {
        $page_id  = (int) get_field( 'trainings_page', 'option' );
        $page_url = get_permalink( $page_id );

        wp_safe_redirect( $page_url ?: home_url(), 301 );
        exit;
    }
});

// Remove post tags from posts
function remove_tags_from_posts() {
    unregister_taxonomy_for_object_type( 'post_tag', 'post' );
}
add_action( 'init', __NAMESPACE__ . '\remove_tags_from_posts' );

add_filter( 'comment_form_defaults', function( $defaults ) {
    $defaults['must_log_in'] = 'Sinun täytyy <a href="javascript:void(0)" onclick="window.wpo365.pintraRedirect.toMsOnline()">kirjautua sisään</a> kommentoidaksesi.';
    return $defaults;
});

add_filter( 'comment_reply_link', function( $link ) {
    if ( ! is_user_logged_in() ) {
        $link = '<a href="javascript:void(0)" onclick="window.wpo365.pintraRedirect.toMsOnline()">Kirjaudu sisään vastataksesi</a>';
    }
    return $link;
}, 10, 4 );

/**
 * Get first 35 words of the content if no excerpt found
 * Do this trimming only on front page, training and news archive pages
 *
 * On singular pages, show only the full excerpt if user has added one
 *
 */
add_filter( 'get_the_excerpt', function ( $excerpt, $post ) {
    $post = get_post( $post );
    if ( ! $post ) {
        return $excerpt;
    }

    // Detect if this is the main query on a single post page
    $is_main_single = is_single( $post ) && is_main_query();

    // On the actual single post page
    if ( $is_main_single ) {
        // Only show manual excerpt
        return $excerpt;
    }

    // For cards or custom loops (not the main single post), create excerpt from content if no manual excerpt found
    if ( ! $excerpt ) {
        $excerpt = wp_strip_all_tags( $post->post_content );
    }

    return wp_trim_words( $excerpt, 35, '...' );
}, 10, 2);

/**
 * Add cornerlabels to meta for Findkit search
 */
add_filter( 'findkit_page_meta', function ( $meta, $post ) {
    
    $cornerlabels = get_the_terms( $post->ID, 'cornerlabels' );
    if ( $cornerlabels && !is_wp_error( $cornerlabels ) ) {
        foreach ( $cornerlabels as $cornerlabel ) {
            $meta['tags'][] = 'opehuone-cornerlabel/' . $cornerlabel->slug;
        }
    }

	return $meta;
}, 10, 2 );