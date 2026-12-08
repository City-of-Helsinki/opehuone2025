<?php
use function \Opehuone\Helpers\the_svg;

$box_id     = 'favorites-box';
$open_boxes = is_user_logged_in() ? (array) get_user_meta( get_current_user_id(), 'open_accordions', true ) : array();
$is_open    = in_array( $box_id, $open_boxes, true );
?>

<div class="sidebar-box sidebar-box--tram-light user-favs-box">

	<?php if ( ! is_user_logged_in() ) : ?>
        <div class="sidebar-box__login-message">
			<h3 class="sidebar-box__sub-title"><?php esc_html_e( 'Omat tallennetut sisällöt', 'helsinki-universal' ); ?></h3>
			<p><?php esc_html_e( 'Kirjaudu sisään tallentaaksesi Opehuoneen sisältöjä suosikkeihisi sekä nähdäksesi tallentamasi sisällöt.', 'helsinki-universal' ); ?></p>
        </div>
	<?php else : ?>

		<h3 class="sidebar-box__sub-title">
			<button 
				class="sidebar-box__accordion-button<?php echo $is_open ? ' open' : ''; ?>"
				type="button"
				id="<?php echo esc_attr( $box_id ); ?>-button"
				data-box-id="<?php echo esc_attr( $box_id ); ?>"
				aria-expanded="<?php echo $is_open ? 'true' : 'false'; ?>"
				aria-controls="<?php echo esc_attr( $box_id ); ?>-opener">

				<span class="sidebar-box__accordion-button-title">
					<?php esc_html_e( 'Omat tallennetut sisällöt', 'helsinki-universal' ); ?>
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
			<div class="user-favs-content">
				<?php get_template_part( 'partials/sidebar/user-favs-content' ); ?>
			</div>
		<?php endif; ?>
	</div>
</div>
