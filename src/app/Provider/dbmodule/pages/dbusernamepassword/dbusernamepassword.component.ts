import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl, FormControl, FormGroupDirective, NgForm } from '@angular/forms';
import { ProviderService } from '../../../../Services/Provider.Service';
import { ToastrService } from 'ngx-toastr';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { ConsumerService } from '../../../../Services/ConsumerService';
import { AppSettingsService } from '../../../../Services/App-settings.Service';
import { AuthenticationService } from '../../../../Services/Authentication.Service';
import { EqualTextValidator } from "angular2-text-equality-validator";
import { CustomValidationService } from '../../../../Services/custom-validation.service';
import { ProviderInformation } from '../../../../Models/Provider/ProviderModel';
import { ChangePasswordModel } from '../../../../Models/Provider/LoginProvider';
import { ErrorStateMatcher } from '@angular/material';
import { ValidatorFn } from '@angular/forms';


export class MyErrorStateMatcher implements ErrorStateMatcher {
  isErrorState(control: FormControl | null, form: FormGroupDirective | NgForm | null): boolean {
    const invalidCtrl = !!(control && control.invalid && control.parent.dirty);
    const invalidParent = !!(control && control.parent && control.parent.invalid && control.parent.dirty);
    return (invalidCtrl || invalidParent);
  }
}

@Component({
  selector: 'app-dbusernamepassword',
  templateUrl: './dbusernamepassword.component.html',
  styleUrls: ['./dbusernamepassword.component.scss']
})
export class DbusernamepasswordComponent implements OnInit {
  matcher = new MyErrorStateMatcher();

  changePassword: FormGroup;
  providerUserId = localStorage.getItem("providerUserId");
  currentPassword: string;
  password: string;
  hidecurrentPassword = true;
  hidepassword = true;
  hideconfirmpassword = true;
  SignUpFormGroup: FormGroup;
  providerModel: ProviderInformation;
  providerInformation: any = {};
  public model: ChangePasswordModel = {};
  confirmpassword: string;
  //providerInfo: ProviderNewInformation;
  constructor(private providerService: ProviderService, private toasterService: ToastrService, private spinnerService: Ng4LoadingSpinnerService, private consumerService: ConsumerService, private appSettingService: AppSettingsService, private authenticationService: AuthenticationService, private formBuilder: FormBuilder, private validationService: CustomValidationService) {
    this.spinnerService.show();
    this.providerService.GetProviderDetails(this.appSettingService.getBaseUrl() + 'GetCurrentLoginProviderDetails?providerUserId=' + this.providerUserId).subscribe(response => {
      debugger;
      this.providerInformation = response.data.CurrentLoginProviderViewModel[0];
      this.createForm();
      this.spinnerService.hide();
    });

  }
  createForm() {
    this.SignUpFormGroup = this.formBuilder.group({
      Username: [this.providerInformation.Username, Validators.required],
      PrivateEmail: [this.providerInformation.Email, [Validators.required, Validators.email]],
      PublicEmail: [this.providerInformation.PublicEmail, [Validators.required, Validators.email]],
      ListservEmail: [this.providerInformation.ListservEmail, [Validators.required, Validators.email]],
      //email: [this.providerInformation.Email, Validators.required],
    });
  }
  ngOnInit() {
    this.initialize();
    this.SignUpFormGroup = this.formBuilder.group({
      FirstName: ['', Validators.required],
      MiddleName: ['', ''],
      LastName: ['', Validators.required],
      Username: ['', Validators.required],
      // password: ['', Validators.compose([Validators.required,Validators.minLength(6), Validators.maxLength(20)])],
      // confirmpassword: ['', Validators.compose([this.validationService.ConfirmPassword,Validators.required,Validators.minLength(6), Validators.maxLength(20)])],
      PrivateEmail: ['', [Validators.required, Validators.email]],
      PublicEmail: ['', [Validators.required, Validators.email]],
      ListservEmail: ['', [Validators.required, Validators.email]],
      // PrivateEmail:['', [Validators.required, Validators.email]],
      // PublicEmail:['',['', Validators.email]],
      // ListservEmail:['',['', Validators.email]],
    });
    this.createPasswordForm();
  }
  initialize() {
    this.providerModel = {
      FirstName: null,
      MiddleName: null,
      LastName: null,
      Postnominalletters: null,
      LicensedAs: null,
      LicenseNumber: null,
      Gender: null,
      Email: null,
      NPI: null,
      EIN: null,
      TaxId: null,
      WebsiteLink: null,
      Language: null,
      About: null,
      PhotoPath: null,
      VideoPath: null,
      Password: null,
      ProviderLocation: null,
      ProviderEducationDetails: null,
      ProviderExperience: null,
      // MasterEducationQualificationCategory: null,
      ProviderTag: null,
      //  StateId: null,
      ManageHoursDaysViewModel: null,
      DeleteManageHoursDaysViewModel: null,
      DeleteProviderTag: null,
      BriefDescription: null,
      Username: null,
      PrivateEmail: null,
      PublicEmail: null,
      ListservEmail: null,
    };
  }
  createPasswordForm() {
    this.changePassword = this.formBuilder.group({
      //currentPassword: ['', Validators.required],
      // password: [null, [Validators.required, Validators.minLength(6), Validators.maxLength(20)]],
      // confirmpassword: [null, Validators.compose([Validators.required, this.validationService.ConfirmPassword, Validators.minLength(6), Validators.maxLength(20)])],
      password: [null, Validators.compose([Validators.required, this.validationService.passwordPatternValidator()])],
      confirmpassword: [null],
      ProviderUserId: null
    }, { validator: this.checkPasswords }
    );
  }

  checkPasswords(group: FormGroup) { // here we have the 'passwords' group
    let password = group.controls.password.value;
    let confirmPass = group.controls.confirmpassword.value;

    return password === confirmPass ? null : { notSame: true }
  }

  somethingChanged()
  {
    this.confirmpassword = null;
  }

  // patternValidator1(): ValidatorFn {
  //   return (control: AbstractControl): { [key: string]: any } => {
  //     if (!control.value) {
  //       return null;
  //     }
  //     const regex = new RegExp('^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9]).{8,}$');
  //     const valid = regex.test(control.value);
  //     return valid ? null : { invalidPassword: true };
  //   };
  // }

  private matchPassword(AC: AbstractControl) {
    // return AC.get('enterPassword').value === AC.get('confirmPassword').value ? null : { mailmismatch: true };
    return AC.get('password').value === AC.get('confirmPassword').value ? null : { mailmismatch: true };
  }
  SaveNewPassword() {
    debugger;
    if (this.changePassword.status == 'VALID') {
      //this.currentPassword = this.changePassword.value.currentPassword;
      //this.password = this.changePassword.value.password;
      this.spinnerService.show();

      this.model.Password = this.changePassword.value.password;
      this.model.ConfirmPassword = this.changePassword.value.confirmpassword;
      this.model.ProviderUserId = this.providerInformation.AspNetUserId;
      this.authenticationService.changePassword(this.model)
        .subscribe(
          data => {

            //this.providerService.SaveChangePassword(this.appSettingService.getBaseUrl() + 'SaveCurrentLoginProviderPassword?providerUserId=' + this.providerUserId + '&currentPassword=' + this.currentPassword + '&password=' + this.password).subscribe(response => {
            if (data.Message == "Success") {
              this.spinnerService.hide();
              this.toasterService.success('Updated successfully');
              this.changePassword.reset();
            }
            // if (response.StatusCode == 401) {
            //   this.spinnerService.hide();
            //   this.toasterService.error('Invalid password');
            // }
            //if (response.ServerInternalError == 500) {
            else {
              this.spinnerService.hide();
              this.toasterService.error('Something went wrong');
              this.changePassword = this.formBuilder.group({
                password: [this.model.Password, Validators.compose([Validators.required, this.validationService.passwordPatternValidator()])],
                confirmpassword: [this.model.ConfirmPassword],
              }, { validator: this.checkPasswords }
              )
            }
          });
      this.changePassword.reset();
    }
  }

  saveUsernameEmail() {

    if (this.SignUpFormGroup.status == 'VALID') {
      //let id = localStorage.getItem("providerUserId");
      this.providerModel.ProviderUserId = this.providerUserId;
      this.providerModel.Username = this.SignUpFormGroup.value.Username;
      this.providerModel.Email = this.SignUpFormGroup.value.PrivateEmail;
      this.providerModel.PublicEmail = this.SignUpFormGroup.value.PublicEmail;
      this.providerModel.ListservEmail = this.SignUpFormGroup.value.ListservEmail;
      this.providerModel.AspNetUserId = this.providerInformation.AspNetUserId;
      this.spinnerService.show();
      this.providerService.PostCurrentLoginProvider(this.appSettingService.getBaseUrl() + 'updateUsernameEmail', this.providerModel).subscribe(response => {
        if (response.StatusCode == 200) //Success
        {
          debugger;
          this.spinnerService.hide();
          this.toasterService.success('Updated successfully');
          //this.regProvDiag.openDialog();
        }
        else if (response.StatusCode == 201) {
          debugger;
          this.spinnerService.hide();
          this.toasterService.error("Email already exist");
        }
        else if (response.StatusCode == 204) {
          debugger;
          this.spinnerService.hide();
          this.toasterService.error("Username already exist");
        }
        else if (response.StatusCode == 205) {
          debugger;
          this.spinnerService.hide();
          this.toasterService.error("Username and Email already exist");
        }
        else {
          debugger;
          this.spinnerService.hide();
          this.toasterService.error("Something went wrong!!!");
        }
      });
    }
  }
}
