import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { HttpClientModule } from '@angular/common/http';
import { HttpModule } from '@angular/http';
import { Observable } from 'rxjs/Observable';
import 'rxjs/add/operator/map'
import { AppSettingsService } from './App-settings.Service';

@Injectable()
export class AuthenticationService {
    constructor(private http: HttpClient, private setting: AppSettingsService) { }

    login(model) {

        return this.http.post<any>(this.setting.getBaseUrl() + 'Account/Login', model)
            .map(user => {

                // login successful if there's a jwt token in the response
                //  if (user.data.Token && user.data.ProviderUserId) {

                // store user details and jwt token in local storage to keep user logged in between page refreshes
                //  localStorage.setItem('currentUser', JSON.stringify(user.data.Token));
                //localStorage.setItem('providerUserId', user.data.ProviderUserId);
                if (user.data.Token) {

                    localStorage.setItem('currentUser', JSON.stringify(user.data.Token));
                    if (user.RoleId == 'Provider' && user.data.ProviderUserId) {
                        localStorage.setItem('providerUserId', user.data.ProviderUserId);
                        localStorage.setItem('LoginUserId', user.data.ProviderUserId);
                    }

                    else {
                        localStorage.setItem('LoginUserId', user.LoginUserId);
                    }

                }
                return user;
            });
    }
    logout() {
        // remove user from local storage to log user out
        localStorage.removeItem('currentUser');
        localStorage.setItem('providerUserId', '');
        localStorage.setItem('LoginUserId', '');
        localStorage.setItem('redirectedproviderUserId', '');
    }
    forgetPassword(model) {
        return this.http.post<any>(this.setting.getBaseUrl() + 'Account/ForgetPasswordProvider', model)
            .map(user => {
                return user;
            })
    }
    changePassword(model) {
        return this.http.post<any>(this.setting.getBaseUrl() + 'Account/ChangePasswordProvider', model)
            .map(user => {

                return user;
            })
    }
}