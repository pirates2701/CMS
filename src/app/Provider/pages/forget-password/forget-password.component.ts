import { Component, OnInit } from '@angular/core';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { ChangePasswordModel } from '../../../Models/Provider/LoginProvider';
import { AuthenticationService } from '../../../Services/Authentication.Service';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
import { CustomValidationService } from '../../../Services/custom-validation.service';
@Component({
  selector: 'app-forget-password',
  templateUrl: './forget-password.component.html',
  styleUrls: ['./forget-password.component.scss']
})
export class ForgetPasswordComponent implements OnInit {
  public model: ChangePasswordModel={};
  hide = true;
  mod: any = {};
  loading = false;
  providerUserId: string;
  ResetPasswordForm:FormGroup;
  hideP1 = true;
  hideP2 = true;
  constructor(private toasterService: ToastrService, private spinnerService: Ng4LoadingSpinnerService, private authenticationService: AuthenticationService, private router: Router, private activatedRoute: ActivatedRoute, private fb: FormBuilder,private validationService: CustomValidationService) {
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
      password: [null, Validators.compose([Validators.required, this.validationService.ConfirmPassword, Validators.minLength(6), Validators.maxLength(20)])],
      confirmpassword: [null, Validators.compose([Validators.required, this.validationService.ConfirmPassword, Validators.minLength(6), Validators.maxLength(20)])],
      ProviderUserId: null
      }
    );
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
