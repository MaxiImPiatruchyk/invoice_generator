import {Component, Input} from '@angular/core';
import {FormControl} from '@angular/forms';
import {NgIf} from '@angular/common';

@Component({
  selector: 'app-error',
  imports: [
    NgIf,
  ],
  templateUrl: './error.component.html',
  styleUrl: './error.component.scss'
})
export class ErrorComponent {
  @Input() control!: FormControl;
  @Input() message!: string;

  get isTouched(): boolean {
    return this.control.touched;
  }
}
