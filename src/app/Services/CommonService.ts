import { Injectable } from '@angular/core';
import { Http, Headers, Response, RequestOptions, RequestOptionsArgs } from '@angular/http';
import { Observable } from 'rxjs/Observable';
import { MasterCodeObject } from '../Models/ConsumerModel';
import { Subject } from 'rxjs/Subject';
export class CommonService {
    Loading: any;
    LoaderFlag: boolean;
    ProviderId: string;
    private GetProviderId = new Subject<any>();
    constructor() { }
    setProviderId(e: string) {
        this.ProviderId = e;
        this.GetProviderId.next(this.ProviderId);
    }
    getProviderId() {
        return this.GetProviderId.asObservable();
    }
}