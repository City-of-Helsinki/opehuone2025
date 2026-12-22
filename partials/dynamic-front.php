<?php get_template_part( 'partials/components/service-notices' ); ?>
<div class="opehuone-content-container dynamic-front">
	<?php get_template_part( 'partials/error-notifications' ); ?>
	<div class="opehuone-grid">
		<main>
			<?php
			/**
			 * TEMPORARY DEV ONLY: comment (or remove) first two template parts after test at dev environment!
			 */
            get_template_part( 'partials/components/services'); // Remove after test!
            get_template_part( 'partials/modals/add-new-service'); // Remove after test!
			get_template_part( 'partials/components/tools' );
            get_template_part( 'partials/modals/edit-tools' );
			get_template_part( 'partials/front-page-news' );
			get_template_part( 'partials/empty' );
			get_template_part( 'partials/front-page-training' );
			?>
		</main>
		<aside class="sidebar-boxes">
			<?php
			get_template_part( 'partials/sidebar/date-box' );
			get_template_part( 'partials/sidebar/intra-box' );
			get_template_part( 'partials/sidebar/links-box' );
			get_template_part( 'partials/sidebar/favorites-box' );
			get_template_part( 'partials/sidebar/school-info-box' );

            // Concentration related components
            get_template_part( 'partials/sidebar/break-corner-box' );
            get_template_part( 'partials/audios' );
			?>
		</aside>
	</div>
	<?php get_template_part( 'partials/empty' ); ?>
</div>

