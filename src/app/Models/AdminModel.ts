export class AdminRegisterModel {
    Id?: string;
    FirstName?: string;
    MiddleName?: string;
    LastName?: string;
    Gender?: string;
    Email?: string;
    Address?: string;
    City?: string;
    StateId?: string;
    Zip?: string;
    PhoneNumber?: string;
    FaxNumber?: string;
    PhotoPath?: string;
    Password?: string;
    AdminPermissions?: AdminPermissionsModel[];
    DeletePermissions?: AdminPermissionsModel[];

}

export interface AdminListModel {
    Id,
    Name,
    Email,
    City,
    Phone,
    AdminImage
}
export class SuperAdminModel {
    Id?: string;
    FirstName?: string;
    LastName?: string;
    Email?: string;
    PhoneNumber?: string;
    Password?: string;

}
export class AdminPermissionsModel {
    AdminTabId?: string
}
export class AddMembershipPlan {
    Id?: string;
    PlanType?: string;
    PlanDescription?: string;
    PlanPrize?: string;
    PlanSpanOfTime?: string;
    MasterPlanIncludes?: MasterPlanIncludes[];
    DeletePlanIncludes?: MasterPlanIncludes[];
    PaypalPlanId?: string;
    PaypalPlanState?: string;
    PaypalPlanType?: string;
    PaypalPlanUpdate_time?: string;
    PaypalPlanCreate_time?: string;

}
export class MasterPlanIncludes {
    PlanIncludedContentId?: string;
}
export class AddNewCarsouelModel {
    Id?: string;
    FirstName?: string;
    LastName?: string;
    Email?: string;
    PhoneNumber?: string;
    Password?: string;

}
export interface PaymentModel {
    TransactionId,
    Name,
    FundTransfered,
    TransactionDate,
    PlanCancelDate
}
export class CodeInjectionModel {
    ProviderUserID?: string;
    appointment?: string;

}
export class AddAnnouncementModel {
    announcementId?: string;
    announcement?: string;
    content?: string;
    emailFlag?: boolean;
    emailLinkFlag?: boolean;
    currentDate?: string;
}
export class AddStripeCoupon {
    CouponCode?: string;
    AmountOff?: string;
    CouponDuration?: string;
    duration_in_months?: string;
}
export class AddGroupPractices {
    GroupName?: string;
    GroupLink?: string;
    GroupDescription?: string;
    UserId?: string;
}
export interface ActivateDeactivateGroupPractices {
    Id?: string;
    GroupName?: string;
    GroupLink?: string;
    GroupDescription?: string;
    UserId?: string;
    IsActive?: boolean;
}
export interface EditGroupPractices {
    Id?: string;
    GroupName?: string;
    GroupLink?: string;
    GroupDescription?: string;
    UserId?: string;
    IsActive?: boolean;
}

export interface MembershipAgreementsModel {
    PdfName?: string;
    PdfPath?: string;
    CreatedById?: string;
}