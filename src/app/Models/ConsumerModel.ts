export interface MasterTagResult {
  TypeCode,
  TypeName,
  MasterCode,
  MasterName
}
export interface MasterCodeObject {
  MasterCodes,
  State,
  City,
  Zipcode,
  latitude,
  longitude,
  Days,
  Hours,
  FirstName,
  LastName
}
export interface QuickSearchObject {
  MasterCodes,
  latitude,
  longitude,
  Zipcode
}
export interface ProviderListObject {
  Id,
  Name,
  Tags,
  degreename,
  providerImage
}
export interface BlogsResult {
  Id,
  Description,
  Title,
  PostedDate,
  Name,
  degreename,
  ImagePath,
  providerImage,
  letters,
  ProviderUrl
}
export interface locationmodel {
  State,
  City,
  ZipCode
}
export interface marker {
  lat?: number;
  lng?: number;
  label?: string;
  draggable?: boolean;
  providerName?: string;
  providerId?: string;
  providerURL?: string;
}
export interface ProviderModelForGettingInfo {
  Id?: string;
  URL?: string;
}

export interface LegislatorSentHistoryModel {
  SenderFirstName?: string;
  SenderLastName?: string;
  LicenseType?: number;
  LicenseTypeText?: string;
  LicenseNumber?: string;
  SenderPhoneNumber?: string;
  SenderEmailAddress?: string;
  SelectedLegislatorID?: number;
  //SelectedLegislatorEmail?: string;
  SentCustomMessage?: string;
  Subject?: string;
  AdditionalEmail?: string;
  IsLicenseNumberRequired?: boolean;
  AMHAArticles?: any;
}