import {ChangeDetectionStrategy, Component, inject, Input} from '@angular/core';
import {Item} from '../../../models/item.model';
import {FormArray, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {NgForOf, NgIf} from '@angular/common';
import {ItemFormGroup} from '../../editor/editor.form';
import {ItemsService} from '../../../services/items/items.service';
import {OnlyIntegerDirective} from '../../../directives/onlyInteger.directive';
import {ErrorComponent} from '../error/error.component';

@Component({
  selector: 'app-items-table',
  imports: [
    ReactiveFormsModule,
    NgForOf,
    NgIf,
    OnlyIntegerDirective,
    ErrorComponent
  ],
  templateUrl: './items-table.component.html',
  styleUrl: './items-table.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true
})
export class ItemsTableComponent {
  @Input() items?: Item[];
  private itemsService = inject(ItemsService);

  get itemsArray(): FormArray<FormGroup<ItemFormGroup>> {
    return this.itemsService.formArray;
  }

  addRow(): void {
    this.itemsService.addRow();
  }

  removeRow(index: number): void {
    this.itemsService.removeRow(index);
  }

  trackByIndex(index: number) {
    return index;
  }
}
