import { Component } from '@angular/core';
import { StepperComponent } from '../../shared/components/stepper/stepper.component';

@Component({
  selector: 'app-indents',
  standalone: true,
  imports: [StepperComponent],
  template: `
    <h2>Indents</h2>
    <div style="margin-top: 1rem;">
      <app-stepper [steps]="['Request', 'Approval', 'Completion']" [currentStep]="0"></app-stepper>
    </div>
    <p style="margin-top: 1rem;">Indent Wizard goes here.</p>
  `
})
export class IndentsComponent {}
