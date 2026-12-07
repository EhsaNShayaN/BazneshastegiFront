import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {firstValueFrom} from 'rxjs';

export interface AppConfig {
  production: boolean;
  apiUrl: string;
  loginBySSO: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class AppConfigService {
  private config!: AppConfig;

  constructor(private http: HttpClient) {
  }

  async load(): Promise<void> {
    this.config = await firstValueFrom(
      this.http.get<AppConfig>('assets/config.json')
    );
  }

  get production(): boolean {
    return this.config.production;
  }

  get apiUrl(): string {
    return this.config.apiUrl;
  }

  get loginBySSO(): boolean {
    return this.config.loginBySSO;
  }
}
