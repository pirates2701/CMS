import { Component, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder,Validators } from '@angular/forms';
import { CustomValidationService } from '../../../Services/custom-validation.service';
import { ProviderInformation } from '../../../Models/Provider/ProviderModel';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { ToastrService } from 'ngx-toastr';
import { AppSettingsService } from '../../../Services/App-settings.Service';
import { ProviderService } from '../../../Services/Provider.Service';
import { RegDialogComponent } from '../../../components/Dialog/RegDialog/RegDialog.Component';
import { Router, ActivatedRoute } from '@angular/router';
import { ValidateFormComponent } from '../../../components/Dialog/validate-form/validate-form.component';
@Component({
  selector: 'app-new-sign-up',
  templateUrl: './new-sign-up.component.html',
  styleUrls: ['./new-sign-up.component.scss']
})
export class NewSignUpComponent implements OnInit {
  public barLabel: string = "Password strength:";
  public myColors = ['#DD2C00', '#FF6D00', '#FFD600', '#AEEA00', '#00C853'];
  SignUpFormGroup:FormGroup;
  hide = true;
  providerModel: ProviderInformation;
  
  @ViewChild("registerProviderDiag") regProvDiag: RegDialogComponent;
  @ViewChild("validateSignUpForm") validateProvDiag: ValidateFormComponent;
  constructor(private router: Router,private _formBuilder: FormBuilder,private validationService: CustomValidationService,private spinnerService: Ng4LoadingSpinnerService,private toasterService: ToastrService,private appSettingService: AppSettingsService, private providerService: ProviderService) { }

  ngOnInit() {

    
    this.SignUpFormGroup = this._formBuilder.group({
      FirstName:['',Validators.required],
      MiddleName:['',''],
      LastName:['',Validators.required],
      Username:['', Validators.required],
      // password:['', Validators.required],
      // confirmpassword:['', Validators.required],
      password: ['', Validators.compose([Validators.required,Validators.minLength(6), Validators.maxLength(20)])],
      confirmpassword: ['', Validators.compose([this.validationService.ConfirmPassword,Validators.required,Validators.minLength(6), Validators.maxLength(20)])],
      PrivateEmail:['', [Validators.required, Validators.email]],
      PublicEmail:['',''],
      ListservEmail:['',''],
      // PrivateEmail:['', [Validators.required, Validators.email]],
      // PublicEmail:['',['', Validators.email]],
      // ListservEmail:['',['', Validators.email]],
    });

  }
  initialize() 
  {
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
      DeleteManageHoursDaysViewModel:null,
      DeleteProviderTag:null,
      BriefDescription:null,
      Username: null,
      PrivateEmail: null,
      PublicEmail: null,
      ListservEmail: null,
    };
  }
  Save()
  {
    debugger;
    if (this.SignUpFormGroup.status == 'INVALID') {
      this.validateProvDiag.openDialog();
    }
    if (this.SignUpFormGroup.status == 'VALID') {
      this.initialize();
      this.providerModel.ProviderTag = [];
      this.providerModel.ProviderEducationDetails = [];
      this.providerModel.ProviderExperience = [];
      this.providerModel.ProviderLocation = [];
      this.providerModel.ManageHoursDaysViewModel = [];
      this.providerModel.FirstName = this.SignUpFormGroup.value.FirstName;
      this.providerModel.MiddleName = this.SignUpFormGroup.value.MiddleName;
      this.providerModel.LastName = this.SignUpFormGroup.value.LastName;
      this.providerModel.Password = this.SignUpFormGroup.value.password;
      this.providerModel.Username = this.SignUpFormGroup.value.Username;
      this.providerModel.Email = this.SignUpFormGroup.value.PrivateEmail;
      this.providerModel.PublicEmail = this.SignUpFormGroup.value.PublicEmail;
      this.providerModel.ListservEmail = this.SignUpFormGroup.value.ListservEmail;
      this.spinnerService.show();
      this.providerService.PostProviderInfo(this.appSettingService.getBaseUrl() + 'Account/RegisterProvider', this.providerModel).subscribe(response => {
        if (response.StatusCode == 200) //Success
        {
          debugger;
          this.spinnerService.hide();
          this.regProvDiag.openDialog();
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

      })
    }
  }
  CloseValidateForm() {
    debugger;
    this.validateProvDiag.closeDialog();
  }
  redirectProvider() {
    this.spinnerService.show();
    this.regProvDiag.closeDialog();
    this.router.navigate(['/providerhome']);
    this.spinnerService.hide();
  }
}
