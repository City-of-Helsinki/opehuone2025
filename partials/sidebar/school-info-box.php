<?php
if ( ! is_user_logged_in() ) {
	return;
}
use Opehuone\Helpers;

use function \Opehuone\Helpers\the_svg;

$box_id     = 'school-info-box';
$open_boxes = is_user_logged_in() ? (array) get_user_meta( get_current_user_id(), 'open_accordions', true ) : array();
$is_open    = in_array( $box_id, $open_boxes, true );

$current_user          = wp_get_current_user();
$cornerlabels          = Opehuone_user_settings_reader::get_user_settings_key( 'cornerlabels' );
$user_data             = get_user_meta( $current_user->ID, 'user_data', true );
$school_name           = function_exists( 'OppiSchoolPicker\\get_school_name' ) ? OppiSchoolPicker\get_school_name( $user_data ) : '';
$school_url            = function_exists( 'OppiSchoolPicker\\get_school_url' ) ? OppiSchoolPicker\get_school_url( $user_data ) : '';
$school_lunch_url      = function_exists( 'OppiSchoolPicker\\get_lounas_url' ) ? OppiSchoolPicker\get_lounas_url( $user_data ) : '';
$school_internal_url   = function_exists( 'OppiSchoolPicker\\get_staff_internal_link' ) ? OppiSchoolPicker\get_staff_internal_link( $user_data ) : '';

if ( empty( $user_data ) ) {
	return;
}
?>

<div class="sidebar-box sidebar-box--coat-of-arms-light school-info-box">

	<h3 class="sidebar-box__sub-title">
		<button 
			class="sidebar-box__accordion-button<?php echo $is_open ? ' open' : ''; ?>"
			type="button"
			id="<?php echo esc_attr( $box_id ); ?>-button"
			data-box-id="<?php echo esc_attr( $box_id ); ?>"
			aria-expanded="<?php echo $is_open ? 'true' : 'false'; ?>"
			aria-controls="<?php echo esc_attr( $box_id ); ?>-opener">

			<span class="sidebar-box__accordion-button-title">
				<?php if ( ! empty( $school_name ) ) : ?>
					<?php echo $school_name; ?>
				<?php endif; ?>
			</span>

			<span class="sidebar-box__accordion-button__chevron-down-svg">
				<?php the_svg('icons/angle-down') ?>
			</span>
			
			<span class="sidebar-box__accordion-button__chevron-up-svg">
				<?php the_svg('icons/angle-up') ?>
			</span>
		</button>
	</h3>
	
	<div class="sidebar-box-opener" id="<?php echo esc_attr( $box_id ); ?>-opener" style="display: <?php echo $is_open ? 'block' : 'none'; ?>;">
		<div class="sidebar-box__sub-button">
			<?php if ( ! empty( $school_lunch_url ) ) : ?>
				<a href="<?php echo $school_lunch_url; ?>" class="button button--secondary" target="_blank">
					<?php Helpers\the_svg( 'icons/restaurant' ); ?>
					<?php esc_html_e( 'Ruokalista', 'helsinki-universal' ); ?>
					<?php Helpers\the_svg( 'icons/arrow-top-right' ); ?>
				</a>
			<?php endif; ?>
			<?php if ( ! empty( $school_url ) ) : ?>
				<a href="<?php echo $school_url; ?>" class="button button--secondary" target="_blank">
					<?php Helpers\the_svg( 'icons/company' ); ?>
					<?php esc_html_e( 'Oppilaitoksen verkkosivut', 'helsinki-universal' ); ?>
					<?php Helpers\the_svg( 'icons/arrow-top-right' ); ?>
				</a>
			<?php endif; ?>
			<?php if ( ! empty( $school_internal_url ) ) : ?>
				<a href="<?php echo $school_internal_url; ?>" class="button button--secondary" target="_blank">
					<?php Helpers\the_svg( 'icons/speechbubble-text' ); ?>
					<?php esc_html_e( 'Sisäinen sivusto', 'helsinki-universal' ); ?>
					<?php Helpers\the_svg( 'icons/arrow-top-right' ); ?>
				</a>
			<?php endif; ?>
		</div>
	</div>
</div>