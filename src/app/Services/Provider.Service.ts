import { Injectable } from '@angular/core';
import { Http } from '@angular/http';
import { CreateNewSiteModel, editNewSiteModel, deleteSiteModel, ActiveDeActiveSiteModel, DomainRegisterModel } from '../Provider/dbmodule/MUS/viewModel/musmodel';
import { ProviderInformation, AddBlogModel, ProviderLocation, ProviderImageModel, ContactUsModel, ProviderTag, MembershipPlanModel, ProviderBlogShareModel, deletePdf, UpdatePdfModel, ValidateUserNameEmailModel, StripeData, BannerColorModel, SocialMediaModel, UpdateMembershipAgreementsPdfName } from "../Models/Provider/ProviderModel";
import { ChangeUsernameModel } from '../Models/Provider/LoginProvider';
import { Subject, BehaviorSubject } from 'rxjs';
import { CardModel } from '../mus/ViewModel/viewPageModel';
import { MembershipAgreementsModel } from '../Models/AdminModel';
@Injectable()
export class ProviderService {

    photoSaver = new BehaviorSubject<object>({});
    photoSaverObsrv = this.photoSaver.asObservable();
    public componentMethodCallSource = new Subject<any>();
    // Observable string streams
    componentMethodCalled$ = this.componentMethodCallSource.asObservable();

    public componentMethodCallSingupPayment = new Subject<any>();
    componentMethodCalledSingupPayment$ = this.componentMethodCallSingupPayment.asObservable();
    constructor(private http: Http) {

    }

    savePhoto = (data) => {
        this.photoSaver.next(data);
    }

    PostProviderInfo(url: any, providerModel: ProviderInformation) {
        debugger;
        return this.http.post(url, providerModel).map(res => {
            return res.json()
        });
    }
    GetQualificationCategory(url: any) {
        return this.http.get(url).map(res => {
            return res.json()
        });
    }
    GetHomeData(url: any) {
        return this.http.get(url).map(res => {
            return res.json()
        });
    }
    MembershipPlanList(url: any) {
        return this.http.get(url).map(res => {
            return res.json()
        });
    }

    GetAvailabilityHoursDays(url: any) {
        return this.http.get(url).map(res => {
            return res.json()
        });
    }
    AddBlog(url: any, addblog: any) {

        return this.http.post(url, addblog).map(res => {
            return res.json()
        });
    }
    ProviderGetBlog(url: any, ProviderId: any) {

        var obj = { Id: ProviderId };
        return this.http.post(url, obj).map(res => {
            return res.json()
        });
    }
    GetProviderImage(url: any) {
        return this.http.get(url).map(res => {
            return res.json()
        });
    }
    GetProviderDetails(url: any) {
        return this.http.get(url).map(res => {
            return res.json()
        });
    }
    PostCurrentLoginProvider(url: any, model: ProviderInformation) {

        return this.http.post(url, model).map(res => {
            return res.json()
        });
    }
    PostCurrentLoginProviderLocation(url: any, model: ProviderLocation) {

        return this.http.post(url, model).map(res => {
            return res.json()
        });
    }
    SaveImage(url: any, model: ProviderImageModel) {

        return this.http.post(url, model).map(res => {
            return res.json()
        });
    }
    SaveChangePassword(url: any) {

        return this.http.get(url).map(res => {
            return res.json()
        });
    }
    GetContactReasons(url: any) {
        return this.http.get(url).map(res => {
            return res.json()
        });
    }
    ContactUs(url: any, ContactUsInfo: ContactUsModel) {

        return this.http.post(url, ContactUsInfo).map(res => {
            return res.json()
        });
    }
    EditBlog(url: any, BlogId: any) {

        var obj = { Id: BlogId };
        return this.http.post(url, obj).map(res => {
            return res.json()
        });
    }
    SaveUrgSchDaysHours(url: any, model: ProviderInformation) {

        return this.http.post(url, model).map(res => {
            return res.json()
        });
    }
    GetCurrentloginProviderHoursDays(url: any) {
        return this.http.get(url).map(res => {
            return res.json()
        });
    }
    DeleteBlog(url: any, BlogId: any) {

        var obj = { Id: BlogId };
        return this.http.post(url, obj).map(res => {
            return res.json()
        });
    }
    GetDashboardData(url: any) {

        return this.http.get(url).map(res => {
            return res.json()
        });
    }

    postCreateUrl(url: any) {

        // var obj = { Id:  PlanId};
        return this.http.get(url).map(res => {
            return res.json()
        });
    }
    GetAnnouncementData(url: any) {

        return this.http.get(url).map(res => {
            return res.json()
        });
    }
    DeleteEducation(url: any) {
        return this.http.get(url).map(res => {
            return res.json()
        });
    }

    //  ShareBlogWithUserData(url: any, ShareBlogData: any) {

    //     return this.http.post(url, ShareBlogData).map(res => {
    //         return res.json()
    //     });
    // }
    ShareBlogWithUserData(url: any, model: ProviderBlogShareModel) {
        debugger
        return this.http.post(url, model).map(res => {
            return res.json()
        });
    }
    SaveFinances(url: any, model: ProviderInformation) {

        return this.http.post(url, model).map(res => {
            return res.json()
        });
    }
    SaveProviderWeeklyAvailability(url: any, data: any) {

        return this.http.post(url, data).map(res => {
            return res.json()
        });
    }
    GetAgreement(url: any, data: any) {
        debugger;
        // var obj = { Id:  PlanId};
        return this.http.post(url, data).map(res => {
            return res.json();
            //  let body = res.json();
            //  // return just the response, or an empty array if there's no data
            //  return body || []; 
        });
    }
    // DeletePdf(url: any, deletePdf: any) {
    //     debugger;
    //     var obj = { Id: DeletePdfId };
    //     return this.http.post(url, obj).map(res => {
    //         return res.json()
    //     });
    // }

    DeletePdf(url: any, model: deletePdf) {
        debugger
        return this.http.post(url, model).map(res => {
            return res.json()
        });
    }
    UpdatePdfName(url: any, model: UpdatePdfModel) {
        return this.http.post(url, model).map(res => {
            return res.json()
        });
    }

    UpdateMembershipAgreementsPdfName(url: any, model: UpdateMembershipAgreementsPdfName) {
        return this.http.post(url, model).map(res => {
            return res.json()
        });
    }

    //BOC MUS
    GetAllNewSite(url: any) {
        return this.http.get(url).map(res => {
            return res.json()
        });
    }

    CreateNewSite(url: any, model: CreateNewSiteModel) {
        return this.http.post(url, model).map(res => {
            return res.json()
        });
    }

    editNewSite(url: any, model: editNewSiteModel) {
        return this.http.post(url, model).map(res => {
            return res.json()
        });
    }

    DeleteSite(url: any, model: deleteSiteModel) {
        return this.http.post(url, model).map(res => {
            return res.json()
        });
    }

    SendDomainRegisterRequest(url: any, model: DomainRegisterModel) {
        return this.http.post(url, model).map(res => {
            return res.json()
        });
    }

    GetAllRecordForViewPageByName(url: any) {
        return this.http.get(url).map(res => {
            return res.json()
        });
    }

    ActiveDeActiveSite(url: any, model: ActiveDeActiveSiteModel) {
        return this.http.post(url, model).map(res => {
            return res.json()
        });
    }

    GetMusFlagByDomainName(url: any) {
        return this.http.get(url).map(res => {
            return res.json()
        });
    }

    //EOC MUS
    Changeusername(url: any, model: ChangeUsernameModel) {
        return this.http.post(url, model).map(res => {
            return res.json()
        });
    }
    Validateusername(url: any, model: ValidateUserNameEmailModel) {
        debugger;
        return this.http.post(url, model).map(res => {
            return res.json()
        });
    }

    GetMusFlag(url: any) {
        return this.http.get(url).map(res => {
            return res.json()
        });
    }
    StripePayment(url: any, model: StripeData) {
        debugger;
        return this.http.post(url, model).map(res => {
            return res.json()
        });
    }
    GetProviderAnnouncementById(url: any) {
        debugger;
        return this.http.get(url).map(res => {
            return res.json()
        });
    }
    ApplyCouponCode(url: any) {
        debugger;
        return this.http.get(url).map(res => {
            return res.json();
        });
    }
    GetContractsData(url: any) {

        return this.http.get(url).map(res => {
            return res.json()
        });
    }
    UpdateContractsAndHipaaAssurances(url: any) {
        debugger;
        return this.http.get(url).map(res => {
            return res.json()
        });
    }

    UpdateIsImportant(url: any) {
        debugger
        return this.http.get(url).map(res => {
            return res.json()
        });
    }
    GetSubscriptionDetails(url: any) {
        return this.http.get(url).map(res => {
            return res.json()
        });
    }
    CancelSubscription(url: any) {
        debugger;
        //var obj = { id: id };
        return this.http.post(url, null).map(res => {
            return res.json()
        });
    }
    GetBannerColour(url: any) {
        return this.http.get(url).map(res => {
            return res.json()
        });
    }
    SaveBannerColour(url: any, model: BannerColorModel) {
        return this.http.post(url, model).map(res => {
            return res.json()
        })
    }
    GetBlogHelpContent(url: any) {
        return this.http.get(url).map(res => {
            return res.json()
        })
    }

    UpdateCardText(url: any, model: CardModel) {
        return this.http.post(url, model).map(res => {
            return res.json()
        });
    }

    getSocialMediaDetails(url: any) {
        return this.http.get(url).map(res => {
            return res.json()
        })
    }

    SaveSocialMediaDetails(url: any, model: SocialMediaModel) {
        return this.http.post(url, model).map(res => {
            return res.json()
        });
    }

    SaveMembershipAgreementsPdf(url: any, model: MembershipAgreementsModel) {
        return this.http.post(url, model).map(res => {
            return res.json()
        });
    }

    GetMembershipAgreementsPdf(url: any) {
        return this.http.get(url).map(res => {
            return res.json()
        });
    }
}
