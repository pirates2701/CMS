import { Injectable } from '@angular/core';
import { Http, Headers, Response, RequestOptions, RequestOptionsArgs } from '@angular/http';
import { Observable } from 'rxjs/Observable';
import { MasterCodeObject, ProviderModelForGettingInfo } from '../Models/ConsumerModel';
import { ProviderInformation,ProviderBlogShareModel } from '../Models/Provider/ProviderModel';
@Injectable()
export class ConsumerService {

    constructor(private http: Http) { }


    MasterTagList(url: any) {

        return this.http.get(url).map(res => {

            return res.json()
        });
    }
    GetProviderById(url:any){
        return this.http.get(url).map(res => {
            return res.json()
        });
    }
    SearchData(url: any) {

        return this.http.get(url).map(res => {

            return res.json()
        });
    }
    // GetProviderInfo(url: any, providersId: any) {
    //     var obj = { Id: providersId };
    //     return this.http.post(url, obj).map(res => {
    //         return res.json()
    //     });
    // }


    GetProviderInfo(url: any, ProviderModelForGettingInfo:ProviderModelForGettingInfo) {
        //var obj = { Id: ProviderModelForGettingInfo };
        return this.http.post(url, ProviderModelForGettingInfo).map(res => {
            return res.json()
        });
    }

    ProviderList(url: any, MasterCodes: MasterCodeObject) {

        return this.http.post(url, MasterCodes).map(res => {

            return res.json()
        });
    }
    GetFullBlogInfo(url: any, BlogId: any) {
        var obj = { Id: BlogId };
        return this.http.post(url, obj).map(res => {
            return res.json()
        });
    }
    StateList(url: any) {
        return this.http.get(url).map(res => {
            return res.json()
        });
    }
    GetLatitudelongitude(url: any) {
        return this.http.get(url).map(res => {
            return res.json()
        });
    }
    // PostProviderUserDetails(url: any, model: ProviderInformation) {
    //     var obj = { model: model }
    //     return this.http.post(url, obj.model).map(res => {
    //         return res.json()
    //     });
    // }
    PostProviderUserDetails(url: any, providerModel: ProviderInformation) {
        return this.http.post(url, providerModel).map(res => {      
            return res.json()
        });
    }
    SendBlogEmail(url: any) {
         
        return this.http.get(url).map(res => {      
            return res.json()
        });
    }
    SendToFriendEmail(url:any,model: ProviderBlogShareModel){
        return this.http.post(url,model).map(res => {      
            return res.json()
        });
    }
    GetGroupPractices(url:any){
        return this.http.get(url).map(res=>{
            return res.json()
        });
    }
    

}
