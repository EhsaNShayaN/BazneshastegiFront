import {Component, inject} from '@angular/core';
import {toSignal} from '@angular/core/rxjs-interop';
import {MAT_DIALOG_DATA, MatDialogModule} from '@angular/material/dialog';
import {MatButtonModule} from '@angular/material/button';
import {catchError, map, of} from 'rxjs';
import jMoment from 'moment-jalaali';
import {PersonInfo} from '../../../core/models/PersonInfoResponse';
import {LookUpDataResponse} from '../../../core/models/LookUpResponse';
import {RestApiService} from '../../../core/rest-api.service';

@Component({
  standalone: true,
  imports: [MatDialogModule, MatButtonModule],
  templateUrl: './person-info-dialog.component.html',
  styleUrl: './person-info-dialog.component.scss'
})
export class PersonInfoDialogComponent {
  readonly person = inject<PersonInfo>(MAT_DIALOG_DATA);
  private readonly api = inject(RestApiService);
  private readonly birthDate = jMoment(this.person.personBirthDate || null);
  readonly birthDateText = this.birthDate.isValid() ? this.birthDate.format('jYYYY/jMM/jDD') : null;
  readonly states = this.lookup('state', '');
  readonly cities = this.lookup('city', this.person.personStateID);
  readonly birthCities = this.person.personBirthPlaceStateID === this.person.personStateID
    ? this.cities : this.lookup('city', this.person.personBirthPlaceStateID);

  private lookup(type: 'state' | 'city', parent: string) {
    const names = type === 'city' && !parent ? of(new Map<string, string>()) :
      this.api.getLookupData(type, parent).pipe(
        map((response: LookUpDataResponse) => new Map(response.data.map(item => [item.lookUpID, item.lookUpName]))),
        catchError(() => of(new Map<string, string>()))
      );
    return toSignal(names);
  }
}
