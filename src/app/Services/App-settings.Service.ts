import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

@Injectable()
export class AppSettingsService {
  public getBaseUrl(): string {
    return environment.baseUrl;
  }
  public getImageUrl(): string {
    return environment.imagesUrl;
  }
  public webUrl(): string {
    return environment.webUrl;
  }
  public StripePKey(): string {
    return environment.StripePKey;
  }
}

export const SETTINGS_PROVIDERS = [
  { provide: AppSettingsService, useClass: AppSettingsService }
];