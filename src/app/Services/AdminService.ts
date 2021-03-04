import { Injectable } from '@angular/core';
import { Http, Headers, Response, RequestOptions, RequestOptionsArgs } from '@angular/http';
import { Observable } from 'rxjs/Observable';
import { AdminRegisterModel, SuperAdminModel, AddMembershipPlan, CodeInjectionModel, AddAnnouncementModel, AddStripeCoupon, AddGroupPractices, ActivateDeactivateGroupPractices, EditGroupPractices } from '../Models/AdminModel';
import { Subject } from 'rxjs';

@Injectable()
export class AdminService {

    public componentMethodCallSource = new Subject<any>();
    // Observable string streams
    componentMethodCalled$ = this.componentMethodCallSource.asObservable();
    constructor(private http: Http) {

    }
    RegisterAdmin(url: any, AdminRegisterInfo: AdminRegisterModel) {

        return this.http.post(url, AdminRegisterInfo).map(res => {
            return res.json()
        });
    }
    DeleteProviderUser(url: any, obj: any) {
        return this.http.post(url, obj).map(res => {
            return res.json()
        });
    }
    AdminList(url: any) {

        return this.http.get(url).map(res => {
            return res.json()
        });
    }
    ProviderList(url: any) {

        return this.http.get(url).map(res => {
            return res.json()
        });
    }
    FileUpload(url: any, obj: any) {

        return this.http.post(url, obj).map(res => {
            return res.json()
        });
    }
    EditAdminUser(url: any, AdminId: any) {

        var obj = { Id: AdminId };
        return this.http.post(url, obj).map(res => {
            return res.json()
        });
    }
    DeleteAdminUser(url: any, AdminId: any) {

        var obj = { Id: AdminId };
        return this.http.post(url, obj).map(res => {
            return res.json()
        });
    }
    GetSuperAdminDetail(url: any, SuperAdminId: any) {
        var obj = { Id: SuperAdminId };
        return this.http.post(url, obj).map(res => {
            return res.json()
        });
    }
    UpdateSuperAdminInfo(url: any, model: SuperAdminModel) {

        return this.http.post(url, model).map(res => {
            return res.json()
        });
    }
    SuperAdminSaveChangePassword(url: any) {
        return this.http.get(url).map(res => {
            return res.json()
        });
    }
    TagsData(url: any) {
        return this.http.get(url).map(res => {
            return res.json()
        });
    }
    AddTags(url: any, model: any) {

        return this.http.post(url, model).map(res => {
            return res.json()
        });
    }
    EditTags(url: any, model: any) {

        return this.http.post(url, model).map(res => {
            return res.json()
        });
    }
    DeleteTags(url: any) {

        return this.http.get(url).map(res => {
            return res.json()
        });
    }
    GetActiveBlogs(url: any) {

        return this.http.get(url).map(res => {
            return res.json()
        });
    }
    GetInActiveBlogs(url: any) {

        return this.http.get(url).map(res => {
            return res.json()
        });
    }
    DeleteBlog(url: any) {

        return this.http.get(url).map(res => {
            return res.json()
        });
    }
    DeactivateBlog(url: any) {

        return this.http.get(url).map(res => {
            return res.json()
        });
    }
    ActiveBlog(url: any) {

        return this.http.get(url).map(res => {
            return res.json()
        });
    }
    PermissionTabs(url: any) {

        return this.http.get(url).map(res => {
            return res.json()
        });
    }
    AddAnnouncement(url: any,addAnnouncementModel:AddAnnouncementModel) {
        debugger;
        return this.http.post(url,addAnnouncementModel).map(res => {
            return res.json()
        });
    }
    AddAppointment(url: any, CodeInjectionModel: CodeInjectionModel) {
        return this.http.post(url, CodeInjectionModel).map(res => {
            return res.json();
        });
    }

    GetAnnouncement(url: any) {

        return this.http.get(url).map(res => {

            return res.json()
        });
    }
    GetAppointment(url: any) {
        return this.http.get(url).map(res => {
            return res.json()
        });
    }
    DeleteAnnouncement(url: any) {

        return this.http.get(url).map(res => {
            return res.json()
        });
    }
    UpdateAnnouncement(url: any,addAnnouncementModel:AddAnnouncementModel) {
debugger;
        return this.http.post(url,addAnnouncementModel).map(res => {
            return res.json()
        });
    }
    EditAnnouncement(url: any) {

        return this.http.get(url).map(res => {
            return res.json()
        });
    }
    GetActiveTabs(url: any) {
        return this.http.get(url).map(res => {
            return res.json()
        });
    }
    UpdateAdmin(url: any, AdminRegisterInfo: AdminRegisterModel) {

        return this.http.post(url, AdminRegisterInfo).map(res => {
            return res.json()
        });
    }

    PlanList(url: any) {
        return this.http.get(url).map(res => {
            return res.json()
        });
    }
    AddMembershipPlan(url: any, AddMembershipPlan:AddMembershipPlan) {
        return this.http.post(url, AddMembershipPlan).map(res => {
            return res.json()
        });
    }
    AddStripeCoupon(url: any, AddStripeCoupon:AddStripeCoupon) {
        return this.http.post(url, AddStripeCoupon).map(res => {
            return res.json()
        });
    }
    GetMasterDynamicPages(url: any) {
        return this.http.get(url).map(res => {
            return res.json()
        });
    }
    SaveDynamicPageContent(url: any, model: any) {

        return this.http.post(url, model).map(res => {
            return res.json()
        });
    }
    GetDynamicPageContent(url: any) {
        return this.http.get(url).map(res => {
            return res.json()
        });
    }
    AddPlanContent(url: any, model: any) {
        return this.http.post(url, model).map(res => {
            return res.json()
        });
    }
    EditPlan(url: any, model: any) {

        return this.http.post(url, model).map(res => {
            return res.json()
        });
    }
    DeletePlan(url: any) {

        return this.http.get(url).map(res => {
            return res.json()
        });
    }

    SaveProviderCarousel(url: any, model: any) {
        return this.http.post(url, model).map(res => {
            return res.json()
        });
    }
    GetProviderCarousel(url: any) {
        return this.http.get(url).map(res => {
            return res.json()
        });
    }
    EditCarsouel(url: any) {
        return this.http.get(url).map(res => {
            return res.json()
        });
    }
    DeleteCarsouel(url: any) {
        return this.http.get(url).map(res => {
            return res.json()
        });
    }
    SaveFeatureTherapist(url: any, model: any) {

        return this.http.post(url, model).map(res => {
            return res.json()
        });
    }
    GetFeatureTherapist(url: any) {
        return this.http.get(url).map(res => {
            return res.json()
        });
    }

    GetAllActiveFeatureTherapist(url: any) {
        return this.http.get(url).map(res => {
            return res.json()
        });
    }

    GetDashBoardData(url: any) {
        return this.http.get(url).map(res => {
            return res.json()
        });
    }
    EditMembershipPlan(url: any) {

        return this.http.get(url).map(res => {
            return res.json()
        });
    }
    DeleteFullPlan(url: any) {

        return this.http.get(url).map(res => {
            return res.json()
        });
    }
    UploadBulkProviders(url: any, model: any) {
        return this.http.post(url, model).map(res => {
            return res.json()
        });
    }
    EditTherapist(url: any) {
        return this.http.get(url).map(res => {
            return res.json()
        });
    }
    DeleteTherapist(url: any) {
        return this.http.get(url).map(res => {
            return res.json()
        });
    }

    ActiveDeActiveContents(url: any, model: any) {
        return this.http.post(url, model).map(res => {
            return res.json()
        });
    }

    ActiveProvider(url: any) {
        return this.http.get(url).map(res => {
            return res.json()
        });
    }
    UploadedList(url: any) {
        return this.http.get(url).map(res => {
            return res.json()
        });
    }
    DeleteUploaded(url: any) {
        return this.http.get(url).map(res => {
            return res.json()
        });
    }
    GetFeatureTherapistById(url: any) {
        return this.http.get(url).map(res => {
            return res.json()
        });
    }
    GetProviderCarouselById(url: any) {
        return this.http.get(url).map(res => {
            return res.json()
        });
    }

    GetAdminProviderList(url: any, obj: any) {
        return this.http.post(url, obj).map(res => {
            return res.json()
        });
    }


    enableDisableMusLink(url: any, model: any) {
        return this.http.post(url, model).map(res => {
            return res.json()
        });
    }
    StripeCouponList(url: any) {

        return this.http.get(url).map(res => {
            return res.json()
        });
    }
    ShowHideStripeCoupon(url: any,model:any) {
debugger;
        return this.http.post(url,model).map(res => {
            return res.json()
        });
    }
    GetDynamicPageContentByUrl(url: any) {
        return this.http.get(url).map(res => {
            return res.json()
        });
    }
    ShareContractsAndHipaaAssurancesLink(url: any) {
        debugger;
        return this.http.get(url).map(res => {
            return res.json()
        });
    }
    AddGroupPractices(url:any,AddGroupPractices:AddGroupPractices){
        return this.http.post(url,AddGroupPractices).map(res=>{
            return res.json()
        });
    }
    GetGroupPractices(url: any) {

        return this.http.get(url).map(res => {
            return res.json()
        });
    }
    ActiveDeActiveGroup(url:any,ActivateDeactivateGroupPractices:ActivateDeactivateGroupPractices){
        return this.http.post(url,ActivateDeactivateGroupPractices).map(res=>{
            return res.json()
        });
    }
    GetGroupById(url:any){
        return this.http.get(url).map(res=>{
            return res.json()
        })
    }
    EditGroupPractices(url:any,EditGroupPractices:EditGroupPractices){
        return this.http.post(url,EditGroupPractices).map(res=>{
            return res.json()
        })
    }
}