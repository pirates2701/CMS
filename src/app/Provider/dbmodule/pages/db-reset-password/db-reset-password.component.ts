import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
import { ProviderService } from '../../../../Services/Provider.Service';
import { ToastrService } from 'ngx-toastr';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { ConsumerService } from '../../../../Services/ConsumerService';
import { AppSettingsService } from '../../../../Services/App-settings.Service';
import { AuthenticationService } from '../../../../Services/Authentication.Service';
import { EqualTextValidator } from "angular2-text-equality-validator";
import { CustomValidationService } from '../../../../Services/custom-validation.service';
@Component({
  selector: 'app-db-reset-password',
  templateUrl: './db-reset-password.component.html',
  styleUrls: ['./db-reset-password.component.scss']
})
export class DbResetPasswordComponent implements OnInit {
  changePassword: FormGroup;
  providerUserId = localStorage.getItem("providerUserId");
  currentPassword: string;
  password: string;
  hidecurrentPassword = true;
  hidepassword = true;
  hideconfirmpassword = true;
  constructor(private providerService: ProviderService, private toasterService: ToastrService, private spinnerService: Ng4LoadingSpinnerService, private consumerService: ConsumerService, private appSettingService: AppSettingsService, private authenticationService: AuthenticationService, private formBuilder: FormBuilder,private validationService: CustomValidationService) {
    this.initialize();
    this.createPasswordForm();
  }
  ngOnInit() {
  }
  initialize() {
  }
  createPasswordForm() {
    this.changePassword = this.formBuilder.group({
      currentPassword: ['', Validators.required],
      password: [null,[Validators.required,Validators.minLength(6), Validators.maxLength(20)]],
      confirmpassword: [null, Validators.compose([Validators.required, this.validationService.ConfirmPassword, Validators.minLength(6), Validators.maxLength(20)])],
 
    }
    )
  }
  private matchPassword(AC: AbstractControl) {
    // return AC.get('enterPassword').value === AC.get('confirmPassword').value ? null : { mailmismatch: true };
    return AC.get('password').value === AC.get('confirmPassword').value ? null : { mailmismatch: true };
  }
  SaveNewPassword() {
    if (this.changePassword.status == 'VALID') {
      this.currentPassword = this.changePassword.value.currentPassword;
      this.password = this.changePassword.value.password;
      this.spinnerService.show();
      this.providerService.SaveChangePassword(this.appSettingService.getBaseUrl() + 'SaveCurrentLoginProviderPassword?providerUserId=' + this.providerUserId + '&currentPassword=' + this.currentPassword + '&password=' + this.password).subscribe(response => {
        if (response.Message == "Success") {
          this.spinnerService.hide();
          this.toasterService.success('Updated successfully');
        }
        if (response.StatusCode == 401) {
          this.spinnerService.hide();
          this.toasterService.error('Invalid password');
        }
        if (response.ServerInternalError == 500) {
          this.spinnerService.hide();
          this.toasterService.error('Something went wrong');
        }
      });
    }
  }
}
 
