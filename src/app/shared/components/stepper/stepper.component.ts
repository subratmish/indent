import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-stepper',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="stepper">
      @for (step of steps; track step; let i = $index) {
        <div class="step" [class.active]="currentStep === i">
          <div class="step-circle">{{ i + 1 }}</div>
          <div class="step-label">{{ step }}</div>
          @if (i < steps.length - 1) {
            <div class="step-line"></div>
          }
        </div>
      }
    </div>
  `,
  styles: [`
    .stepper { display: flex; align-items: center; justify-content: space-between; }
    .step { display: flex; align-items: center; flex: 1; }
    .step-circle { width: 30px; height: 30px; border-radius: 50%; background: #ccc; display: flex; align-items: center; justify-content: center; margin-right: 8px; }
    .step.active .step-circle { background: #3b82f6; color: white; }
    .step-line { flex: 1; height: 2px; background: #ccc; margin: 0 8px; }
  `]
})
export class StepperComponent {
  @Input() steps: string[] = [];
  @Input() currentStep: number = 0;
}
