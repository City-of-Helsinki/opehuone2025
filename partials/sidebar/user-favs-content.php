<?php
use function \Opehuone\Helpers\the_svg;

$user_favs = get_user_meta( get_current_user_id(), 'opehuone_favs', true );

if ( ! $user_favs ) {
    $user_favs = [];
}

if ( count( $user_favs ) === 0 ) {
    ?>
    <p class="sidebar-box__placeholder-text">
        <?php esc_html_e( 'Tänne voit tallentaa Opehuoneen sisätösivuja tai uutisia omiksi kirjanmerkeiksi.', 'helsinki-universal' ); ?>
    </p>
    <p class="sidebar-box__placeholder-text">
        <?php esc_html_e( 'Löydät Tallenna-napin jokaisen sisältösivun ja uutiskortin oikeasta yläkulmasta.', 'helsinki-universal' ); ?>
    </p>
    <?php
} else {
    ?>
    <ul class="user-favs-list">
        <?php
        // Loop through favs
        foreach ( $user_favs as $fav_post_id ) {
            $category_name = esc_html__( 'Sivut', 'helsinki-universal' );

            if ( get_post_type( $fav_post_id ) === 'post' ) {
                $category_name = esc_html__( 'Uutiset', 'helsinki-universal' );
            }
            ?>
            <li class="user-favs-list__item" data-id="<?php echo esc_attr( $fav_post_id ); ?>">
                <button class="remove-fav-button" data-action="favs_remove" data-post-id="<?php echo esc_attr( $fav_post_id ); ?>" aria-label="<?php esc_attr_e( 'Poista sivu kirjanmerkeistä', 'helsinki-universal' ); ?>">
                    <?php the_svg( 'icons/cross-circle-fill' ); ?>
                </button>
                <a href="<?php echo esc_url( get_permalink( $fav_post_id ) ); ?>" class="user-favs-list__link">
                    <span
                        class="user-favs-list__link-category"><?php echo esc_html( $category_name ); ?></span>
                    <span
                        class="user-favs-list__link-title"><?php echo esc_html( get_the_title( $fav_post_id ) ); ?></span>
                </a>
            </li>
            <?php
        }
        ?>
    </ul>
    <div class="user-favs-list__sub-buttons">
        <button class="user-favs-list__sub-buttons__button edit-favs-button" id="own-favorites-edit">
            <span><?php esc_html_e( 'Muokkaa', 'helsinki-universal' ); ?></span>
            <div class="button-svg"><?php the_svg( 'icons/settings' ); ?></div>
        </button>
    </div>
    <?php
}
?>