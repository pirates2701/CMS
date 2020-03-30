export interface CreateNewSiteModel {
    //Id?: string;
    SiteName?: string;
    DomainName?: string;
    CreatedById?: any;
    ModifiedById?: any;
    ProviderUsersId?: string;
    FullName? : string;
}

export interface editNewSiteModel {
    Id?: string;
    SiteName?: string;
    DomainName?: string;
    ModifiedById?: any;
}

export interface deleteSiteModel {
    Id?: string;
    DeleteById?: string;
}

export interface ActiveDeActiveSiteModel {
    Id?: string;
    isActive?: boolean;
}

export interface DomainRegisterModel{
    Id?: string;
    DomainName?: string;
   
}
export interface DoNotDisplayAgain {
    Id?: string;
    IsMUSImportant?: boolean;
}
