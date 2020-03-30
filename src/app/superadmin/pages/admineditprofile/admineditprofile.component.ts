import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormControl, FormsModule, AbstractControl } from '@angular/forms';
import { SuperAdminModel } from '../../../Models/AdminModel';
import { AppSettingsService } from '../../../Services/App-settings.Service';
import { AdminService } from '../../../Services/AdminService';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { ToastrService } from 'ngx-toastr';
import { AuthenticationService } from '../../../Services/Authentication.Service';
@Component({
  selector: 'app-admineditprofile',
  templateUrl: './admineditprofile.component.html',
  styleUrls: ['./admineditprofile.component.scss']
})
export class AdmineditprofileComponent implements OnInit {
  SuperAdminUserId = localStorage.getItem("LoginUserId");
  SuperAdminInformation: any = {};
  EditSuperAdmin: FormGroup;
  SuperAdminInfo: SuperAdminModel;
  changePassword: FormGroup;
  currentPassword: string;
  password: string;
  public mask = ['(', /[1-9]/, /\d/, /\d/, ')', ' ', /\d/, /\d/, /\d/, '-', /\d/, /\d/, /\d/, /\d/]
  constructor(private AdminService: AdminService, private spinnerService: Ng4LoadingSpinnerService,private appSettingService: AppSettingsService,private formBuilder: FormBuilder,private toasterService: ToastrService,private AuthenticationService:AuthenticationService) { 
    this.initialize();
  this.AdminService.GetSuperAdminDetail(this.appSettingService.getBaseUrl() + 'MyProfile/EditSuperAdminUser', this.SuperAdminUserId).subscribe(response => {
   
    this.SuperAdminInformation = response.data.EditSuperAdmin;
    this.createForm();
  });
  this.createPasswordForm();
  }
  
  ngOnInit() {
  }
  initialize() {
    this.EditSuperAdmin = this.formBuilder.group({
      FirstName: [''],
      lastName: [''],
      PhoneNumber: [''],
      Email: [''],
    });
    this.SuperAdminInfo = {
      Id:null,
      FirstName: null,
      LastName: null,
      Email:null,
      PhoneNumber:null,
      Password:null,
    }
  }
  createForm() {
    this.EditSuperAdmin = this.formBuilder.group({
      FirstName: [this.SuperAdminInformation.FirstName, Validators.required],
      lastName: [this.SuperAdminInformation.LastName, Validators.required],
      PhoneNumber: [this.SuperAdminInformation.PhoneNumber, Validators.required],
      Email: [this.SuperAdminInformation.Email, Validators.required],
    });
  }
  SaveAdminInfo() {
    if (this.EditSuperAdmin.status == 'VALID') {
      this.SuperAdminInfo.Id = this.SuperAdminUserId;
      this.SuperAdminInfo.FirstName = this.EditSuperAdmin.value.FirstName;
      this.SuperAdminInfo.LastName = this.EditSuperAdmin.value.lastName;
      this.SuperAdminInfo.Email = this.EditSuperAdmin.value.Email;
      this.SuperAdminInfo.PhoneNumber = this.EditSuperAdmin.value.PhoneNumber;
     
      this.spinnerService.show();
      this.AdminService.UpdateSuperAdminInfo(this.appSettingService.getBaseUrl() + 'MyProfile/UpdateSuperAdminUser', this.SuperAdminInfo).subscribe(response => {
        if (response.Message = "Success") {
          this.spinnerService.hide();
          this.toasterService.success('Updated successfully');
        }
        else {
          this.spinnerService.hide();
          this.toasterService.error('Something went wrong');
        }
      })
    }
  }
  createPasswordForm() {
    this.changePassword = this.formBuilder.group({
      currentPassword: ['', Validators.required],
      enterPassword: ['', Validators.required],
      confirmPassword: ['', Validators.required]
    }
      , {
        validator: this.matchPassword,
      }
    )
  }
  private matchPassword(AC: AbstractControl) {
    return AC.get('enterPassword').value === AC.get('confirmPassword').value ? null : { mailmismatch: true };
  }
  SaveNewPassword() {
    if (this.changePassword.status == 'VALID') {
      this.currentPassword = this.changePassword.value.currentPassword;
      this.password = this.changePassword.value.confirmPassword;
      this.spinnerService.show();
      this.AdminService.SuperAdminSaveChangePassword(this.appSettingService.getBaseUrl() + 'MyProfile/ChangeSuperAdminPassword?UserId=' + this.SuperAdminUserId + '&currentPassword=' + this.currentPassword + '&password=' + this.password).subscribe(response => {
        if (response.Message == "Success") {
          this.spinnerService.hide();
          this.toasterService.success('Password Updated successfully');
          this.changePassword.reset();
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
