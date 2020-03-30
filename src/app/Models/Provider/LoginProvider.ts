export interface LoginModel {
    UserName?: string,
    Password?: string,
    Key?: string,
    Issuer?: string,
    Audience?: string,
    JwtExpireDays?: string
}
export interface ChangePasswordModel {
    Password?: string,
    ConfirmPassword?: string,
    ProviderUserId?: string
}
export interface ForgetPasswordModel {
    Email?: string,
    DateTime?:string
}
export interface ChangeUsernameModel
{
    ProviderUserId?: string;
    AspNetUserId?:string;
    Username?:string;
}