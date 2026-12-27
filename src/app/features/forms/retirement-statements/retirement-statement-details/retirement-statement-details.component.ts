import {Component, inject} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {catchError, map, of, startWith, switchMap} from 'rxjs';
import jMoment from 'moment-jalaali';
import {RestApiService} from '../../../../core/rest-api.service';
import {RetirementStatementResponse} from '../../../../core/models/RetirementStatementListForPortalResponse';
import {PersonInfo, PersonInfoResponse} from '../../../../core/models/PersonInfoResponse';
import {LookUpDataResponse} from '../../../../core/models/LookUpResponse';

@Component({
  selector: 'app-retirement-statement-details',
  templateUrl: './retirement-statement-details.component.html',
  styleUrl: './retirement-statement-details.component.scss',
  standalone: false
})
export class RetirementStatementDetailsComponent {
  private readonly api = inject(RestApiService);
  private readonly calendar = new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
    year: 'numeric', month: '2-digit', day: '2-digit'
  });
  private readonly currency = new Intl.NumberFormat('fa-IR');
  readonly statement$ = inject(ActivatedRoute).params.pipe(
    switchMap(({id}) => this.api.getRetirementStatement(id).pipe(
      map((res: RetirementStatementResponse) => res.isSuccess && res.data ? res.data : null),
      catchError(() => of(null)),
      startWith(undefined)
    ))
  );

  readonly profile$ = (this.api.personInfoSubject.value
    ? of(this.api.personInfoSubject.value)
    : this.api.getPersonInfo().pipe(map((res: PersonInfoResponse) => res.isSuccess ? res.data : null))
  ).pipe(
    switchMap((person: PersonInfo | null) => {
      if (!person) return of(null);
      const city = person.personBirthPlaceStateID && person.personBirthPlaceCityID
        ? this.api.getLookupData('city', person.personBirthPlaceStateID).pipe(
            map((res: LookUpDataResponse) => res.data.find(c => c.lookUpID === person.personBirthPlaceCityID)?.lookUpName),
            catchError(() => of(null))
          )
        : of(null);
      return city.pipe(startWith(null), map(birthPlace => ({
        ...person, birthPlace,
        gender: person.genderID === '1' ? 'مرد' : person.genderID === '2' ? 'زن' : null,
        marital: person.maritalStatusID === '1' ? 'مجرد' : person.maritalStatusID === '2' ? 'متأهل' : null,
        duration: [
          [person.retiredRealDurationYEAR, 'سال'],
          [person.retiredRealDurationMONTH, 'ماه'],
          [person.retiredRealDurationDAY, 'روز']
        ].filter(([value]) => value != null).map(pair => pair.join(' ')).join(' و ')
      })));
    }),
    catchError(() => of(null))
  );

  date(value?: string | null) {
    if (!value) return '—';
    const date = jMoment(value.slice(0, 10), 'YYYY-MM-DD', true);
    return date.isValid() ? this.calendar.format(date.toDate()) : '—';
  }

  amount(value: number | null) {
    return value == null ? '—' : this.currency.format(value);
  }

  signature(value: string) {
    if (/^data:image\/(png|jpeg|gif|webp);base64,/i.test(value)) return value;
    return /^(iVBORw0KGgo|\/9j\/|R0lGOD|UklGR)/.test(value) ? 'data:image/png;base64,' + value : null;
  }
}
