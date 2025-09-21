import {FormControl} from '@angular/forms';

export interface ItemFormGroup {
  id: FormControl<string | null>;
  name: FormControl<string | null>;
  count: FormControl<number | null>;
  price: FormControl<number | null>;
}
