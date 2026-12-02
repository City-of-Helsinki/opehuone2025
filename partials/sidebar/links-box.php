<?php
use Opehuone\Helpers;
use Opehuone\User_settings;
use function \Opehuone\Helpers\the_svg;

$box_id     = 'links-box';
$open_boxes = is_user_logged_in() ? (array) get_user_meta( get_current_user_id(), 'open_accordions', true ) : array();
$is_open    = in_array( $box_id, $open_boxes, true );

$current_user = wp_get_current_user();
$user_id      = $current_user->ID;

$all_links = \User_settings::get_sorted_links_for_user( $user_id );
?>

<div class="sidebar-box sidebar-box--tram-light side-links-list-box">

	<?php if ( ! is_user_logged_in() ) : ?>
        <div class="sidebar-box__login-message">
			<h3 class="sidebar-box__sub-title">
				<?php esc_html_e( 'Omat pikalinkit', 'helsinki-universal' ); ?>
			</h3>
			<p><?php esc_html_e( 'Kirjaudu sisään nähdäksesi omat pikalinkkisi.', 'helsinki-universal' ); ?></p>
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
					<?php esc_html_e( 'Omat pikalinkit', 'helsinki-universal' ); ?>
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
			<ul class="side-links-list">
				<?php foreach ( $all_links as $link ) : ?>
					<li class="side-links-list__item">
						<a href="<?php echo esc_url( $link['url'] ); ?>"
						class="side-links-list__link"
						target="_blank">
							<?php echo esc_html( $link['title'] ); ?>
						</a>
						<?php if ( $link['type'] === 'default' ) : ?>
							<button class="side-links-list__remove-btn side-links-list__remove-btn--default"
									aria-label="<?php esc_html_e( 'Poista tämä linkki', 'helsinki-universal' ); ?>"
									data-link-url="<?php echo esc_url( $link['url'] ); ?>">
								<?php Helpers\the_svg( 'icons/cross-circle-fill' ); ?>
							</button>
						<?php else : ?>
							<button class="side-links-list__remove-btn side-links-list__remove-btn--custom"
									aria-label="<?php esc_html_e( 'Poista tämä linkki', 'helsinki-universal' ); ?>"
									data-custom-link-name="<?php echo esc_attr( $link['title'] ); ?>"
									data-custom-link-url="<?php echo esc_url( $link['url'] ); ?>">
								<?php Helpers\the_svg( 'icons/cross-circle-fill' ); ?>
							</button>
						<?php endif; ?>
					</li>
				<?php endforeach; ?>
			</ul>
			<div class="side-links-list__own-links-functions">
				<div class="side-links-list__form-wrapper">
					<form class="side-links-list__form" id="own-links__add-new-form">
						<fieldset class="own-links__add-new-form__fieldset">
							<legend class="own-links__add-new-form__legend">
								<?php esc_html_e( 'Voit lisätä listaan omia linkkejä.', 'helsinki-universal' ); ?>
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
									<?php esc_html_e( 'Lisääthän osoitteen muodossa https://linkkisi.osoite', 'helsinki-universal' ); ?>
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
							<?php esc_html_e( 'Palauta alkuperäiset linkit', 'helsinki-universal' ); ?>
						</button>
					</div>
				</div>

				<button class="side-links-list__edit-link" id="own-links-modify">
					<span><?php esc_html_e( 'Muokkaa ja lisää', 'helsinki-universal' ); ?></span>
				</button>
			</div>
		</div>
	<?php endif; ?>
</div>
