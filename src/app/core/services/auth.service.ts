import {computed, Injectable, signal} from '@angular/core';
import {RestApiService} from '../rest-api.service';
import {finalize} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  storageName = 'baz-s-c';

  private readonly _token = signal<string | null>(
    localStorage.getItem(this.storageName)
  );

  readonly token = this._token.asReadonly();

  readonly isAuthenticated = computed(() => {
    const token = this._token();
    return !!token;
  });

  login(): void {
    localStorage.setItem(this.storageName, 'true');
  }

  logout(restApiService: RestApiService): void {
    restApiService.ssoLogout()
      .pipe(
        finalize(() => {
          localStorage.removeItem(this.storageName);
          this._token.set(null);
          window.location.reload();
        })
      )
      .subscribe();
  }
}
