import { Component, OnInit, ViewChild } from '@angular/core';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { ChangePasswordModel, ChangeUsernameModel } from '../../../Models/Provider/LoginProvider';
import { AuthenticationService } from '../../../Services/Authentication.Service';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { FormBuilder, FormGroup, Validators, AbstractControl, FormControl, FormGroupDirective, NgForm } from '@angular/forms';
import { CustomValidationService } from '../../../Services/custom-validation.service';
import { ProviderService } from '../../../Services/Provider.Service';
import { AppSettingsService } from '../../../Services/App-settings.Service';
import { ProviderInformation } from '../../../Models/Provider/ProviderModel';
import { smallDialogComponent } from '../../../components/Dialog/small-dialog/small-dialog.component';
import { ErrorStateMatcher } from '@angular/material';

export class MyErrorStateMatcher implements ErrorStateMatcher {
  isErrorState(control: FormControl | null, form: FormGroupDirective | NgForm | null): boolean {
    const invalidCtrl = !!(control && control.invalid && control.parent.dirty);
    const invalidParent = !!(control && control.parent && control.parent.invalid && control.parent.dirty);
    return (invalidCtrl || invalidParent);
  }
}

@Component({
  selector: 'app-change-provider-password',
  templateUrl: './change-provider-password.component.html',
  styleUrls: ['./change-provider-password.component.scss']
})
export class ChangeProviderPasswordComponent implements OnInit {
  matcher = new MyErrorStateMatcher();

  providerId: any;
  providername: any;
  public model: ChangePasswordModel = {};
  hide = true;
  mod: any = {};
  loading = false;
  providerUserId: string;
  ResetPasswordForm: FormGroup;
  hideP1 = true;
  hideP2 = true;
  providerInformation: any = {};
  Username: string;
  providerModel: ChangeUsernameModel = {};
  UsernameFormGroup: FormGroup;
  HasAnyPlan: boolean = false;
  confirmpassword: string;
  @ViewChild('OpenCancelSubscriptionWarningPopUp') diagWarning: smallDialogComponent;
  constructor(private providerService: ProviderService, private appSettingService: AppSettingsService, private toasterService: ToastrService, private spinnerService: Ng4LoadingSpinnerService, private authenticationService: AuthenticationService, private router: Router, private activatedRoute: ActivatedRoute, private fb: FormBuilder, private validationService: CustomValidationService) {
    this.Initialize();
    // this.activatedRoute.queryParams.subscribe(params => {
    //   this.providerUserId = this.activatedRoute.snapshot.params.userid;
    // });
    this.spinnerService.show();
    this.providerUserId = localStorage.getItem("Providerid");
    this.providerService.GetProviderDetails(this.appSettingService.getBaseUrl() + 'GetCurrentLoginProviderDetails?providerUserId=' + this.providerUserId).subscribe(response => {
      debugger;
      this.providerInformation = response.data.CurrentLoginProviderViewModel[0];
      //this.createForm();
      if (response.data.CurrentLoginProviderViewModel[0] != null) {
        this.Username = response.data.CurrentLoginProviderViewModel[0].Username;
      }
      this.CreateUsernameForm();
      this.spinnerService.hide();
    });
    this.GetSubscriptionDetails();
  }

  ngOnInit() {

  }
  CreateUsernameForm() {
    this.UsernameFormGroup = this.fb.group({
      Username: [this.Username, Validators.required],
    })
  }
  Saveusername() {
    debugger;
    this.spinnerService.show();
    if (this.UsernameFormGroup.status == 'VALID') {
      this.providerModel.ProviderUserId = this.providerInformation.Id;
      this.providerModel.Username = this.UsernameFormGroup.value.Username;
      this.providerModel.AspNetUserId = this.providerInformation.AspNetUserId;
      this.providerService.Changeusername(this.appSettingService.getBaseUrl() + 'updateUsernameByAdmin', this.providerModel).subscribe(response => {
        if (response.StatusCode == 200) //Success
        {
          debugger;
          this.spinnerService.hide();
          this.toasterService.success('Username Updated successfully');
          //this.regProvDiag.openDialog();
        }
        else if (response.StatusCode == 204) {
          debugger;
          this.spinnerService.hide();
          this.toasterService.error("Username already exist");
        }
        else {
          debugger;
          this.spinnerService.hide();
          this.toasterService.error("Something went wrong!!!");
        }
      });
    }
  }


  Initialize() {
    debugger;
    this.providerId = localStorage.getItem("Aspnetuserid");
    this.providername = localStorage.getItem("Providername");
    this.ResetPasswordForm = this.fb.group({
      // password: [null, Validators.compose([Validators.required, this.validationService.ConfirmPassword, Validators.minLength(6), Validators.maxLength(20)])],
      // confirmpassword: [null, Validators.compose([Validators.required, this.validationService.ConfirmPassword, Validators.minLength(6), Validators.maxLength(20)])],
      password: [null, Validators.compose([Validators.required, this.validationService.passwordPatternValidator()])],
      confirmpassword: [null],
      ProviderUserId: null
    }, { validator: this.checkPasswords }
    );
    this.UsernameFormGroup = this.fb.group({
      Username: [this.Username, Validators.required],
    })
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

  SaveChangePassword() {

    this.spinnerService.show();
    this.model.Password = this.ResetPasswordForm.value.password;
    this.model.ConfirmPassword = this.ResetPasswordForm.value.confirmpassword;
    this.model.ProviderUserId = this.providerId;
    this.authenticationService.changePassword(this.model)
      .subscribe(
        data => {
          if (data.Message == "Success") {

            this.spinnerService.hide();
            this.loading = false;
            this.toasterService.success("Password Updated successfully.");
            this.router.navigate(['admin/manageuser']);
          }
          else {

            this.spinnerService.hide();
            this.toasterService.error("Something went wrong.");
          }
        },
      )
  };
  GetSubscriptionDetails() {
    this.providerService.GetSubscriptionDetails(this.appSettingService.getBaseUrl() + 'GetSubscriptionDetails?providerUserId=' + localStorage.getItem("Providerid")).subscribe(response => {
      response.data.MembershipPlanResult = [];
      if (response.data.MembershipPlans) {
        response.data.MembershipPlanResult = response.data.MembershipPlans.filter(item => item.Id != "462fe911-399d-4283-3022-08d67c356d94" || item.planavailable != 0);
        this.HasAnyPlan = response.data.MembershipPlanResult.filter(p => p.planavailable === 1).length > 0;
      }
    });
  }
  OpenCancelSubscriptionPopUp(event) {
    event.source._checked = false;
    this.diagWarning.openDialog();
    this.HasAnyPlan = true;
  }
  onNoClick() {
    //this.HasAnyPlan=false;
    this.diagWarning.onNoClick();
  }

  ClosePopup() {
    //this.HasAnyPlan=false;
    this.diagWarning.onNoClick();
  }
  CancelSubscription() {
    this.spinnerService.show();
    this.providerService.CancelSubscription(this.appSettingService.getBaseUrl() + 'Payment/CancelActiveSubscription?id=' + localStorage.getItem("Providerid")).subscribe(response => {
      response;
      this.toasterService.success("Plan Cancelled successfully.");
      this.HasAnyPlan = false;
      this.diagWarning.onNoClick();
      this.spinnerService.hide();
    });

  }
}
