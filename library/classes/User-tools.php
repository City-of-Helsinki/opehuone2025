<?php

class User_tools {
    private $user;
    private $all_tools = null;

    public function __construct() {
        $this->user = wp_get_current_user();
    }

    /**
     * Get all published tools (regardless of cornerlabels)
     */
    public function get_all_tools() {
        if ( null !== $this->all_tools ) {
            return $this->all_tools;
        }

        $this->all_tools = get_posts( 
            array(
                'post_type'      => 'tools',
                'post_status'    => 'publish',
                'posts_per_page' => -1,
                'orderby'        => 'title',
                'order'          => 'ASC',
            ) 
        );

        return $this->all_tools;
    }

    /**
     * Does the user have a recognised education level? Based on the school abbreviation.
     */
    private function user_has_education_level() {
        if ( 'oppiaste_term_default' === Oppiaste_checker::get_oppiaste_options_key() ) {
            return false;
        }

        return ! empty( Oppiaste_checker::get_oppiaste_options_term_value() );
    }

    /**
     * Default active tool IDs (calculated once, then saved to user meta).
     * No recognised education level: ACF options "Opehuone asetukset" field "default_tools".
     * Otherwise: tools with the cornerlabel of the user's education level.
     */
    private function get_default_active_tool_ids() {
        
        // No education level: tools from ACF options page "Opehuone asetukset" field "default_tools"
        if ( ! $this->user_has_education_level() ) {
            return $this->get_fallback_default_tool_ids();
        }

        // Education level known: tools with that cornerlabel
        $terms = array_filter( array_map( 'intval', (array) Oppiaste_checker::get_oppiaste_options_term_value() ) );

        if ( empty( $terms ) ) {
            return array();
        }

        return array_map( 'intval', get_posts( array(
            'post_type'      => 'tools',
            'post_status'    => 'publish',
            'posts_per_page' => -1,
            'orderby'        => 'title',
            'order'          => 'ASC',
            'fields'         => 'ids',
            'tax_query'      => array(
                array(
                    'taxonomy' => 'cornerlabels',
                    'field'    => 'term_id',
                    'terms'    => $terms,
                ),
            ),
        ) ) );
    }

    /**
     * Get the fallback default tool IDs from the ACF options page "Opehuone asetukset" field "default_tools".
     */
    private function get_fallback_default_tool_ids() {
        $raw = get_field( 'default_tools', 'option' );
        $ids = array_map( 'intval', (array) $raw );

        // Keep ACF order, drop duplicates, unpublished and non-tool posts
        $valid_ids = array_map( 'intval', wp_list_pluck( $this->get_all_tools(), 'ID' ) );

        return array_values( array_intersect( array_unique( array_filter( $ids ) ), $valid_ids ) );
    }

    /**
     * Get the user's active tools, falling back to default active tools if none are stored.
     */
    public function get_user_active_tools() {
        $valid_ids = array_map( 'intval', wp_list_pluck( $this->get_all_tools(), 'ID' ) );

        $stored = get_user_meta( $this->user->ID, 'user_active_tools', true );

        if ( ! is_array( $stored ) ) {
            $defaults = $this->get_default_active_tool_ids();

            if ( is_user_logged_in() ) {
                update_user_meta( $this->user->ID, 'user_active_tools', $defaults );
            }

            return $defaults;
        }

        $stored = array_map( 'absint', $stored );
        return array_values( array_intersect( $stored, $valid_ids ) );
    }

    public function save_user_active_tools( array $tool_ids ) {
        $sanitized = array_values( array_filter( array_map( 'absint', $tool_ids ) ) );
        update_user_meta( $this->user->ID, 'user_active_tools', $sanitized );
    }
}