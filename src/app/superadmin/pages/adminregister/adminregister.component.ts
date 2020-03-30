import { Component, OnInit } from '@angular/core';
// import { CropperSettings, Bounds } from 'ng2-img-cropper';
import { Validators, FormGroup, FormBuilder } from '@angular/forms';
import { AdminRegisterModel, AdminPermissionsModel } from '../../../Models/AdminModel';
import { AdminService } from '../../../Services/AdminService';
import { ConsumerService } from '../../../Services/ConsumerService';
import { AppSettingsService } from '../../../Services/App-settings.Service';
import { ToastrService } from 'ngx-toastr';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthenticationService } from '../../../Services/Authentication.Service';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { ImageCropperModule } from 'ngx-image-cropper';
@Component({
  selector: 'app-adminregister',
  templateUrl: './adminregister.component.html',
  styleUrls: ['./adminregister.component.scss']
})
export class AdminregisterComponent implements OnInit {
  //image crop
  name: string;
  data1: any;
  // cropperSettings1: CropperSettings;
  // croppedWidth: number;
  // croppedHeight: number;
  hide = true;
  StateList = [];
  PermissionsList = [];
  SelectedPermissionsList = [];
  AdminPermissionsModel: AdminPermissionsModel[];
  AdminRegisterInfo: AdminRegisterModel;
  Permission = [];
  PermissionId = [];
  checkedPermission = [];
  //
  AdminInformation: any = {};
  IsEditId: any;
  public mask = ['(', /[1-9]/, /\d/, /\d/, ')', ' ', /\d/, /\d/, /\d/, '-', /\d/, /\d/, /\d/, /\d/]
  RegisterAdminForm: FormGroup;
  AddButton = true;
  UpdateButton = false;
  PasswordBlock = true;
  currentAdminImage: any;
  DeletedPermissions = [];
  DeletedPermissionsModel: AdminPermissionsModel[];
  imageChangedEvent: any = '';
  croppedImage: any = '';
  cropperReady = false;

  fileChangeEvent(event: any): void {
      this.imageChangedEvent = event;
  }
  imageCropped(image: string) {
      this.croppedImage = image;
      this.currentAdminImage="";
  }
  imageLoaded() {
    this.cropperReady = true;
  }
  imageLoadFailed () {
    console.log('Load failed');
  }
  constructor(private fb: FormBuilder, private AdminService: AdminService, private setting: AppSettingsService, private toastr: ToastrService, private router: Router, private ConsumerService: ConsumerService, private AuthenticationService: AuthenticationService, private spinnerService: Ng4LoadingSpinnerService) {
    this.initialize();

    this.ConsumerService.StateList(this.setting.getBaseUrl() + 'GetStateForProvSignUp').subscribe(response => {
      response.data.StateViewModel.forEach(element => {
        this.StateList.push(element);
      });;
    })
     
    this.AdminService.PermissionTabs(this.setting.getBaseUrl() + 'AdminUser/GetPermissionTabs').subscribe(response => {
       
      response.data.MasterAdminTabsModel.forEach(element => {
         
        this.PermissionsList.push(element);

      });
    })
    this.IsEditId = localStorage.getItem('EditAdminId');
    if (this.IsEditId != ""&& this.IsEditId!=undefined) {
      this.AddButton = false;
      this.UpdateButton = true;
      this.PasswordBlock = false;
      // this.spinnerService.show();
      this.AdminService.EditAdminUser(this.setting.getBaseUrl() + 'AdminUser/EditAdminUser', this.IsEditId).subscribe(
        data => {

          if (data.StatusCode == 200) //Success
          {
             
            this.spinnerService.hide();
            if (data.data.Getadmin[0].PermissionIds != null)
            {
              this.PermissionId = data.data.Getadmin[0].PermissionIds.split(","),
              this.AdminService.PermissionTabs(this.setting.getBaseUrl() + 'AdminUser/GetPermissionTabs').subscribe(response => {
                response.data.MasterAdminTabsModel.forEach(item => {
                var checked = this.PermissionId.findIndex(x => x.toUpperCase() == item.Id.toUpperCase());

                this.PermissionsList.push({
                  Id: item.Id,
                  TabName: item.TabName,
                  Status: checked != -1 ? "Checked" : "Unchecked"
                });
              });
            });
            }
            else
            {
              this.AdminService.PermissionTabs(this.setting.getBaseUrl() + 'AdminUser/GetPermissionTabs').subscribe(response => {

                response.data.MasterAdminTabsModel.forEach(element => {
        
                  // this.PermissionsList.push(element);
                  this.PermissionsList.push({
                    Id: element.Id,
                    TabName: element.TabName,
                    Status: "Unchecked"
                  });
                });
              });
            }
           
            // this.Permission=data.data.Getadmin[0].PlanIncludes.split(","),
            // this.PermissionId=data.data.Getadmin[0].PlanIncludesId.split(","),
            this.AdminInformation = data.data.Getadmin[0]
            this.createAdminForm();
          }

        });


    }
    else {
      this.AdminService.PermissionTabs(this.setting.getBaseUrl() + 'AdminUser/GetPermissionTabs').subscribe(response => {

        response.data.MasterAdminTabsModel.forEach(element => {

          // this.PermissionsList.push(element);
          this.PermissionsList.push({
            Id: element.Id,
            TabName: element.TabName,
            Status: "Unchecked"
          });
        });
      });
    }
    //image cropper
    // this.cropperSettings1 = new CropperSettings();
    // this.cropperSettings1.width = 200;
    // this.cropperSettings1.height = 200;

    // this.cropperSettings1.croppedWidth = 200;
    // this.cropperSettings1.croppedHeight = 200;

    // this.cropperSettings1.canvasWidth = 500;
    // this.cropperSettings1.canvasHeight = 300;

    // this.cropperSettings1.minWidth = 10;
    // this.cropperSettings1.minHeight = 10;

    // this.cropperSettings1.rounded = false;
    // this.cropperSettings1.keepAspect = false;

    // this.cropperSettings1.cropperDrawSettings.strokeColor = 'rgba(255,255,255,1)';
    // this.cropperSettings1.cropperDrawSettings.strokeWidth = 2;

    // this.data1 = {};



  }

  ngOnInit() {
  }
  checkIfMatchingPasswords(passwordKey: string, passwordConfirmationKey: string) {
    return (group: FormGroup) => {
      let passwordInput = group.controls[passwordKey],
        passwordConfirmationInput = group.controls[passwordConfirmationKey];
      if (passwordInput.value !== passwordConfirmationInput.value) {
        return passwordConfirmationInput.setErrors({ notEquivalent: true })
      }
      else {
        return passwordConfirmationInput.setErrors(null);
      }
    }
  }
  //image crop
  // cropped(bounds: Bounds) {
  //   this.croppedHeight = bounds.bottom - bounds.top;
  //   this.croppedWidth = bounds.right - bounds.left;
  // }
  RegisterAdminFormSubmit(model) {
     
    var obj: any = {};
    this.initalizeModel();
    this.AdminPermissionsModel = [];
    this.SelectedPermissionsList.forEach(element => {
      this.AdminPermissionsModel.push({
        // TypeCode=element.TypeCode,
        AdminTabId: element
      })
    })
    if (this.RegisterAdminForm.valid == true) {
      this.spinnerService.show();
      this.AdminRegisterInfo.FirstName = model.FirstName
      this.AdminRegisterInfo.MiddleName = model.MiddleName
      this.AdminRegisterInfo.LastName = model.LastName
      this.AdminRegisterInfo.Email = model.Email
      this.AdminRegisterInfo.Gender = model.Gender
      this.AdminRegisterInfo.Address = model.Address
      this.AdminRegisterInfo.City = model.City
      this.AdminRegisterInfo.StateId = model.State
      this.AdminRegisterInfo.Zip = model.Zip
      this.AdminRegisterInfo.PhoneNumber = model.Phone
      this.AdminRegisterInfo.FaxNumber = model.Fax
      //this.AdminRegisterInfo.PhotoPath = this.data1.image
      this.AdminRegisterInfo.PhotoPath = this.croppedImage
      this.AdminRegisterInfo.Password = model.enterPassword
      this.AdminRegisterInfo.AdminPermissions = this.SelectedPermissionsList
      this.AdminRegisterInfo.AdminPermissions = this.AdminPermissionsModel
      this.AdminService.RegisterAdmin(this.setting.getBaseUrl() + "Account/RegisterAdmin", this.AdminRegisterInfo).subscribe(
        data => {
          if (data.StatusCode == 200) //Success
          {
            this.spinnerService.hide();
            this.toastr.success("Admin Added successfully");
            this.RegisterAdminForm.reset();
            //this.data1 = {};
            this.croppedImage={};
            this.router.navigate(['/superadmin/addadminstrator']);
          }
          else if (data.StatusCode == 201) {
            this.spinnerService.hide();
            this.toastr.error("Email already exist");
          }
          else {
            this.spinnerService.hide();
            this.toastr.error("Something went wrong!!!");
          }
        },
        error => {
        }
      );
    }
  }
  createAdminForm() {
 
    this.RegisterAdminForm = this.fb.group({
      FirstName: [this.AdminInformation.FirstName, Validators.required],
      MiddleName: [this.AdminInformation.MiddleName],
      LastName: [this.AdminInformation.LastName, Validators.required],
      Email: [this.AdminInformation.Email, Validators.required],
      Gender: this.fb.control(this.AdminInformation.Gender, Validators.required),
      Address: [this.AdminInformation.Address, Validators.required],
      City: [this.AdminInformation.City, Validators.required],
      State: this.fb.control(this.AdminInformation.StateId, Validators.required),
      Zip: [this.AdminInformation.Zip],
      Phone: [this.AdminInformation.PhoneNumber, Validators.required],
      Fax: [this.AdminInformation.FaxNumber],
      imageAdmin: [''],
      enterPassword: [''],
      confirmPassword: [''],
    }, { validator: this.checkIfMatchingPasswords('enterPassword', 'confirmPassword') });
    this.currentAdminImage = this.setting.getImageUrl() + "/" + this.AdminInformation.PhotoPath
  }
  initalizeModel() {
    this.AdminRegisterInfo = {
      FirstName: null,
      MiddleName: null,
      LastName: null,
      Email: null,
      Gender: null,
      Address: null,
      City: null,
      StateId: null,
      Zip: null,
      PhoneNumber: null,
      FaxNumber: null,
      PhotoPath: null,
      Password: null,
      AdminPermissions: null,
    };
  }
  initialize() {

    this.RegisterAdminForm = this.fb.group({
      FirstName: ['', Validators.required],
      MiddleName: [''],
      LastName: ['', Validators.required],
      Gender: this.fb.control('', Validators.required),
      Email: ['', [Validators.required, Validators.email]],
      Address: ['', Validators.required],
      City: ['', Validators.required],
      State: this.fb.control('', Validators.required),
      Zip: ['', Validators.required],
      Phone: ['', Validators.required],
      Fax: [''],
      imageAdmin: [''],
      enterPassword: ['', Validators.required],
      confirmPassword: ['', Validators.required],
    }, { validator: this.checkIfMatchingPasswords('enterPassword', 'confirmPassword') });

  }
  OnToggleType(event) {
    if (event.checked == true) {
      this.SelectedPermissionsList.push(event.source.value);
      if (this.DeletedPermissions.includes(event.source.value)) {
        let index = this.DeletedPermissions.indexOf(event.source.value);
        this.DeletedPermissions.splice(index, 1);

      }
    }
    else {
      this.DeletedPermissions.push(event.source.value);
      if (this.SelectedPermissionsList.includes(event.source.value)) {
        let index = this.SelectedPermissionsList.indexOf(event.source.value);
        this.SelectedPermissionsList.splice(index, 1);

      }
    }
  }
  Cancel(){
    this.router.navigate(['/superadmin/addadminstrator']);
  }
  UpdateAdmin(model) {
     
    var obj: any = {};
 this.initalizeModel();
    this.AdminPermissionsModel = [];
    this.DeletedPermissionsModel = [];
 
    this.SelectedPermissionsList.forEach(element => {
      this.AdminPermissionsModel.push({
        // TypeCode=element.TypeCode,
        AdminTabId: element
      })
    })
    this.DeletedPermissions.forEach(element => {
      this.DeletedPermissionsModel.push({
        // TypeCode=element.TypeCode,
        AdminTabId: element
      })
    })
    if (this.RegisterAdminForm.valid == true) {
      this.spinnerService.show();
    this.AdminRegisterInfo.Id = this.IsEditId
    this.AdminRegisterInfo.FirstName = model.FirstName
    this.AdminRegisterInfo.MiddleName = model.MiddleName
    this.AdminRegisterInfo.LastName = model.LastName
    this.AdminRegisterInfo.Email = model.Email
    this.AdminRegisterInfo.Gender = model.Gender
    this.AdminRegisterInfo.Address = model.Address
    this.AdminRegisterInfo.City = model.City
    this.AdminRegisterInfo.StateId = model.State
    this.AdminRegisterInfo.Zip = model.Zip
    this.AdminRegisterInfo.PhoneNumber = model.Phone
    this.AdminRegisterInfo.FaxNumber = model.Fax
    //this.AdminRegisterInfo.PhotoPath = this.data1.image
    this.AdminRegisterInfo.PhotoPath = this.croppedImage
    this.AdminRegisterInfo.DeletePermissions = this.DeletedPermissionsModel
    this.AdminRegisterInfo.AdminPermissions = this.AdminPermissionsModel
    this.AdminService.UpdateAdmin(this.setting.getBaseUrl() + "AdminUser/UpdateAdmin", this.AdminRegisterInfo).subscribe(
      data => {
        if (data.StatusCode == 200) //Success
        {
          this.spinnerService.hide();
          this.toastr.success("Updated successfully");
          this.RegisterAdminForm.reset();
          //this.data1 = {};
          this.croppedImage={};
          this.router.navigate(['/superadmin/addadminstrator']);
        }

        else {
          this.spinnerService.hide();
          this.toastr.error("Something went wrong!!!");
        }
      },
      error => {
      }
    );
  }
  }
}
