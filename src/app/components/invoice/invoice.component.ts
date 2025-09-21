import {ChangeDetectionStrategy, Component, inject} from "@angular/core";
import {AsyncPipe, CommonModule, NgIf} from '@angular/common';
import {Item} from "../../models/item.model";
import {CompanyService} from '../../services/company/company.service';
import {ItemsService} from '../../services/items/items.service';
import {map, Observable} from 'rxjs';
import {Company} from '../../models/company.model';
import {ItemsTableComponent} from '../shared/items-table/items-table.component';

@Component({
  selector: 'app-invoice',
  standalone: true,
  imports: [CommonModule, NgIf, AsyncPipe, ItemsTableComponent],
  templateUrl: './invoice.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class InvoiceComponent {
  private itemsService = inject(ItemsService);
  private companyService = inject(CompanyService);

  items$: Observable<Item[]> = this.itemsService.items$;
  company$: Observable<Company> = this.companyService.getCompany().pipe(
    map(company => ({
      ...company,
      phonesText: company.phones.join(', ')
    }))
  );

  total(items: Item[]) {
    return this.itemsService.calcTotal(items);
  }
}
