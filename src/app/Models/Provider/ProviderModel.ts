export class ProviderInformation {
    ProviderUserId?: string;
    AspNetUserId?:string;
    FirstName?: string;
    MiddleName?: string;
    LastName?: string;
    Postnominalletters?: string;
    LicensedAs?: string;
    LicenseNumber?: string;
    Supervisor?: string;
    Gender?: string;
    Email?: string;
    NPI?: string;
    EIN?: string;
    TaxId?: string;
    WebsiteLink?: string;
    Language?: string;
    About?: string;
    PhotoPath?: string;
    VideoPath?: string;
    Password?: string;
    // StateId?: string;
    ProviderLocation: ProviderLocation[];
    ProviderEducationDetails: ProviderEducationDetails[];
    // MasterEducationQualificationCategory?: MasterEducationQualificationCategory;
    ProviderTag: ProviderTag[];
    ProviderExperience: ProviderExperience[];
    ManageHoursDaysViewModel: ManageHoursDaysViewModel[];
    DeleteManageHoursDaysViewModel: ManageHoursDaysViewModel[];
    DeleteProviderTag: ProviderTag[];
    BriefDescription?: string;
    Username?:string;
    PrivateEmail?:string;
    PublicEmail?:string;
    ListservEmail?:string;
}

export class ProviderLocation {
    Latitude?: number;
    Longitude?: number;
    Address1?: string;
    State1Id?: string;
    City1?: string;
    Zip1?: string;
    PhoneNumber1?: string;
    FaxNumber1?: string;
    Address2?: string;
    State2Id?: string;
    City2?: string;
    Zip2?: string;
    PhoneNumber2?: string;
    FaxNumber2?: string;
    Location?: string;
}

export class ProviderEducationDetails {
    DegreeName?: string;
    InstituteName?: string;
    StartYear?: string;
    EndYear?: string;
    QualificationCategoryId?: string;
    SortOrder?:number;
}

export class MasterEducationQualificationCategory {
    QualificationCategoryName?: string;
}

export class ProviderTag {
    TypeCode?: number;
    MasterCode?: number;
}

export class ProviderExperience {
    Description?: string;
    PastRole?: string;
    PastMedicalOrganisation?: string;
    StartYear?: string;
    EndYear?: string;
}
export class MembershipPlanModel {
    Id?: string;
    PlanType?: string;
    PlanDescription?: string;
    PlanPrize?: string;
    PlanSpanOfTime?: string;
    PlanIncludes?: PlanIncludesModel;
    PlanIncludesId?: PlanIncludesIdModel;
    // frequency?:string;
    // frequency_interval?:string;
    // Cycles?:string;
    StripePlanId?:string;
}
export class ProviderImageModel {
    ProviderUserId?: string;
    Image?: string;
}

export interface PlanIncludesModel {
    Content,
    ContentId
}

export interface PlanIncludesIdModel {
    ContentId
}
export class ManageHoursDaysViewModel {
    AvailabilityHoursId?: string;
    AvailabilityDaysId?: string;
}
export class AddBlogModel {
    ProviderUsersId?: string;
    Image?: string;
    Title?: string;
    Description?: string;
    Id?: string;
}
export interface ContactReasonsModel {
    Id,
    Reason
}
export class ContactUsModel {
    FirstName?: string;
    LastName?: string;
    Email?: string;
    PhoneNo?: string;
    Message?: string;
    ReasonId?: string;
}
export interface MasterPlanModel {
    Id,
    Content
}
export interface GetPaymentData {

    PlanType,
    PlanDescription,
    PlanPrize,

}
export class AnnouncementViewModel {
    Id?: string;
    Title?: string;
    Content?: string;
}
export interface YearList {
    value: number;
}
export interface PastMedicalOrg {
    Id?: string;
    Org?: string;
}
// for image and video both
export class ProviderImageVideoModel {
    ProviderUserId?: string;
    Image?: string = null;
    Video?: string = null;
    Pdf?: string = null;
    PdfName?: string = null;
    PdfDataPath?:any=[];
    PdfDataname?:any=[];
    PdfList?: PdfList;
}

export class PdfList {
    PdfName?: string;
    PdfPath?: string;
    isNew?: boolean;
}

// for Bog sharing with data
export class ProviderBlogShareModel {
    TheirName?: string;
    TheirEmail?: string;
    ShareBlogEmail?: string;
    SenderName?: string;
    IsRobot?: boolean;
    Message?: string;
    BlogId?: string;
    ProviderUserId?: any;
    UserId?: any;
    URL?: any;
}

export class ProviderNewInformation {
    ProviderUserId?: string;
    FirstName?: string;
    MiddleName?: string;
    LastName?: string;
    Postnominalletters?: string;
    LicensedAs?: string;
    LicenseNumber?: string;
    Supervisor?: string;
    Gender?: string;
    Email?: string;
    NPI?: string;
    EIN?: string;
    TaxId?: string;
    WebsiteLink?: string;
    Language?: string;
    About?: string;
    BriefDescription?: string;
    PhotoPath?: string;
    VideoPath?: string;
    Password?: string;
    // StateId?: string;
    ProviderLocation: ProviderLocation[];
    ProviderEducationDetails: ProviderEducationDetails[];
    // MasterEducationQualificationCategory?: MasterEducationQualificationCategory;
    ProviderTag: ProviderTag[];
    ProviderExperience: ProviderExperience[];
    ManageHoursDaysViewModel: ManageHoursDaysViewModel[];
    DeleteManageHoursDaysViewModel: ManageHoursDaysViewModel[];
    DeleteProviderTag: ProviderTag[];
    CreatedById: string;
    MinAvgFee?: string;
    MaxAvgFee?: string;
    OutOfNetworkFA?: boolean;
    SlidingScale?: boolean;
}

export interface insuranceModel {
    item_id: number,
    item_text: string
}

export interface deletePdf
{
    Id?: any;
}
export interface UpdatePdfModel {
    PdfId?: string;
    Name?: string;
    ProviderUserId?: string;
}

export interface UpdateMembershipAgreementsPdfName {
    ID?: string;
    Name?: string;
    ModifiedById?: string;
}

export interface ValidateUserNameEmailModel {
    UserName?: string;
    Email?: string;
}
export class StripeData
{
    stripeCardSourceId?:string;
    PlanId?:string;
    UserId?:string;
    StripePlanId?:string;
    UserName?:string;
    CouponCode?:string;
    TempPassword?: string;
    PhoneNo?: string;
}
export interface BannerColorModel {
    UserId?: string;
    SelectedColor?: string;
}

export interface SocialMediaModel {
    ProviderUserId?: string;
    FacebookLink?: string;
    TwitterLink?: string;
    LinkedinLink?: string;
}