/* eslint-disable no-console, no-unused-vars, no-undef */

import Sortable from 'sortablejs';

export const allToolsToggler = () => {
	jQuery('.all-tools-toggler').on('click', (e) => {
		e.preventDefault();

		// Open inactive tools
		const target = jQuery(e.currentTarget);
		const inactiveServices = jQuery('.tools-row-wrapper--inactive');
		target.toggleClass('all-tools-toggler--open');
		target.attr('aria-expanded', (i, attr) => {
			return attr === 'true' ? 'false' : 'true';
		});
		inactiveServices.slideToggle(500);

		// Show rest of the active tools
		const activeToolsRow = document.getElementById('front-active-tools');
		if (!activeToolsRow) {
			return;
		}
		const isExpanded = activeToolsRow.classList.contains(
			'tools-row--expanded'
		);

		if (isExpanded) {
			// Back to one row
			activeToolsRow.style.maxHeight = '127px';
			activeToolsRow.classList.remove('tools-row--expanded');
		} else {
			// Show rest of the hidden rows
			activeToolsRow.style.maxHeight = activeToolsRow.scrollHeight + 'px';
			activeToolsRow.classList.add('tools-row--expanded');
		}
	});
};

const toggler = document.querySelector('.edit-tools-toggler');
const modal = document.querySelector('#edit-tools-modal');
const closeBtn = modal?.querySelector('.close');

// True when the user has changed the order/rows and not saved yet
let hasUnsavedChanges = false;

// "Snapshot" of the lists when the modal was opened
let savedState = null;

const snapshotLists = () => {
	savedState = {
		active: jQuery('#active-tools').html(),
		inactive: jQuery('#inactive-tools').html(),
	};
};

const restoreLists = () => {
	if (!savedState) return;
	jQuery('#active-tools').html(savedState.active);
	jQuery('#inactive-tools').html(savedState.inactive);
	initSortable();
};

const openModal = () => {
	hasUnsavedChanges = false;
	snapshotLists();
	setSubmitDisabled('Ei tallennettavia muutoksia');
	modal.classList.add('is-visible');
};

const closeModal = () => {
	if (hasUnsavedChanges) {
		if (!confirm('Poistu tallentamatta muutoksia?')) return;
		restoreLists(); // discard the unsaved order
	}
	hasUnsavedChanges = false;
	modal.classList.remove('is-visible');
};

toggler?.addEventListener('click', openModal);
closeBtn?.addEventListener('click', closeModal);

modal?.addEventListener('click', (event) => {
	if (event.target === modal) closeModal();
});

export const saveOwnTools = () => {
	const form = jQuery('#edit-tools-form');

	form.on('submit', function (event) {
		event.preventDefault();

		const activeToolIds = jQuery('#active-tools [data-tool-id]')
			.map(function () {
				return jQuery(this).data('tool-id');
			})
			.get();

		form.addClass('form-loading');
		submitButton.text('Tallennetaan...');

		jQuery.ajax({
			url: opehuone_js.ajax_url,
			type: 'POST',
			data: {
				action: 'save_own_tools',
				activeToolIds: activeToolIds,
				nonce: opehuone_js.opehuone_nonce,
			},
			success: function (response) {
				if (response.success && response.data) {
					jQuery('#active-tools').html(response.data.active_html);
					jQuery('#inactive-tools').html(response.data.inactive_html);
					jQuery('#front-active-tools').html(
						response.data.active_html
					);
					jQuery('#front-inactive-tools').html(
						response.data.inactive_html
					);
					// Reinitialize the toggler, form submit button and sortable after updating the HTML
					togglerDefaults();
					updateActiveEmptyState();
					hasUnsavedChanges = false;
					setSubmitDisabled('Muutokset tallennettu');
					initSortable();
				} else {
					submitButton.text('Tallennus epäonnistui, yritä uudelleen');
				}
			},
			error: function () {
				submitButton.text('Tallennus epäonnistui, yritä uudelleen');
			},
			complete: function () {
				form.removeClass('form-loading');
			},
		});
	});
};
const submitButton = jQuery('#edit-tools-form button[type="submit"]');

// Check submit button state
const setSubmitDisabled = (text) => {
	submitButton.prop('disabled', true);
	submitButton.addClass('is-disabled');
	submitButton.text(text);
};

const enableSubmitButton = () => {
	submitButton.prop('disabled', false);
	submitButton.removeClass('is-disabled');
	submitButton.text('Tallenna muutokset');
};

const markUnsaved = () => {
	hasUnsavedChanges = true;
	enableSubmitButton();
};

// Show/hide the "no default tools" notice based on the active row
const updateActiveEmptyState = () => {
	const row = document.getElementById('front-active-tools');
	const notice = document.getElementById('front-active-empty');
	if (!row || !notice) return;
	notice.hidden = row.querySelector('[data-tool-id]') !== null;
};

// Turn toggler functionality to default state after saving tools
const togglerDefaults = () => {
	const target = jQuery('.all-tools-toggler');
	target.removeClass('all-tools-toggler--open');
	target.attr('aria-expanded', 'false');
	jQuery('.tools-row-wrapper--inactive').slideUp(500);

	const activeToolsRow = document.getElementById('front-active-tools');
	if (!activeToolsRow) return;

	activeToolsRow.style.maxHeight = '127px';

	if (activeToolsRow.classList.contains('tools-row--expanded')) {
		activeToolsRow.classList.remove('tools-row--expanded');
	}
};

let activeSortableInstance = null;
let inactiveSortableInstance = null;

const initSortable = () => {
	const activeSortableServices = document.getElementById('active-tools');
	const inactiveSortableServices = document.getElementById('inactive-tools');
	const markChanged = (evt) => {
		// Ignore drops that ended where they started
		if (evt.from === evt.to && evt.oldIndex === evt.newIndex) return;
		markUnsaved();
	};

	if (!activeSortableServices || !inactiveSortableServices) {
		return;
	}

	if (activeSortableInstance) activeSortableInstance.destroy();
	if (inactiveSortableInstance) inactiveSortableInstance.destroy();

	const lists = [activeSortableServices, inactiveSortableServices];

	const showDropZones = (evt) => {
		lists.forEach((list) => {
			// You can't sort within the inactive list, so don't highlight it as droppable!
			const isInactiveOrigin =
				list === evt.from && list === inactiveSortableServices;
			list.classList.toggle('tools-row--droppable', !isInactiveOrigin);
		});
	};

	const hideDropZones = () => {
		lists.forEach((list) => list.classList.remove('tools-row--droppable'));
	};

	activeSortableInstance = new Sortable(activeSortableServices, {
		group: 'shared-tools',
		animation: 150,
		ghostClass: 'tool-item--ghost',
		onChoose: showDropZones,
		onUnchoose: hideDropZones,
		sort: true,
		onEnd: markChanged,
	});
	inactiveSortableInstance = new Sortable(inactiveSortableServices, {
		group: 'shared-tools',
		animation: 150,
		ghostClass: 'tool-item--ghost',
		onChoose: showDropZones,
		onUnchoose: hideDropZones,
		sort: false,
		onEnd: markChanged,
	});
};

initSortable();
updateActiveEmptyState();
