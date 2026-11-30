import { ChangeDetectionStrategy, Component, computed, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ConfirmModalStore } from 'crdx-components/confirm-modal';
import { LibButtonComponent } from 'crdx-components/button';
import { ModalFooterActionsComponent } from 'crdx-components/modal-footer';
import { SideModalStore } from 'crdx-components/side-modal';
import { TranslatePipe } from '@ngx-translate/core';
import { FooterFlowStore } from './footer-flow.store';

@Component({
  selector: 'lib-side-modal-footer',
  standalone: true,
  imports: [ModalFooterActionsComponent, LibButtonComponent, TranslatePipe],
  templateUrl: './footer.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FooterComponent {
  private readonly sideModalStore = inject(SideModalStore);
  private readonly confirmModalStore = inject(ConfirmModalStore);
  private readonly flowStore = inject(FooterFlowStore);
  private readonly destroyRef = inject(DestroyRef);

  readonly primaryLabel = computed(() =>
    this.flowStore.currentStep() < this.flowStore.totalSteps() ? 'NEXT' : 'SAVE'
  );

  onCancel(): void {
    this.sideModalStore.closeSideModal();
  }

  onContinue(): void {
    if (this.flowStore.currentStep() < this.flowStore.totalSteps()) {
      this.flowStore.advance();
      return;
    }

    const dialogRef = this.confirmModalStore.open(
      '¿Guardar cambios?',
      'Guardar',
      '',
      '',
      'max-content',
      'Cancelar',
    );

    dialogRef.closed.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((result: unknown) => {
      if (result === true) {
        this.sideModalStore.closeSideModal({ step: this.flowStore.totalSteps(), saved: true });
      }
    });
  }
}
