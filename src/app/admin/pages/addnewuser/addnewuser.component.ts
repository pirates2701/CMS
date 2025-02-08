import { Component, OnInit } from '@angular/core';
import { ConsumerService } from '../../../Services/ConsumerService';
import { AppSettingsService } from '../../../Services/App-settings.Service';
import { MasterTags } from '../../../Enum/Enums';
import { FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { ProviderInformation, ProviderLocation, ProviderTag, ProviderEducationDetails, ProviderExperience, ManageHoursDaysViewModel } from '../../../Models/Provider/ProviderModel';
import { CustomValidationService } from '../../../Services/custom-validation.service';
import { Router } from '@angular/router';
import { CropperSettings, Bounds } from 'ng2-img-cropper';
import { DISABLED } from '@angular/forms/src/model';
import { MustMatch } from '../../../Services/must-match.validator';

@Component({
  selector: 'app-addnewuser',
  templateUrl: './addnewuser.component.html',
  styleUrls: ['./addnewuser.component.scss']
})
export class AddnewuserComponent implements OnInit {
  unamePattern = "^(?=.*[a-zA-Z])(?=.*[0-9]).{6,30}$"; //"^[a-z0-9_-]{6,20}$";

  LicensedAs = [];
  licenseNumberPlacehloder = 'License Number';
  MasterTagResult = [];
  Age = [];
  Insurance = [];
  Language = [];
  addUserForm: FormGroup;
  providerInfo: ProviderInformation;
  cropperSettings1: CropperSettings;
  croppedWidth: number;
  croppedHeight: number;
  data1: any;
  providerInfoObj: any;
  currentProviderImage: any;
  providerid: string;
  GenderTypeCode: any = [];
  showUpDateButton = true;
  updateshowbutton = false;
  disableemail = false;
  imageChangedEvent: any = '';
  croppedImage: any = '';
  cropperReady = false;
  confirmpassword: string;
  hideP1 = true;
  hideP2 = true;
  isLicenseNumberRequired = false;
  __PushAllTagsInObject: ProviderTag[];
  __AllMasterCode: any = [];
  __AllTypeCode: any = [];
  // __PushAllEducation: ProviderEducationDetails[];
  // __PushAllExperience: ProviderExperience[];
  // __PushAllLocation: ProviderLocation[];
  // __PushAllHoursDays: ManageHoursDaysViewModel[];
  // PushDaysHours = [];
  public barLabel: string = "Password strength:";
  public myColors = ['#DD2C00', '#FF6D00', '#FFD600', '#AEEA00', '#00C853'];
  options =
    {
      placeholder: "Edit Me",
      key: 'oE4B3D1C2G2B1rA1C7A6D6E1D4F4E1C10A6euiyzqqtigqeuD-8hxA-21cdbB-9H5lC-7G-7==',
      imageUploadURL: this.setting.getBaseUrl() + 'ManageTags/FroalaImageUpload',
      videoUploadURL: this.setting.getBaseUrl() + 'ManageTags/FroalaVideoUpload',
      fileUploadURL: this.setting.getBaseUrl() + 'MUS/FroalaFileUpload',
      paragraphMultipleStyles: false,
      pastePlain: true,
      requestWithCORS: false,

      toolbarButtons: ['fullscreen',
        'bold',
        'italic',
        'underline',
        '|',
        'fontFamily',
        'fontSize',
        'color',
        'inlineStyle',
        'paragraphStyle',
        'lineHeight',
        '|',
        'align',
        'formatOL',
        'formatUL',
        'outdent',
        'indent',
        'quote',
        '-',
        'insertLink',
        'insertImage',
        'insertVideo',
        'embedly',
        'insertTable',
        '|',
        'fontAwesome',
        'specialCharacters',
        'insertHR',
        'selectAll',
        'clearFormatting',
        '|',
        'print',
        'spellChecker',
        'help',
        'html',
        '|',
        'undo',
        'redo'],

      fontFamily: {
        'Arial,Helvetica,sans-serif': 'Arial',
        'Georgia,serif': 'Georgia',
        'Impact,Charcoal,sans-serif': 'Impact',
        'Tahoma,Geneva,sans-serif': 'Tahoma',
        "'Times New Roman',Times,serif": 'Times New Roman',
        'Verdana,Geneva,sans-serif': 'Verdana',
        "Roboto,sans-serif": 'Roboto',
        "Oswald,sans-serif": 'Oswald',
        "Montserrat,sans-serif": 'Montserrat',
        "Proxima Nova Rg": 'Proxima Nova',
        "'Open Sans Condensed',sans-serif": 'Open Sans Condensed'
      },
      inlineStyles: {
        'Style 1': 'font-weight: normal; font-style: italic;',
        'Style 2': 'font-weight: normal; font-style: italic; color: #2daae1;',
        'Style 3': 'font-weight: bold;',
        'Style 4': 'text-transform: uppercase;',
        'Style 5': 'text-transform: uppercase; color: #2daae1; font-weight: bold; letter-spacing: 0.3px;',
        'Style 6': 'font-weight: bold; font-style: italic; letter-spacing: 0.3px;',
        'Style 7': 'padding: 5px 10px; background: #f2f2f2; border: 1px solid #ddd; border-radius: 5px;',
      },
      paragraphStyles: {
        style1: 'Normal',
        style2: 'No Spacing',
        style3: 'Paragraph 1',
        style4: 'Paragraph 2',
        style11: 'Paragraph 3',
        style5: 'Title',
        style6: 'Subtitle',
        style7: 'Quote',
        style8: 'Intense Quote',
        style9: 'List Paragraph',
        style10: 'Code'
      },
      lineHeights: {
        Default: '',
        Single: '1',
        '1.10': '1.10',
        '1.15': '1.15',
        '1.20': '1.20',
        '1.25': '1.25',
        '1.30': '1.30',
        '1.35': '1.35',
        '1.40': '1.40',
        '1.45': '1.45',
        '1.50': '1.50',
        '1.75': '1.75',
        Double: '2'
      }
    }


  fileChangeEvent(event: any): void {
    this.imageChangedEvent = event;
  }
  imageCropped(image: string) {
    this.croppedImage = image;
    this.currentProviderImage = "";
  }
  imageLoaded() {
    this.cropperReady = true;
  }
  imageLoadFailed() {
    console.log('Load failed');
  }
  constructor(private validationService: CustomValidationService, private setting: AppSettingsService, private consumerService: ConsumerService, private toasterService: ToastrService, private spinnerService: Ng4LoadingSpinnerService, private appSettingService: AppSettingsService, private fb: FormBuilder, private router: Router) {
    this.Initialize();

    this.providerid = localStorage.getItem("EditProviderUserId");
    if (this.providerid == null || this.providerid == undefined || this.providerid == '') {
      //this.showUpDateButton = true;
    }
    else {
      this.consumerService.GetProviderById(this.appSettingService.getBaseUrl() + 'ManageUser/GetProviderById?id=' + this.providerid).subscribe(response => {

        this.showUpDateButton = false;
        this.updateshowbutton = true;
        this.providerInfoObj = response.data.ProvidersModel;
        this.currentProviderImage = this.appSettingService.getImageUrl() + "/" + response.data.ProvidersModel.PhotoPath;
        this.removePassword();
        this.InsertData();
        this.disableemail = true;
        this.addUserForm.controls['userName'].disable();
      });
    }
    this.consumerService.MasterTagList(this.appSettingService.getBaseUrl() + 'GetMasterTagForProvSignup').subscribe(response => {
      this.Age = response.data.MasterData.filter(x => x.TypeCode == MasterTags.Gender);
      this.Insurance = response.data.MasterData.filter(x => x.TypeCode == MasterTags.Insurance);
      this.LicensedAs = response.data.MasterData.filter(x => x.TypeCode == MasterTags.LicensedAs).sort((a, b) => a.OrderOnUI - b.OrderOnUI);
      this.Language = response.data.MasterData.filter(x => x.TypeCode == MasterTags.Language);
      response.data.MasterData.forEach(element => {
        this.MasterTagResult.push({
          TypeCode: element.TypeCode,
          TypeName: element.TypeName,
          MasterName: element.MasterName,
          MasterCode: element.MasterCode
        })
      });
    });
    //image cropper
    // this.cropperSettings1 = new CropperSettings();
    // // this.cropperSettings1.width = 264;
    // // this.cropperSettings1.height = 150;

    // //  this.cropperSettings1.croppedWidth = 264;
    // //  this.cropperSettings1.croppedHeight = 150;
    // //this.cropperSettings1.croppedWidth = 120;
    // //this.cropperSettings1.croppedHeight = 120;

    //  this.cropperSettings1.canvasWidth = 500;
    //  this.cropperSettings1.canvasHeight = 300;

    // // this.cropperSettings1.minWidth = 100;
    // // this.cropperSettings1.minHeight = 100;

    // this.cropperSettings1.rounded = false;
    // //this.cropperSettings1.keepAspect = false;

    // this.cropperSettings1.cropperDrawSettings.strokeColor = 'rgba(255,255,255,1)';
    // this.cropperSettings1.cropperDrawSettings.strokeWidth = 2;

    // //this.data1 = {};
    this.croppedImage = "";
    /////
  }
  //image crop
  // cropped(bounds: Bounds) {
  //   this.croppedHeight = bounds.bottom - bounds.top;
  //   this.croppedWidth = bounds.right - bounds.left;
  //   this.currentProviderImage="";
  // }
  ngOnInit() {
  }
  InsertData() {
    this.addUserForm = this.fb.group({
      firstName: [this.providerInfoObj.FirstName, Validators.required],
      middleName: [this.providerInfoObj.MiddleName],
      lastName: [this.providerInfoObj.LastName, Validators.required],
      Postnominalletters: [this.providerInfoObj.Postnominalletters],
      licencedAs: this.fb.control(this.providerInfoObj.LicensedAs, Validators.required),
      licencedNumber: [this.providerInfoObj.LicenseNumber, Validators.required],
      supervisor: [this.providerInfoObj.Supervisor],
      gender: [this.providerInfoObj.Gender],
      npi: [this.providerInfoObj.NPI],
      ein: [this.providerInfoObj.EIN],
      taxId: [this.providerInfoObj.TaxId],
      email: [this.providerInfoObj.Email, Validators.email],
      websiteLink: [this.providerInfoObj.WebsiteLink],
      language: [this.providerInfoObj.Language, Validators.required],
      about: [this.providerInfoObj.About],
      image: [this.providerInfoObj.PhotoPath],
      BriefDescription: [this.providerInfoObj.BriefDescription],
      userName: [''],
      password: [''],
      confirmpassword: ['']
      //imageProvider: [this.providerInfoObj.imageProvider],
    });
    this.addRemoveValidation(this.providerInfoObj.LicensedAs, true);
  }
  Initialize() {
    this.addUserForm = this.fb.group({
      firstName: ['', Validators.required],
      middleName: [''],
      lastName: ['', Validators.required],
      Postnominalletters: [''],
      licencedAs: this.fb.control('', Validators.required),
      licencedNumber: ['', Validators.required],
      supervisor: [''],
      gender: [''],
      npi: [''],
      ein: [''],
      taxId: [''],
      email: ['', Validators.email],
      websiteLink: [''],
      language: ['', Validators.required],
      about: [''],
      BriefDescription: [''],
      image: [''],
      imageProvider: [''],
      //password: ['', Validators.required],
      //confirmpassword: ['', Validators.required],
      userName: ['', Validators.required], //['', [Validators.required, Validators.pattern(this.unamePattern)]],
      password: ['', Validators.compose([Validators.required, this.validationService.passwordPatternValidator()])],
      confirmpassword: ['', Validators.required]
    }, {
      validator: MustMatch('password', 'confirmpassword')
    }
    );
    this.providerInfo = {
      // ProviderUserId: null,
      FirstName: null,
      MiddleName: null,
      LastName: null,
      Postnominalletters: null,
      LicensedAs: null,
      LicenseNumber: null,
      Supervisor: null,
      Gender: null,
      Email: null,
      NPI: null,
      EIN: null,
      TaxId: null,
      WebsiteLink: null,
      About: null,
      Language: null,
      PhotoPath: null,
      VideoPath: null,
      Password: null,
      Username: null,
      ProviderLocation: null,
      ProviderEducationDetails: null,
      ProviderExperience: null,
      ProviderTag: null,
      ManageHoursDaysViewModel: null,
      DeleteManageHoursDaysViewModel: null,
      DeleteProviderTag: null,
      BriefDescription: null

    }
  }

  addRemoveValidation(masterName, flag) {
    let result: boolean = true;
    if (flag) {
      result = masterName.includes("Associate");
    } else {
      result = masterName.value.includes("Associate");
    }
    if (result) {
      this.isLicenseNumberRequired = false;
      this.licenseNumberPlacehloder = 'Associate License Number';
      this.addUserForm.controls["licencedNumber"].setErrors(null);
      this.addUserForm.controls["licencedNumber"].clearValidators();
      this.addUserForm.controls["licencedNumber"].updateValueAndValidity();
    } else {
      this.isLicenseNumberRequired = true;
      this.licenseNumberPlacehloder = 'License Number';
      this.addUserForm.controls["licencedNumber"].setValidators(Validators.required);
      this.addUserForm.controls["licencedNumber"].updateValueAndValidity();
    }
  }

  somethingChanged() {
    this.confirmpassword = null;
  }

  private matchPassword(AC: AbstractControl) {
    return AC.get('password').value === AC.get('confirmpassword').value ? null : { mailmismatch: true };
  }
  SaveUserInfo() {
    if (this.providerid == null) {
      if (this.addUserForm.status == 'VALID') {

        this.providerInfo.ProviderTag = [];
        // this.providerInfo.ProviderEducationDetails = [];
        // this.providerInfo.ProviderExperience = [];
        // this.providerInfo.ProviderLocation = [];
        // this.providerInfo.ManageHoursDaysViewModel = [];

        this.__PushAllTagsInObject = [];
        this.__PushAllTagsInObject = [];
        this.MasterTagResult.forEach(element => {
          if (element.TypeName == "Gender") {
            this.GenderTypeCode.push(element)
          }
        })
        if (this.GenderTypeCode.length > 0) {
          this.GenderTypeCode.forEach(element => {
            if (element.MasterName === this.addUserForm.value.gender) {
              this.__PushAllTagsInObject.push({
                TypeCode: element.TypeCode,
                MasterCode: element.MasterCode
              })
            }
          })
        }

        if (this.__PushAllTagsInObject != undefined) {
          this.__PushAllTagsInObject.forEach(element => {
            this.__AllMasterCode.push(element.MasterCode);
            this.__AllTypeCode.push(element.TypeCode);
          })
        }

        //this.providerInfo.ProviderUserId = '';
        this.providerInfo.FirstName = this.addUserForm.value.firstName;
        this.providerInfo.LastName = this.addUserForm.value.lastName;
        this.providerInfo.Postnominalletters = this.addUserForm.value.Postnominalletters;
        this.providerInfo.MiddleName = this.addUserForm.value.middleName;
        this.providerInfo.NPI = this.addUserForm.value.npi;
        this.providerInfo.About = this.addUserForm.value.about;
        this.providerInfo.BriefDescription = this.addUserForm.value.BriefDescription;
        this.providerInfo.EIN = this.addUserForm.value.ein;
        this.providerInfo.Email = this.addUserForm.value.email;
        this.providerInfo.Gender = this.addUserForm.value.gender;
        this.providerInfo.Password = this.addUserForm.value.password;
        this.providerInfo.Username = this.addUserForm.value.userName;
        this.providerInfo.LicensedAs = this.addUserForm.value.licencedAs;
        this.providerInfo.PhotoPath = this.croppedImage;
        // if (this.addUserForm.value.licencedAs.MasterName != null) {
        //   this.providerInfo.LicencedAs = this.addUserForm.value.licencedAs.MasterName;
        // }
        // else {
        //   this.providerInfo.LicencedAs = this.addUserForm.value.licencedAs;
        // }
        this.providerInfo.LicenseNumber = this.addUserForm.value.licencedNumber;
        this.providerInfo.Supervisor = this.addUserForm.value.supervisor;
        this.providerInfo.TaxId = this.addUserForm.value.taxId;
        this.providerInfo.WebsiteLink = this.addUserForm.value.websiteLink;
        if (this.addUserForm.value.language.MasterName != null) {
          this.providerInfo.Language = this.addUserForm.value.language.MasterName;
        }
        else {
          this.providerInfo.Language = this.addUserForm.value.language;
        }
        this.providerInfo.ProviderTag = this.__PushAllTagsInObject;
        //

        this.spinnerService.show();
        this.consumerService.PostProviderUserDetails(this.appSettingService.getBaseUrl() + 'Account/RegisterProviderByAdmin', this.providerInfo).subscribe(response => {
          if (response.StatusCode == 200) //Success
          {
            this.spinnerService.hide();
            this.toasterService.success('Provider updated successfully');
            this.router.navigate(['/admin/manageuser']);
          }
          else if (response.StatusCode == 201) {
            this.spinnerService.hide();
            this.toasterService.error("Email already exist");
          }
          else {
            this.spinnerService.hide();
            this.toasterService.error('Something went wrong');
          }
        })
      }
    }
    else {
      if (this.addUserForm.status == 'VALID') {
        this.__PushAllTagsInObject = [];

        this.__PushAllTagsInObject = [];
        this.MasterTagResult.forEach(element => {
          if (element.TypeName == "Gender") {
            this.GenderTypeCode.push(element)
          }
        })
        if (this.GenderTypeCode.length > 0) {
          this.GenderTypeCode.forEach(element => {
            if (element.MasterName === this.addUserForm.value.gender) {
              this.__PushAllTagsInObject.push({
                TypeCode: element.TypeCode,
                MasterCode: element.MasterCode
              })
            }
          })
        }

        if (this.__PushAllTagsInObject != undefined) {
          this.__PushAllTagsInObject.forEach(element => {
            this.__AllMasterCode.push(element.MasterCode);
            this.__AllTypeCode.push(element.TypeCode);
          })
        }

        this.providerInfo.ProviderUserId = this.providerid;
        this.providerInfo.FirstName = this.addUserForm.value.firstName;
        this.providerInfo.LastName = this.addUserForm.value.lastName;
        this.providerInfo.Postnominalletters = this.addUserForm.value.Postnominalletters;
        this.providerInfo.MiddleName = this.addUserForm.value.middleName;
        this.providerInfo.NPI = this.addUserForm.value.npi;
        this.providerInfo.About = this.addUserForm.value.about;
        this.providerInfo.BriefDescription = this.addUserForm.value.BriefDescription;
        this.providerInfo.EIN = this.addUserForm.value.ein;
        this.providerInfo.Email = this.addUserForm.value.email;
        this.providerInfo.Gender = this.addUserForm.value.gender;
        this.providerInfo.Password = this.addUserForm.value.password;
        this.providerInfo.LicensedAs = this.addUserForm.value.licencedAs;
        this.providerInfo.PhotoPath = this.croppedImage;
        this.providerInfo.LicenseNumber = this.addUserForm.value.licencedNumber;
        this.providerInfo.Supervisor = this.addUserForm.value.supervisor;
        this.providerInfo.TaxId = this.addUserForm.value.taxId;
        this.providerInfo.WebsiteLink = this.addUserForm.value.websiteLink;
        this.providerInfo.Language = this.addUserForm.value.language;
        this.providerInfo.ProviderTag = this.__PushAllTagsInObject;
        this.spinnerService.show();
        this.consumerService.PostProviderUserDetails(this.appSettingService.getBaseUrl() + 'Account/RegisterProviderByAdmin', this.providerInfo).subscribe(response => {
          if (response.Message = "Success") {
            this.spinnerService.hide();

            this.toasterService.success('Provider updated successfully');
            this.router.navigate(['/admin/manageuser']);
          }
          else {
            this.spinnerService.hide();
            this.toasterService.error('Something went wrong');
          }

        })
      }

      else {
        this.toasterService.error('Something went wrong');
      }
    }
  }

  UpdateUserInfo() {
    if (this.addUserForm.valid == true) {

      this.__PushAllTagsInObject = [];
      this.MasterTagResult.forEach(element => {
        if (element.TypeName == "Gender") {
          this.GenderTypeCode.push(element)
        }
      })
      if (this.GenderTypeCode.length > 0) {
        this.GenderTypeCode.forEach(element => {
          if (element.MasterName === this.addUserForm.value.gender) {
            this.__PushAllTagsInObject.push({
              TypeCode: element.TypeCode,
              MasterCode: element.MasterCode
            })
          }
        })
      }


      if (this.__PushAllTagsInObject != undefined) {
        this.__PushAllTagsInObject.forEach(element => {
          this.__AllMasterCode.push(element.MasterCode);
          this.__AllTypeCode.push(element.TypeCode);
        })
      }

      this.providerInfo.ProviderUserId = this.providerid;
      this.providerInfo.FirstName = this.addUserForm.value.firstName;
      this.providerInfo.LastName = this.addUserForm.value.lastName;
      this.providerInfo.MiddleName = this.addUserForm.value.middleName;
      this.providerInfo.Postnominalletters = this.addUserForm.value.Postnominalletters;
      this.providerInfo.NPI = this.addUserForm.value.npi;
      this.providerInfo.About = this.addUserForm.value.about;
      this.providerInfo.BriefDescription = this.addUserForm.value.BriefDescription;
      this.providerInfo.EIN = this.addUserForm.value.ein;
      this.providerInfo.Email = this.addUserForm.value.email;
      this.providerInfo.Gender = this.addUserForm.value.gender;
      this.providerInfo.Password = this.addUserForm.value.password;
      this.providerInfo.LicensedAs = this.addUserForm.value.licencedAs;
      this.providerInfo.PhotoPath = this.croppedImage;
      this.providerInfo.LicenseNumber = this.addUserForm.value.licencedNumber;
      this.providerInfo.Supervisor = this.addUserForm.value.supervisor;
      this.providerInfo.TaxId = this.addUserForm.value.taxId;
      this.providerInfo.WebsiteLink = this.addUserForm.value.websiteLink;
      this.providerInfo.Language = this.addUserForm.value.language;
      this.providerInfo.ProviderTag = this.__PushAllTagsInObject;
      this.spinnerService.show();
      this.consumerService.PostProviderUserDetails(this.appSettingService.getBaseUrl() + 'Account/RegisterProviderByAdmin', this.providerInfo).subscribe(response => {
        if (response.Message = "Success") {
          this.spinnerService.hide();
          this.toasterService.success('Provider updated successfully');
          this.router.navigate(['/admin/manageuser']);
        }
        else {
          this.spinnerService.hide();
          this.toasterService.error('Something went wrong');
        }
      })
    }
    else {
      this.toasterService.error('Please fill the required fields');
    }
  }

  removePassword() {
    document.getElementById("removePassword").remove();
  }

  // Only AlphaNumeric
  keyPressAlphaNumeric(event) {
    var inp = String.fromCharCode(event.keyCode);

    if (/[a-zA-Z0-9]/.test(inp)) {
      return { notSame: true };
    } else {
      return { notSame: false };
    }
  }
}
