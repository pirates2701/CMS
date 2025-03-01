import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from '../../environments/environment';

@Injectable()
export class APIService {

  constructor(private http: HttpClient) { }

  getData<T>(url: string,  reqAPIParams: ApiParams[] | null) {
    let newHTTPParams = new HttpParams();
    if (reqAPIParams != null) {
      reqAPIParams.forEach(element => {
        newHTTPParams = newHTTPParams.append(element.Key, element.Value);
      });
    }
    return this.http.get<T>(url, { params: newHTTPParams, observe: 'response' }).pipe(
      catchError(this.handleError)
      );
  }

  // Common post method for all http requests
  postData<T>(url: string, data: {}, reqAPIParams: ApiParams[]) {
    let newHTTPParams = new HttpParams();
    if (reqAPIParams != null) {
      reqAPIParams.forEach(element => {
        newHTTPParams = newHTTPParams.append(element.Key, element.Value);
      });
    }
    return this.http.post<T>(url, data, { params: newHTTPParams, observe: 'response' }).pipe(
      catchError(this.handleError)
      );
  }

  // Common error handling method
  public handleError = (error: Response) => {
    // Do messaging and error handling here
    return Observable.throw(error);
  }

  // Attach base url
  private getUrl(url: string): string {
    return environment.baseUrl + url;
  }

}

export interface ApiParams {
  Key?: string;
  Value?: string;
}