<?php
use function \Opehuone\TemplateFunctions\get_user_cornerlabels_with_added_default_value;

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
     * Default active tool IDs: tools that match the user's cornerlabels.
     */
    private function get_default_active_tool_ids() {
        $user_cornerlabels = get_user_cornerlabels_with_added_default_value();

        // No cornerlabels = no default tools, everything goes to the inactive row
        if ( empty( $user_cornerlabels ) ) {
            return array();
        }

        return array_map( 'intval', get_posts( 
            array(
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
                        'terms'    => $user_cornerlabels,
                    ),
                ),
            ) 
        ) );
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