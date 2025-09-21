import {ChangeDetectionStrategy, Component, inject, OnInit, signal} from '@angular/core';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {ItemsService} from '../../services/items/items.service';
import {Router} from '@angular/router';
import {NgIf} from '@angular/common';
import {ItemsTableComponent} from '../shared/items-table/items-table.component';

@Component({
  selector: 'app-editor',
  imports: [
    NgIf,
    ReactiveFormsModule,
    ItemsTableComponent,
    FormsModule
  ],
  templateUrl: './editor.component.html',
  styleUrl: './editor.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true
})
export class EditorComponent implements OnInit {
  private itemsService = inject(ItemsService);
  private router = inject(Router);
  message = signal('');

  ngOnInit(): void {
    this.itemsService.initForm(this.itemsService.itemsSnapshot);
  }

  submit(): void {
    if (this.itemsService.formArray.length === 0) {
      this.message.set('Please add items');
      return;
    }

    if (this.itemsService.formArray.invalid) {
      this.itemsService.formArray.markAllAsTouched();
      this.message.set('Form has errors');
      return;
    }

    this.itemsService.saveFromForm();
    this.router.navigate(['/invoice']);
  }
}
