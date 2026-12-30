const saveAccordionState = (boxId, isOpen) => {
	if (
		typeof opehuone_js === 'undefined' ||
		!opehuone_js.is_logged_in ||
		!boxId
	) {
		return;
	}

	jQuery.post(opehuone_js.ajax_url, {
		action: 'opehuone_sidebar_box_accordion_states',
		nonce: opehuone_js.opehuone_nonce,
		box: boxId,
		open: isOpen ? '1' : '0',
	});
};

const accordionToggler = () => {
	jQuery('.sidebar-box__accordion-button').on('click', function (e) {
		e.preventDefault();

		const $button = jQuery(this);
		const $opener = jQuery('#' + $button.attr('aria-controls'));
		const willOpen = $button.attr('aria-expanded') !== 'true';

		$button.attr('aria-expanded', String(willOpen));
		$button.toggleClass('open', willOpen); // Toggle chevron icon styles
		$opener.toggle(willOpen);

		saveAccordionState($button.data('box-id'), willOpen);
	});
};

export const sidebarBoxes = () => {
	accordionToggler();
};
