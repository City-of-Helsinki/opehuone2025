<?php
use function \Opehuone\Helpers\the_svg;

use Opehuone\Utils;

$user_tools  = new User_tools();
?>
<div class="tools-wrapper">
    <div class="tools-wrapper__header">
        <h3 class="tools-wrapper__dock-title"><?php esc_html_e( 'Omat sovellukset' ); ?></h3>
        <!-- Edit tools button that opens a modal -->
        <div class="tools-actions-row__item">
            <?php if ( is_user_logged_in() ) : ?>
                <button class="edit-tools-toggler"
                        title="<?php esc_html_e( 'Avaa sovellusten muokkaaminen' ); ?>"
                        data-toggle="modal" data-target="#edit-tools-modal">
                    <?php esc_html_e( 'Muokkaa' ); ?>
                    <?php the_svg( 'icons/settings' ); ?>
                </button>
            <?php endif; ?>
        </div>
    </div>

    <?php if ( ! is_user_logged_in() ) : ?>
        <div class="services-wrapper__login-message">
           <p>
                <a href="javascript:void(0)" onclick="window.wpo365.pintraRedirect.toMsOnline()" class="login-link">
                    <?php esc_html_e( 'Kirjaudu sisään Opehuoneeseen', 'helsinki-universal' ); ?>
                </a>
                <?php esc_html_e( ' edu.hel.fi -tunnuksillasi nähdäksesi opetuksen sovellukset.', 'helsinki-universal' ); ?>
            </p>
            <ul>
                <li>
                    <?php esc_html_e( 'Oletko unohtanut edu.hel.fi -salasanasi? Käy vaihtamassa se ' , 'helsinki-universal' ); ?>
                    <a href="https://tunnukset.asti.hel.fi/" target="_blank"><?php esc_html_e( 'Tunnukset-järjestelmässä.', 'helsinki-universal' ); ?></a>
                </li>
                <li>
                    <?php esc_html_e( 'Lue lisää', 'helsinki-universal' ); ?>
                    <a href="https://opehuone.edu.hel.fi/digi/tunnukset-ja-kirjautuminen/?fdk_q="><?php esc_html_e( 'Kaskon tunnuksista.', 'helsinki-universal' ); ?></a>
                </li>
            </ul>
        </div>
    <?php else : ?>
        <!-- Show all active tools -->
        <div class="tools-row tools-row--active" id="front-active-tools">
            <?php $has_active = Utils\the_tools_row( true ); ?>
        </div>
        <p class="tools-row__empty" id="front-active-empty"<?php echo $has_active ? ' hidden' : ''; ?>>
            <?php esc_html_e( 'Ei oletussovelluksia.' ); ?>
            <?php esc_html_e( 'Voit lisätä sovelluksia Muokkaa-toiminnolla.' ); ?>
        </p>
        
        <div class="tools-actions-row">
            <!-- Show/hide tools button -->
            <div class="tools-actions-row__item">
                <button class="all-tools-toggler" aria-haspopup="true" aria-expanded="false"
                        aria-label="<?php esc_html_e( 'Avaa tai sulje loput sovellukset' ); ?>">
                    <?php the_svg('icons/arrow-down'); ?>
                </button>
            </div>
        </div>

        <!-- Container that holds all "inactive" tools -->
        <div class="tools-row-wrapper tools-row-wrapper--inactive">
            <div class="tools-wrapper__header">
                <h3 class="tools-wrapper__dock-title"><?php esc_html_e( 'Kaikki sovellukset' ); ?></h3>
            </div>
            <div class="tools-row tools-row--inactive" id="front-inactive-tools">
                <?php Utils\the_tools_row( false ); ?>
            </div>
        </div>
    <?php endif; ?>
</div>
