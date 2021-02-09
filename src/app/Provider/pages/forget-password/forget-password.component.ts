import { Component, OnInit } from '@angular/core';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { ChangePasswordModel } from '../../../Models/Provider/LoginProvider';
import { AuthenticationService } from '../../../Services/Authentication.Service';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { FormBuilder, FormGroup, Validators, AbstractControl, FormControl, FormGroupDirective, NgForm } from '@angular/forms';
import { CustomValidationService } from '../../../Services/custom-validation.service';
import { ErrorStateMatcher } from '@angular/material';

export class MyErrorStateMatcher implements ErrorStateMatcher {
  isErrorState(control: FormControl | null, form: FormGroupDirective | NgForm | null): boolean {
    const invalidCtrl = !!(control && control.invalid && control.parent.dirty);
    const invalidParent = !!(control && control.parent && control.parent.invalid && control.parent.dirty);
    return (invalidCtrl || invalidParent);
  }
}

@Component({
  selector: 'app-forget-password',
  templateUrl: './forget-password.component.html',
  styleUrls: ['./forget-password.component.scss']
})
export class ForgetPasswordComponent implements OnInit {
  matcher = new MyErrorStateMatcher();

  public model: ChangePasswordModel = {};
  hide = true;
  mod: any = {};
  loading = false;
  providerUserId: string;
  ResetPasswordForm: FormGroup;
  hideP1 = true;
  hideP2 = true;
  confirmpassword: string;
  constructor(private toasterService: ToastrService, private spinnerService: Ng4LoadingSpinnerService, private authenticationService: AuthenticationService, private router: Router, private activatedRoute: ActivatedRoute, private fb: FormBuilder, private validationService: CustomValidationService) {
    this.Initialize();
    this.activatedRoute.queryParams.subscribe(params => {
      this.providerUserId = this.activatedRoute.snapshot.params.userid;
    });
  }

  ngOnInit() {
    // this.model = {
    //   Password: null,
    //   confirmpassword: [null, Validators.compose([Validators.required, this.validationService.ConfirmPassword, Validators.minLength(6), Validators.maxLength(20)])],
    //   ProviderUserId: null
    // }
  }
  Initialize() {
    this.ResetPasswordForm = this.fb.group({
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

  somethingChanged() {
    this.confirmpassword = null;
  }

  SaveChangePassword() {

    this.spinnerService.show();
    this.model.Password = this.ResetPasswordForm.value.password;
    this.model.ConfirmPassword = this.ResetPasswordForm.value.confirmpassword;
    this.model.ProviderUserId = this.providerUserId;
    this.authenticationService.changePassword(this.model)
      .subscribe(
        data => {
          if (data.Message == "Success") {

            this.spinnerService.hide();
            this.loading = false;
            this.toasterService.success("Updated successfully.");
            this.router.navigate(['/providerhome']);
          }
          else {

            this.spinnerService.hide();
            this.toasterService.error("Something went wrong.");
          }
        },
      )
  };
}
