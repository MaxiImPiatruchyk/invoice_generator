import {Injectable} from '@angular/core';
import {BehaviorSubject} from 'rxjs';
import {Item} from '../../models/item.model';
import {v4 as uuid} from 'uuid';
import {FormArray, FormControl, FormGroup, Validators} from '@angular/forms';
import {ItemFormGroup} from '../../components/editor/editor.form';

@Injectable({providedIn: 'root'})
export class ItemsService {
  private itemsSubject = new BehaviorSubject<Item[]>([]);
  readonly items$ = this.itemsSubject.asObservable();
  formArray = new FormArray<FormGroup<ItemFormGroup>>([]);

  createItemGroup(item?: Item): FormGroup<ItemFormGroup> {
    return new FormGroup<ItemFormGroup>({
      id: new FormControl(item?.id ?? null),
      name: new FormControl(item?.name ?? '', [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(30)
      ]),
      count: new FormControl(item?.count ?? null, [
        Validators.required,
        Validators.min(1),
        Validators.max(100),
        Validators.pattern('^[0-9]+$')
      ]),
      price: new FormControl(item?.price ?? null, [
        Validators.required,
        Validators.min(1),
        Validators.max(1_000_000),
        Validators.pattern('^[0-9]+$')
      ])
    });
  }

  get itemsSnapshot(): Item[] {
    return this.itemsSubject.value;
  }

  initForm(items: Item[]) {
    this.formArray.clear();
    items.forEach(i => this.formArray.push(this.createItemGroup(i)));
  }

  saveFromForm(): void {
    const items = this.formArray.getRawValue()
      .filter(it => !!it.name && !!it.count && !!it.price)
      .map(({ id, name, count, price }) => ({
        id: id || uuid(),
        name: name as string,
        count: count as number,
        price: price as number
      }));
    this.itemsSubject.next(items);
  }

  addRow(): void {
    this.formArray.push(this.createItemGroup());
  }

  removeRow(index: number): void {
    this.formArray.removeAt(index);
    this.saveFromForm();
  }

  calcTotal(items: Item[]): number {
    return items.reduce((acc, i) => acc + i.count * i.price, 0);
  }
}
