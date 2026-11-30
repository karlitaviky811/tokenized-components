export * from './lib/lib-ui/lib-ui';
export * from 'crdx-components/icons';

// Opt-in SSR hydration skipping for Material-wrapping components.
export * from 'crdx-components/shared';

// Core data display/navigation.
export * from 'crdx-components/shared-table';
export * from 'crdx-components/breadcrumb';
export * from 'crdx-components/sidebar';
export * from 'crdx-components/header';

// Inputs and selections.
export * from 'crdx-components/form-field';
export * from 'crdx-components/list';
export * from 'crdx-components/list-item';
export * from 'crdx-components/checkbox';
export * from 'crdx-components/radio-button';

/**
 * @deprecated Prefer `lib-select-field` for new implementations.
 * Kept for compatibility during migration window.
 */
export * from 'crdx-components/menu';

// Actions and affordances.
export * from 'crdx-components/button';
export * from 'crdx-components/icon-button';
export * from 'crdx-components/slide-toggle';
export * from 'crdx-components/circular-progress-stepper';
export * from 'crdx-components/spinner';
export * from 'crdx-components/snackbar';
export * from 'crdx-components/divider';
export * from 'crdx-components/tooltip';
export * from 'crdx-components/card';
export * from 'crdx-components/stacked-card';
export * from 'crdx-components/date-picker';
export * from 'crdx-components/docked-date-picker';
export * from 'crdx-components/date-range-picker';
export * from 'crdx-components/modal-date-picker';
export * from 'crdx-components/badge';
export * from 'crdx-components/chip';

// Progress indicators.
export * from 'crdx-components/progress';

// Dialogs and modal containers.
export * from 'crdx-components/dynamic-dialog';
export * from 'crdx-components/bottom-sheet';
export * from 'crdx-components/confirm-modal';
export * from 'crdx-components/side-modal';
export * from 'crdx-components/container-custom';

// Footer layouts.
export * from 'crdx-components/page-footer';
export * from 'crdx-components/modal-footer';
export * from 'crdx-components/footer';

export const LIB_UI_STYLES_PATH = './lib/styles/index.scss';
