<?php
use Opehuone\Helpers;
use Opehuone\User_settings;
use function \Opehuone\Helpers\the_svg;

$box_id     = 'links-box';
$open_boxes = is_user_logged_in() ? (array) get_user_meta( get_current_user_id(), 'open_accordions', true ) : array();
$is_open    = in_array( $box_id, $open_boxes, true );

$current_user = wp_get_current_user();
$user_id      = $current_user->ID;

// Migrate legacy own_services to custom links if needed.
\User_settings::maybe_migrate_legacy_services( $user_id );

$default_links  = \User_settings::get_sorted_links_for_user( $user_id, 'default' );
$custom_links   = \User_settings::get_sorted_links_for_user( $user_id, 'custom' );
$oppiaste_title = Oppiaste_checker::get_own_links_title_by_oppiaste();
$edit_trigger   = sprintf(
	'<button type="button" class="side-links-list__edit-trigger">%s</button>',
	esc_html__( 'Muokkaa-toiminnolla.', 'helsinki-universal' )
);
?>

<div class="sidebar-box sidebar-box--tram-light side-links-list-box">

	<?php if ( ! is_user_logged_in() ) : ?>
		<div class="sidebar-box__login-message">
			<h3 class="sidebar-box__sub-title">
				<?php esc_html_e( 'Omat linkit', 'helsinki-universal' ); ?>
			</h3>
			<p><?php esc_html_e( 'Kirjaudu sisään nähdäksesi omat linkkisi.', 'helsinki-universal' ); ?></p>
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
					<?php esc_html_e( 'Omat linkit', 'helsinki-universal' ); ?>
				</span>

				<span class="sidebar-box__accordion-button__chevron-down-svg">
					<?php the_svg( 'icons/angle-down' ); ?>
				</span>
				
				<span class="sidebar-box__accordion-button__chevron-up-svg">
					<?php the_svg( 'icons/angle-up' ); ?>
				</span>
			</button>
		</h3>
		<div class="sidebar-box-opener" id="<?php echo esc_attr( $box_id ); ?>-opener" style="display: <?php echo $is_open ? 'block' : 'none'; ?>;">

			<h4 class="side-links-list__heading own-links-heading">
				<?php esc_html_e( 'Lisäämäsi linkit', 'helsinki-universal' ); ?>
			</h4>
			<ul class="side-links-list side-links-list--custom" id="own-links-custom-list">
				<?php foreach ( $custom_links as $link ) : ?>
					<?php get_template_part( 'partials/components/user-link', null, array( 'link' => $link ) ); ?>
				<?php endforeach; ?>
			</ul>
			<p class="side-links-list__empty" id="own-links-empty"<?php echo empty( $custom_links ) ? '' : ' hidden'; ?>>
				<?php esc_html_e( 'Et ole vielä lisännyt omia linkkejä.', 'helsinki-universal' ); ?>
				<?php printf( esc_html__( 'Voit lisätä uusia linkkejä %s', 'helsinki-universal' ), $edit_trigger ); ?>
			</p>

			<h4 class="side-links-list__heading default-links-heading">
				<?php echo esc_html( $oppiaste_title ); ?>
			</h4>
			<ul class="side-links-list side-links-list--default" id="default-links-list">
				<?php foreach ( $default_links as $link ) : ?>
					<?php get_template_part( 'partials/components/user-link', null, array( 'link' => $link ) ); ?>
				<?php endforeach; ?>
			</ul>
			<p class="side-links-list__empty" id="default-links-empty"<?php echo empty( $default_links ) ? '' : ' hidden'; ?>>
				<?php esc_html_e( 'Ei näytettäviä koulutusasteen linkkejä.', 'helsinki-universal' ); ?>
				<?php printf( esc_html__( 'Voit palauttaa oletuslinkit %s', 'helsinki-universal' ), $edit_trigger ); ?>
			</p>

			<div class="side-links-list__own-links-functions">
				<div class="side-links-list__form-wrapper" id="own-links-form-wrapper">
					<form class="side-links-list__form" id="own-links__add-new-form">
						<fieldset class="own-links__add-new-form__fieldset">
							<legend class="own-links__add-new-form__legend">
								<?php esc_html_e( 'Lisää linkki', 'helsinki-universal' ); ?>
							</legend>
							<div class="opehuone-form-field-group">
								<label for="own-link-name" class="opehuone-form-label">
									<?php esc_html_e( 'Linkin nimi', 'helsinki-universal' ); ?>
								</label>
								<input id="own-link-name" type="text" class="opehuone-form-control"
									aria-required="true">
							</div>

							<div class="opehuone-form-field-group">
								<label for="own-link-url" class="opehuone-form-label">
									<?php esc_html_e( 'Linkin osoite', 'helsinki-universal' ); ?>
								</label>
								<input id="own-link-url" type="url" class="opehuone-form-control" autocomplete="url"
									aria-required="true">
								<small class="opehuone-form-field-description">
									<?php esc_html_e( 'Lisää linkin osoite muodossa https://linkkisi.osoite', 'helsinki-universal' ); ?>
								</small>
							</div>
							<button type="submit" class="own-links__submit-btn">
								<?php esc_html_e( 'Lisää uusi linkki', 'helsinki-universal' ); ?>
							</button>
							<div class="own-links__add-new-form-notifications"></div>
						</fieldset>
					</form>
					<div class="side-links-list__reset-buttons">
						<button
							class="side-links-list__reset-btn side-links-list__reset-btn--final button hds-button--white">
							<?php echo esc_html__( 'Palauta ', 'helsinki-universal' ) . esc_html( $oppiaste_title ); ?>
						</button>
					</div>
				</div>

				<button class="side-links-list__edit-link" id="own-links-modify">
					<span><?php esc_html_e( 'Muokkaa', 'helsinki-universal' ); ?></span>
					<div class="button-svg"><?php the_svg( 'icons/settings' ); ?></div>
				</button>
			</div>
		</div>
	<?php endif; ?>
</div>