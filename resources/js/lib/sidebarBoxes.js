const accordionToggler = () => {
	jQuery('.sidebar-box__accordion-button').on('click', function (e) {
		e.preventDefault();

		const $button = jQuery(this);
		const $opener = jQuery('#' + $button.attr('aria-controls'));
		const isOpen = $button.attr('aria-expanded') === 'true';

		$button.attr('aria-expanded', String(!isOpen));
		$button.toggleClass('open', !isOpen); // Toggle chevron icon styles
		$opener.toggle();
	});
};

export const sidebarBoxes = () => {
	accordionToggler();
};
