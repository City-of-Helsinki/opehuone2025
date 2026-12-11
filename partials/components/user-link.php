<?php
use Opehuone\Helpers;

$link = $args['link'] ?? null;

if ( empty( $link ) || empty( $link['url'] ) ) {
	return;
}
?>
<li class="side-links-list__item<?php echo ! empty( $link['legacy'] ) ? ' side-links-list__item--legacy' : ''; ?>">
	<a href="<?php echo esc_url( $link['url'] ); ?>" class="side-links-list__link" target="_blank">
		<?php echo esc_html( $link['title'] ); ?>
	</a>
	<?php if ( 'default' === $link['type'] ) : ?>
		<button class="side-links-list__remove-btn side-links-list__remove-btn--default"
				aria-label="<?php esc_attr_e( 'Poista tämä linkki', 'helsinki-universal' ); ?>"
				data-link-url="<?php echo esc_url( $link['url'] ); ?>">
			<?php Helpers\the_svg( 'icons/cross-circle-fill' ); ?>
		</button>
	<?php else : ?>
		<button class="side-links-list__remove-btn side-links-list__remove-btn--custom"
				aria-label="<?php esc_attr_e( 'Poista tämä linkki', 'helsinki-universal' ); ?>"
				data-custom-link-name="<?php echo esc_attr( $link['title'] ); ?>"
				data-custom-link-url="<?php echo esc_url( $link['url'] ); ?>">
			<?php Helpers\the_svg( 'icons/cross-circle-fill' ); ?>
		</button>
	<?php endif; ?>
</li>