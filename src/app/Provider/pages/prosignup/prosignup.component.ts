import { Component, OnInit, NgZone, ElementRef, ViewChild, ViewEncapsulation, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormControl, FormsModule, ReactiveFormsModule, AbstractControl } from '@angular/forms';
import { ConsumerService } from '../../../Services/ConsumerService';
import { AppSettingsService } from '../../../Services/App-settings.Service';
import { MasterTags } from '../../../Enum/Enums';
import { MasterTagResult } from '../../../Models/ConsumerModel';
import { } from 'googlemaps';
import { AgmCoreModule, MapsAPILoader } from '@agm/core';
import { BrowserModule } from '@angular/platform-browser';
import { ProviderInformation, ProviderLocation, ProviderTag, ProviderEducationDetails, ProviderExperience, ManageHoursDaysViewModel, ValidateUserNameEmailModel } from '../../../Models/Provider/ProviderModel';
import { element } from 'protractor';
import { ProviderService } from '../../../Services/Provider.Service';
import { forEach } from '@angular/router/src/utils/collection';
import { ErrorStateMatcher } from '@angular/material/core';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { RegDialogComponent } from '../../../components/Dialog/RegDialog/RegDialog.Component';
import { Router, ActivatedRoute } from '@angular/router';
import { CropperSettings, Bounds } from 'ng2-img-cropper';
import { ValidateFormComponent } from '../../../components/Dialog/validate-form/validate-form.component';
import { ToastrService } from 'ngx-toastr';
import { ImageCropperModule } from 'ngx-image-cropper';
import { CustomValidationService } from '../../../Services/custom-validation.service';
import { Console } from 'console';
import * as Bowser from 'bowser';
import { smallDialogComponent } from '../../../components/Dialog/small-dialog/small-dialog.component';
import { DOCUMENT } from '@angular/common';
@Component({
  selector: 'app-prosignup',
  templateUrl: './prosignup.component.html',
  styleUrls: ['./prosignup.component.scss'],
  encapsulation: ViewEncapsulation.None,
  // template: `
  //   <div class="container">
  //     <div class="form-group">
  //       <input placeholder="search for location" autocorrect="off" autocapitalize="off" spellcheck="off" type="text" class="form-control" #search [formControl]="searchControl">
  //     </div>
  //  </div>
  // `
})
export class ProsignupComponent implements OnInit {

  public mask = ['(', /[1-9]/, /\d/, /\d/, ')', ' ', /\d/, /\d/, /\d/, '-', /\d/, /\d/, /\d/, /\d/]
  public yearmask = [/[1-9]/, /\d/, /\d/, /\d/,]
  //image crop
  name: string;
  // data1: any;
  cropperSettings1: CropperSettings;
  croppedWidth: number;
  croppedHeight: number;
  //
  hide = true;
  hideP2 = true;
  AddEducation: boolean;
  AddEducation2: boolean;
  AddExperience2: boolean;
  AddExperience3: boolean;
  AddExperience4: boolean;

  [x: string]: any;
  flag: boolean = false;
  @ViewChild("search") searchElementRef: ElementRef;

  @ViewChild("registerProviderDiag") regProvDiag: RegDialogComponent;
  @ViewChild("validateFirstForm") validateProvDiag: ValidateFormComponent;
  @ViewChild("validateSecondForm") validateProvSecondFormDiag: ValidateFormComponent;
  @ViewChild("validateThirdForm") validateProvThirdFormDiag: ValidateFormComponent;
  @ViewChild('InformationPopUp') dialogInformation: smallDialogComponent;

  public latitude: number;
  public longitude: number;
  public searchControl: FormControl;
  public zoom: number;
  // public ProviderInformation=new Pr

  MasterTagResult = [];
  isLinear = true;
  firstFormGroup: FormGroup;
  secondFormGroup: FormGroup;
  thirdFormGroup: FormGroup;
  fourthtFormGroup: FormGroup;
  Age = [];
  Insurance = [];
  Problems = [];
  CProblems = [];
  UProblems = [];
  SProblems = [];
  Speciality = [];
  StateList = [];
  QualificationCategory = [];
  Skills = [];
  TypeOfAgeCatg = [];
  Language = [];
  LicensedAs = [];
  AvailiabilityHours = [];
  AvailiabilityDay = [];
  Urgency = [];
  CashOnly = [];
  Scheduling = [];
  Telehealth = [];
  TypeChangeCheckbox = [];
  AvailiabilityHoursChangeCheckbox = [];
  AvailiabilityDaysChangeCheckbox = [];
  ScheduleChangeCheckbox = [];
  UrgencyChangeCheckbox = [];
  TelehealthChangeCheckbox = [];
  CashChangeCheckbox = [];
  __PushAllTagsInObject: ProviderTag[];
  __AllMasterCode: any = [];
  __AllTypeCode: any = [];
  __PushAllEducation: ProviderEducationDetails[];
  __PushAllExperience: ProviderExperience[];
  __PushAllLocation: ProviderLocation[];
  __PushAllHoursDays: ManageHoursDaysViewModel[];
  PushDaysHours = [];
  public barLabel: string = "Password strength:";
  public myColors = ['#DD2C00', '#FF6D00', '#FFD600', '#AEEA00', '#00C853'];
  ///animalControl = new FormControl('', [Validators.required]);
  //ageControl = new FormControl('', [Validators.required]);
  //state1Control = new FormControl('', [Validators.required]);
  //state2Control = new FormControl('', [Validators.required]);
  //qualificationControl = new FormControl('', [Validators.required]);
  //qualification2Control = new FormControl('', [Validators.required]);
  // qualification3Category = new FormControl('', [Validators.required]);
  //problemControl = new FormControl('', [Validators.required]);
  //skillControl = new FormControl('', [Validators.required]);
  //insuranceControl = new FormControl('', [Validators.required]);
  providerModel: ProviderInformation;
  imageChangedEvent: any = '';
  croppedImage: any = '';
  cropperReady = false;
  TypeOfServiceCurrentProvider = [];
  TypeOfServiceCurrentProviderCode = [];
  TypeOfService = [];
  validateUserNameEmailModel: ValidateUserNameEmailModel = {};
  isvalidate = true;
  confirmpassword: string;
  licenseNumberPlacehloder = 'License Number';
  isLicenseNumberRequired = false;
  options =
    {
      placeholder: "Edit Me",
      // key: 'qD1E1D1G1rA1C7C7C4E1E4H4E1B9D9euiyzqqtigqeuD-8hxA-21cdbB-9H5lC-7G-7==',
      key: 'oE4B3D1C2G2B1rA1C7A6D6E1D4F4E1C10A6euiyzqqtigqeuD-8hxA-21cdbB-9H5lC-7G-7==',
      imageUploadURL: this.appSettingService.getBaseUrl() + 'ManageTags/FroalaImageUpload',
      videoUploadURL: this.appSettingService.getBaseUrl() + 'ManageTags/FroalaVideoUpload',
      fileUploadURL: this.appSettingService.getBaseUrl() + 'MUS/FroalaFileUpload',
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
    //this.currentAdminImage="";
  }
  imageLoaded() {
    this.cropperReady = true;
  }
  imageLoadFailed() {
    console.log('Load failed');
  }
  constructor(private _formBuilder: FormBuilder, private router: Router,
    private consumerService: ConsumerService,
    private appSettingService: AppSettingsService,
    private providerService: ProviderService,
    private mapsAPILoader: MapsAPILoader,
    private ngZone: NgZone,
    private spinnerService: Ng4LoadingSpinnerService,
    private toasterService: ToastrService,
    private validationService: CustomValidationService,
    @Inject(DOCUMENT) private document: Document,) {
    this.consumerService.MasterTagList(this.appSettingService.getBaseUrl() + 'GetMasterTagForProvSignup').subscribe(response => {
      this.Age = response.data.MasterData.filter(x => x.TypeCode == MasterTags.Gender);
      this.Insurance = response.data.MasterData.filter(x => x.TypeCode == MasterTags.Insurance);
      this.UProblems = response.data.MasterData.filter(x => x.TypeCode == MasterTags.UncommonProblems);
      this.CProblems = response.data.MasterData.filter(x => x.TypeCode == MasterTags.CommonProblems);
      this.SProblems = response.data.MasterData.filter(x => x.TypeCode == MasterTags.SocialProblems);
      this.Speciality = response.data.MasterData.filter(x => x.TypeCode == MasterTags.Speciality);
      this.Skills = response.data.MasterData.filter(x => x.TypeCode == MasterTags.Skills);
      this.TypeOfAgeCatg = response.data.MasterData.filter(x => x.TypeCode == MasterTags.Age);
      this.LicensedAs = response.data.MasterData.filter(x => x.TypeCode == MasterTags.LicensedAs).sort((a, b) => a.OrderOnUI - b.OrderOnUI);
      this.Language = response.data.MasterData.filter(x => x.TypeCode == MasterTags.Language);
      this.Urgency = response.data.MasterData.filter(x => x.TypeCode == MasterTags.Urgency);
      this.CashOnly = response.data.MasterData.filter(x => x.TypeCode == MasterTags.CashOnly);
      this.Telehealth = response.data.MasterData.filter(x => x.TypeCode == MasterTags.Telehealth);
      this.TypeOfService = response.data.MasterData.filter(x => x.TypeCode == MasterTags.TypeOfService);

      response.data.MasterData.forEach(element => {
        if (element.TypeCode == MasterTags.Scheduling) {
          if (element.MasterCode == 454 || element.MasterCode == 450 || element.MasterCode == 453) {
            this.flag = true;
          } else {
            this.flag = false;
          }
          this.Scheduling.push({
            MasterCode: element.MasterCode,
            MasterName: element.MasterName,
            TypeCode: element.TypeCode,
            TypeName: element.TypeName,
            flag: this.flag
          });
        }
      });
    });

    this.consumerService.StateList(this.appSettingService.getBaseUrl() + 'GetStateForProvSignUp').subscribe(response => {
      response.data.StateViewModel.forEach(element => {
        this.StateList.push(element);
      });;
    })
    this.providerService.GetQualificationCategory(this.appSettingService.getBaseUrl() + 'GetQualificationForProvSignUp').subscribe(response => {
      response.data.MasterEducationQualificationCategoryModel.forEach(element => {
        this.QualificationCategory.push(element);
      });;
    })
    this.providerService.GetAvailabilityHoursDays(this.appSettingService.getBaseUrl() + 'GetAvaibilityHoursDays').subscribe(response => {
      response.data.AvailabilityDaysViewModel.forEach(element => {
        this.AvailiabilityDay.push(element);
      });;
      response.data.AvailabilityHoursViewModel.forEach(element => {
        this.AvailiabilityHours.push(element);
      });
    })
    this.AddEducation = false;
    this.AddEducation2 = false;
    this.AddExperience2 = false;
    this.AddExperience3 = false;
    this.AddExperience4 = false;
    this.getYear();
    //image cropper
    // this.cropperSettings1 = new CropperSettings();
    // this.cropperSettings1.width = 264;
    // this.cropperSettings1.height = 150;

    // this.cropperSettings1.croppedWidth = 264;
    // this.cropperSettings1.croppedHeight = 150;

    // this.cropperSettings1.canvasWidth = 500;
    // this.cropperSettings1.canvasHeight = 300;

    // this.cropperSettings1.minWidth = 10;
    // this.cropperSettings1.minHeight = 10;

    // this.cropperSettings1.rounded = false;
    // this.cropperSettings1.keepAspect = false;

    // this.cropperSettings1.cropperDrawSettings.strokeColor = 'rgba(255,255,255,1)';
    // this.cropperSettings1.cropperDrawSettings.strokeWidth = 2;

    // this.data1 = {};

    /////
    //this.croppedImage={};
  }
  //image crop
  // cropped(bounds: Bounds) {
  //   this.croppedHeight = bounds.bottom - bounds.top;
  //   this.croppedWidth = bounds.right - bounds.left;
  // }
  // fileChangeListener($event) {
  //   var image: any = new Image();
  //   var file: File = $event.target.files[0];
  //   var myReader: FileReader = new FileReader();
  //   var that = this;
  //   myReader.onloadend = function (loadEvent: any) {
  //     image.src = loadEvent.target.result;
  //     that.cropper.setImage(image);
  //   };
  //   myReader.readAsDataURL(file);
  // }
  //////////
  private matchPassword(AC: AbstractControl) {
    return AC.get('enterPassword').value === AC.get('confirmPassword').value ? null : { mailmismatch: true };
  }
  getYear() {

    this.todaydate = new Date();
    var currentYear = this.todaydate.getFullYear();
    let backYear = 1970;
    this.yearlist = [];
    for (currentYear; currentYear >= backYear; currentYear--) {
      this.yearlist.push({
        value: currentYear.toString()
      })
    }

    //this.loader.Stop();

  }

  // public options: Object = {
  //   placeholder: "Edit Me",
  //   events : {
  //     'froalaEditor.focus' : function(e, editor) {
  //       console.log(editor.selection.get());
  //     }
  //   }
  // }

  getBrowserName() {
    debugger
    const browser = Bowser.getParser(window.navigator.userAgent);
    const browserName = browser.getBrowser().name;
    var isBrave = !!(<any>window).navigator.brave;
    //const agent = window.navigator.userAgent.toLowerCase()
    switch (true) {
      case browserName == 'Microsoft Edge':
        return true;
      case browserName == 'Chrome' && !isBrave:
        return true;
      case browserName == 'Firefox':
        return true;
      default:
        return false;
    }
  }

  getBrowserName1() {
    const agent = window.navigator.userAgent.toLowerCase();
    var isBrave = !!(<any>window).navigator.brave;

    switch (true) {
      case agent.indexOf('edge') > -1:
        return 'edge';
      case agent.indexOf('opr') > -1 && !!(<any>window).opr:
        return 'opera';
      case agent.indexOf('chrome') > -1 && !!(<any>window).chrome && !isBrave:
        return 'chrome';
      case agent.indexOf('trident') > -1:
        return 'ie';
      case agent.indexOf('firefox') > -1:
        return 'firefox';
      case agent.indexOf('safari') > -1:
        return 'safari';
      default:
        return 'other';
    }
  }

  Ok() {
    this.dialogInformation.onNoClick();
    this.router.navigate(['/home']);
  }

  scrollToTop(): void {
    // scroll to the top of the body
    return this.document.body.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
      inline: 'start'
    });
  }

  ngOnInit() {

    if (!this.getBrowserName()) {
      this.dialogInformation.openDialog('230PX', '420PX', true);
    }

    this.firstFormGroup = this._formBuilder.group({
      // firstName: this._formBuilder.control('', [
      //   Validators.required,
      //   Validators.email,
      // ]),
      firstName: ['', Validators.required],
      middleName: [''],
      lastName: ['', Validators.required],
      Postnominalletters: [''],
      licencedAs: this._formBuilder.control('', Validators.required),
      licencedNumber: ['', Validators.required],
      supervisor: [''],
      npi: [''],
      ein: [''],
      taxId: [''],// Validators.required],
      email: ['', [Validators.required, Validators.email]],
      // confirmemail:['', [Validators.required, Validators.email]],
      //confirmemail: ['', Validators.compose([this.validationService.ConfirmEmail,Validators.required, Validators.email])],
      websiteLink: [''],// Validators.required],
      language: this._formBuilder.control('', Validators.required),
      about: [''],
      BriefDescription: [''],
      // gender: this._formBuilder.control('', Validators.required),
      gender: this._formBuilder.control(''),
      location: [''],
      address1: ['', Validators.required],
      state1: this._formBuilder.control('', Validators.required),
      city1: ['', Validators.required],
      zip1: ['', Validators.required],
      phoneNumber1: ['', Validators.required],
      fax1: [''],
      address2: [''],
      state2: this._formBuilder.control(''),
      city2: [''],
      phoneNumber2: [''],
      zip2: [''],
      imageProvider: [''],
      fax2: [''],
      password: ['', Validators.compose([Validators.required, Validators.minLength(6), Validators.maxLength(20)])],
      confirmpassword: ['', Validators.compose([this.validationService.ConfirmPassword, Validators.required, Validators.minLength(6), Validators.maxLength(20)])],
      education: [''],
      university: [''],
      qualificationCategory: this._formBuilder.control(''),
      startYearEdu: this._formBuilder.control(''),
      endYearEdu: this._formBuilder.control(''),
      pastRole: [''],
      pastMedOrg: [''],
      startYearExp: this._formBuilder.control(''),
      endYearExp: this._formBuilder.control(''),
      description: [''],
      image: [''],
      //extra education
      education2: [''],
      qualification2Category2: this._formBuilder.control(''),
      university2: [''],
      startYearEdu2: this._formBuilder.control(''),
      endYearEdu2: this._formBuilder.control(''),
      education3: [''],
      qualification3Category3: this._formBuilder.control(''),
      university3: [''],
      startYearEdu3: this._formBuilder.control(''),
      endYearEdu3: this._formBuilder.control(''),

      //extra exp
      pastRole2: [''],
      pastMedOrg2: [''],
      startYearExp2: this._formBuilder.control(''),
      endYearExp2: this._formBuilder.control(''),
      description2: [''],
      pastRole3: [''],
      pastMedOrg3: [''],
      startYearExp3: this._formBuilder.control(''),
      endYearExp3: this._formBuilder.control(''),
      description3: [''],
      pastRole4: [''],
      pastMedOrg4: [''],
      startYearExp4: this._formBuilder.control(''),
      endYearExp4: this._formBuilder.control(''),
      description4: [''],
      Username: ['', Validators.required],
      PublicEmail: ['', [Validators.required, Validators.email]],
      ListservEmail: ['', [Validators.required, Validators.email]]
    }
    );
    this.secondFormGroup = this._formBuilder.group({
      // problems: this._formBuilder.control('', Validators.required),
      Commonproblems: this._formBuilder.control(''),
      Uncommonproblems: this._formBuilder.control(''),
      Socialproblems: this._formBuilder.control(''),
      skill: this._formBuilder.control(''),
      TypeOfServiceData: this._formBuilder.control('')
      //  typeAge: ['']//, Validators.required],
    });
    this.thirdFormGroup = this._formBuilder.group({
      insurance: this._formBuilder.control(''),
    });



    //create search FormControl
    this.searchControl = new FormControl();

    //set current position
    //this.setCurrentPosition();

    //load Places Autocomplete
    this.mapsAPILoader.load().then(() => {
      // let autocomplete = new google.maps.places.Autocomplete(this.searchElementRef.nativeElement, {
      //   types: ["address"]
      // });
      let autocomplete = new google.maps.places.Autocomplete(this.searchElementRef.nativeElement);
      autocomplete.addListener("place_changed", () => {
        this.ngZone.run(() => {
          //get the place result
          let place: google.maps.places.PlaceResult = autocomplete.getPlace();

          //verify result
          if (place.geometry === undefined || place.geometry === null) {
            return;
          }

          //set latitude, longitude and zoom
          this.latitude = place.geometry.location.lat();
          this.longitude = place.geometry.location.lng();
          this.location = place.formatted_address;
          this.zoom = 12;
        });
      });
    });
  }

  addRemoveValidation(masterName) {
    debugger
    let result: boolean = masterName.value.MasterName.includes("Associate");
    if (result) {
      this.isLicenseNumberRequired = false;
      this.licenseNumberPlacehloder = 'Associate License Number';
      this.firstFormGroup.controls["licencedNumber"].setErrors(null);
      this.firstFormGroup.controls["licencedNumber"].clearValidators();
      this.firstFormGroup.controls["licencedNumber"].updateValueAndValidity();
    } else {
      this.isLicenseNumberRequired = true;
      this.licenseNumberPlacehloder = 'License Number';
      this.firstFormGroup.controls["licencedNumber"].setValidators(Validators.required);
      this.firstFormGroup.controls["licencedNumber"].updateValueAndValidity();
    }
  }

  OnToggleType(event) {
    if (event.checked == true) {
      this.TypeChangeCheckbox.push(event.source.value);
    }
    else {
      if (this.TypeChangeCheckbox.includes(event.source.value)) {
        let index = this.TypeChangeCheckbox.indexOf(event.source.value);
        this.TypeChangeCheckbox.splice(index, 1);
      }
    }
  }
  OnToggleAvailableHrs(event, day, hour) {
    if (event.checked == true) {
      var record = this.AvailiabilityDaysChangeCheckbox.filter(x => x.Id == day.Id)
      if (record.length == 0) {
        this.AvailiabilityDaysChangeCheckbox.push(day);
      }
      this.AvailiabilityHoursChangeCheckbox.push(
        {
          CreatedById: hour.CreatedById,
          CreatedDate: hour.CreatedDate,
          Hours: hour.Hours,
          Id: hour.Id,
          IsDeleted: hour.IsDeleted,
          DayId: day.Id
        }
      );

      // this.AvailiabilityHoursChangeCheckbox.push(hour);
    }
    else {
      if (this.AvailiabilityHoursChangeCheckbox.includes(day) || this.AvailiabilityHoursChangeCheckbox.includes(hour)) {
        let indexday = this.AvailiabilityHoursChangeCheckbox.indexOf(day);
        let indexhour = this.AvailiabilityHoursChangeCheckbox.indexOf(hour);

        this.AvailiabilityDaysChangeCheckbox.splice(indexday, 1);
        this.AvailiabilityHoursChangeCheckbox.splice(indexhour, 1);
      }
    }
  }
  OnToggleSchedule(event) {
    if (event.checked == true) {
      this.ScheduleChangeCheckbox.push(event.source.value);
    }
    else {
      if (this.ScheduleChangeCheckbox.includes(event.source.value)) {
        let index = this.ScheduleChangeCheckbox.indexOf(event.source.value);
        this.ScheduleChangeCheckbox.splice(index, 1);
      }
    }
  }
  OnToggleUrgency(event) {
    if (event.checked == true) {
      this.UrgencyChangeCheckbox.push(event.source.value);
    }
    else {
      if (this.UrgencyChangeCheckbox.includes(event.source.value)) {
        let index = this.UrgencyChangeCheckbox.indexOf(event.source.value);
        this.UrgencyChangeCheckbox.splice(index, 1);
      }
    }
  }
  OnToggleTelehealth(event) {
    if (event.checked == true) {
      this.TelehealthChangeCheckbox.push(event.source.value);
    }
    else {
      if (this.TelehealthChangeCheckbox.includes(event.source.value)) {
        let index = this.TelehealthChangeCheckbox.indexOf(event.source.value);
        this.TelehealthChangeCheckbox.splice(index, 1);
      }
    }
  }
  OnToggleCash(event) {
    if (event.checked == true) {
      this.CashChangeCheckbox.push(event.source.value);
    }
    else {
      if (this.CashChangeCheckbox.includes(event.source.value)) {
        let index = this.CashChangeCheckbox.indexOf(event.source.value);
        this.CashChangeCheckbox.splice(index, 1);
      }
    }
  }

  initialize() {
    this.providerModel = {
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
      PublicEmail: null,
      ListservEmail: null
    };
  }

  SaveProviderInfo() {
    debugger

    if (this.thirdFormGroup.status == 'INVALID') {
      this.validateProvThirdFormDiag.openDialog();
    }
    if (this.firstFormGroup.status == 'VALID' && this.secondFormGroup.status == 'VALID' && this.thirdFormGroup.status == 'VALID') {
      // this.firstFormGroup.value.gender.forEach(element => {
      //   this.TypeCode=element.TyoeCode;
      // });
      this.initialize();

      this.providerModel.ProviderTag = [];
      this.providerModel.ProviderEducationDetails = [];
      this.providerModel.ProviderExperience = [];
      this.providerModel.ProviderLocation = [];
      this.providerModel.ManageHoursDaysViewModel = [];

      this.__PushAllTagsInObject = [];
      this.__PushAllEducation = [];
      this.__PushAllExperience = [];
      this.__PushAllLocation = [];
      this.__PushAllHoursDays = [];

      //push location
      this.__PushAllLocation.push({
        Latitude: this.latitude,
        Longitude: this.longitude,
        Address1: this.firstFormGroup.value.address1,
        State1Id: this.firstFormGroup.value.state1.Id,
        City1: this.firstFormGroup.value.city1,
        Zip1: this.firstFormGroup.value.zip1,
        PhoneNumber1: this.firstFormGroup.value.phoneNumber1,
        FaxNumber1: this.firstFormGroup.value.fax1,
        Address2: this.firstFormGroup.value.address2,
        State2Id: this.firstFormGroup.value.state2.Id,
        City2: this.firstFormGroup.value.city2,
        Zip2: this.firstFormGroup.value.zip2,
        PhoneNumber2: this.firstFormGroup.value.phoneNumber2,
        FaxNumber2: this.firstFormGroup.value.fax2,
        Location: this.location,
      });
      this.__PushAllExperience.push({
        Description: this.firstFormGroup.value.description,
        PastRole: this.firstFormGroup.value.pastRole,
        //PastMedicalOrganisation: this.firstFormGroup.value.pastMedOrg,
        // StartYear: this.firstFormGroup.value.startYearExp,
        // EndYear: this.firstFormGroup.value.endYearExp,
        PastMedicalOrganisation: '0',
        StartYear: '0',
        EndYear: '0',
      });
      //extra exp
      if (this.firstFormGroup.value.description2 != "" || this.firstFormGroup.value.pastRole2 != "" || this.firstFormGroup.value.pastMedOrg2 != "" || this.firstFormGroup.value.startYearExp2 != "" || this.firstFormGroup.value.endYearExp2 != "") {
        this.__PushAllExperience.push({
          Description: this.firstFormGroup.value.description2,
          PastRole: this.firstFormGroup.value.pastRole2,
          // PastMedicalOrganisation: this.firstFormGroup.value.pastMedOrg2,
          // StartYear: this.firstFormGroup.value.startYearExp2,
          // EndYear: this.firstFormGroup.value.endYearExp2,
          PastMedicalOrganisation: '0',
          StartYear: '0',
          EndYear: '0',
        });
      }
      if (this.firstFormGroup.value.description3 != "" || this.firstFormGroup.value.pastRole3 != "" || this.firstFormGroup.value.pastMedOrg3 != "" || this.firstFormGroup.value.startYearExp3 != "" || this.firstFormGroup.value.endYearExp3 != "") {
        this.__PushAllExperience.push({
          Description: this.firstFormGroup.value.description3,
          PastRole: this.firstFormGroup.value.pastRole3,
          // PastMedicalOrganisation: this.firstFormGroup.value.pastMedOrg3,
          // StartYear: this.firstFormGroup.value.startYearExp3,
          // EndYear: this.firstFormGroup.value.endYearExp3,
          PastMedicalOrganisation: '0',
          StartYear: '0',
          EndYear: '0',
        });
      }
      if (this.firstFormGroup.value.description4 != "" || this.firstFormGroup.value.pastRole4 != "" || this.firstFormGroup.value.pastMedOrg4 != "" || this.firstFormGroup.value.startYearExp4 != "" || this.firstFormGroup.value.endYearExp4 != "") {
        this.__PushAllExperience.push({
          Description: this.firstFormGroup.value.description4,
          PastRole: this.firstFormGroup.value.pastRole4,
          // PastMedicalOrganisation: this.firstFormGroup.value.pastMedOrg4,
          // StartYear: this.firstFormGroup.value.startYearExp4,
          // EndYear: this.firstFormGroup.value.endYearExp4,
          PastMedicalOrganisation: '0',
          StartYear: '0',
          EndYear: '0',
        });
      }
      //push education
      this.__PushAllEducation.push({
        QualificationCategoryId: this.firstFormGroup.value.qualificationCategory.Id,
        DegreeName: this.firstFormGroup.value.education,
        // EndYear: this.firstFormGroup.value.endYearEdu,
        // StartYear: this.firstFormGroup.value.startYearEdu,
        StartYear: '0',
        EndYear: '0',
        InstituteName: this.firstFormGroup.value.university
      });
      if (this.firstFormGroup.value.qualification2Category2.Id != "" || this.firstFormGroup.value.education2 != "" || this.firstFormGroup.value.endYearEdu2 != "" || this.firstFormGroup.value.startYearEdu2 != "" || this.firstFormGroup.value.university2 != "") {
        this.__PushAllEducation.push({
          QualificationCategoryId: this.firstFormGroup.value.qualification2Category2.Id,
          DegreeName: this.firstFormGroup.value.education2,
          // EndYear: this.firstFormGroup.value.endYearEdu2,
          // StartYear: this.firstFormGroup.value.startYearEdu2,
          StartYear: '0',
          EndYear: '0',
          InstituteName: this.firstFormGroup.value.university2
        });
      }
      if (this.firstFormGroup.value.qualification3Category3.Id != "" || this.firstFormGroup.value.education3 != "" || this.firstFormGroup.value.endYearEdu3 != "" || this.firstFormGroup.value.startYearEdu3 != "" || this.firstFormGroup.value.university3 != "") {
        this.__PushAllEducation.push({
          QualificationCategoryId: this.firstFormGroup.value.qualification3Category3.Id,
          DegreeName: this.firstFormGroup.value.education3,
          // EndYear: this.firstFormGroup.value.endYearEdu3,
          // StartYear: this.firstFormGroup.value.startYearEdu3,
          StartYear: '0',
          EndYear: '0',
          InstituteName: this.firstFormGroup.value.university3
        });
      }
      //pushingstate
      this.__PushAllTagsInObject.push({
        TypeCode: this.firstFormGroup.value.gender.TypeCode,
        MasterCode: this.firstFormGroup.value.gender.MasterCode
      })

      this.__PushAllHoursDays = [];
      //push days/hours
      // this.AvailiabilityDaysChangeCheckbox.forEach(element => {
      //   // this.PushDaysHours.push({
      //   //   AvailabledDaysId: element.Id
      //   // })
      //   this.AvailiabilityHoursChangeCheckbox.forEach(item => {

      //     this.__PushAllHoursDays.push({
      //       AvailableHoursId: item.Id,
      //       AvailabledDaysId: element.Id
      //     })
      //   });
      // });

      for (var i = 0; i < this.AvailiabilityDaysChangeCheckbox.length; i++) {
        for (var j = 0; j < this.AvailiabilityHoursChangeCheckbox.length; j++) {
          if (this.AvailiabilityHoursChangeCheckbox[j].DayId == this.AvailiabilityDaysChangeCheckbox[i].Id)
            this.__PushAllHoursDays.push({
              AvailabilityHoursId: this.AvailiabilityHoursChangeCheckbox[j].Id,
              AvailabilityDaysId: this.AvailiabilityDaysChangeCheckbox[i].Id
            });
        }
      }

      // this.PushDaysHours.forEach(element => {
      //   this.__PushAllHoursDays.push({
      //     AvailabledDaysId: element.AvailabledDaysId,
      //     AvailableHoursId: element.AvailableHoursId
      //   })
      // })

      // this.secondFormGroup.value.problems.forEach(element => {
      //   this.__PushAllTagsInObject.push({
      //     TypeCode: element.TypeCode,
      //     MasterCode: element.MasterCode
      //   })
      // })
      if (this.secondFormGroup.value.Commonproblems != "") {
        this.secondFormGroup.value.Commonproblems.forEach(element => {
          this.__PushAllTagsInObject.push({
            TypeCode: element.TypeCode,
            MasterCode: element.MasterCode
          })
        })
      }
      if (this.secondFormGroup.value.Uncommonproblems != "") {
        this.secondFormGroup.value.Uncommonproblems.forEach(element => {
          this.__PushAllTagsInObject.push({
            TypeCode: element.TypeCode,
            MasterCode: element.MasterCode
          })
        })
      }
      if (this.secondFormGroup.value.Socialproblems != "") {
        this.secondFormGroup.value.Socialproblems.forEach(element => {
          this.__PushAllTagsInObject.push({
            TypeCode: element.TypeCode,
            MasterCode: element.MasterCode
          })
        })
      }
      if (this.secondFormGroup.value.skill != "") {
        this.secondFormGroup.value.skill.forEach(element => {
          this.__PushAllTagsInObject.push({
            TypeCode: element.TypeCode,
            MasterCode: element.MasterCode
          })
        })
      }
      if (this.secondFormGroup.value.TypeOfServiceData != "") {
        this.secondFormGroup.value.TypeOfServiceData.forEach(element => {
          this.__PushAllTagsInObject.push({
            TypeCode: element.TypeCode,
            MasterCode: element.MasterCode
          })
        })
      }
      if (this.thirdFormGroup.value.insurance != "") {
        this.thirdFormGroup.value.insurance.forEach(element => {
          this.__PushAllTagsInObject.push({
            TypeCode: element.TypeCode,
            MasterCode: element.MasterCode
          })
        })
      }
      this.TypeChangeCheckbox.forEach(element => {
        this.__PushAllTagsInObject3.push({
          // TypeCode=element.TypeCode,
          TypeCode: element.TypeCode,
          MasterCode: element.MasterCode
        })
      })
      this.ScheduleChangeCheckbox.forEach(element => {
        this.__PushAllTagsInObject.push({
          // TypeCode=element.TypeCode,
          TypeCode: element.TypeCode,
          MasterCode: element.MasterCode
        })
      })
      this.UrgencyChangeCheckbox.forEach(element => {
        this.__PushAllTagsInObject.push({
          // TypeCode=element.TypeCode,
          TypeCode: element.TypeCode,
          MasterCode: element.MasterCode
        })
      })
      this.TelehealthChangeCheckbox.forEach(element => {
        this.__PushAllTagsInObject.push({
          TypeCode: element.TypeCode,
          MasterCode: element.MasterCode
        });
      });
      this.CashChangeCheckbox.forEach(element => {
        this.__PushAllTagsInObject.push({
          // TypeCode=element.TypeCode,
          TypeCode: element.TypeCode,
          MasterCode: element.MasterCode
        })
      })
      this.AvailiabilityDaysChangeCheckbox.forEach(element => {
        this.__PushAllTagsInObject.push({
          // TypeCode=element.TypeCode,
          TypeCode: element.TypeCode,
          MasterCode: element.MasterCode
        })
      })

      this.AvailiabilityHoursChangeCheckbox.forEach(element => {
        this.__PushAllTagsInObject.push({
          // TypeCode=element.TypeCode,
          TypeCode: element.TypeCode,
          MasterCode: element.MasterCode
        })
      })
      if (this.__PushAllTagsInObject != undefined) {
        this.__PushAllTagsInObject.forEach(element => {
          this.__AllMasterCode.push(element.MasterCode);
          this.__AllTypeCode.push(element.TypeCode);
        })
      }
      this.firstFormGroup.value.language.forEach(element => {
        this.__PushAllTagsInObject.push({
          TypeCode: element.TypeCode,
          MasterCode: element.MasterCode
        })
      })
      this.providerModel.FirstName = this.firstFormGroup.value.firstName;
      this.providerModel.MiddleName = this.firstFormGroup.value.middleName;
      this.providerModel.LastName = this.firstFormGroup.value.lastName;
      this.providerModel.Postnominalletters = this.firstFormGroup.value.Postnominalletters;
      this.providerModel.LicensedAs = this.firstFormGroup.value.licencedAs.MasterName;
      this.providerModel.LicenseNumber = this.firstFormGroup.value.licencedNumber;
      this.providerModel.Supervisor = this.firstFormGroup.value.supervisor;
      this.providerModel.Gender = this.firstFormGroup.value.gender.MasterName;
      // var res = this.firstFormGroup.value.language.MasterName;
      // this.providerModel.Language = res.toString();
      this.providerModel.Email = this.firstFormGroup.value.email;
      this.providerModel.NPI = this.firstFormGroup.value.npi;
      this.providerModel.EIN = this.firstFormGroup.value.ein;
      this.providerModel.TaxId = this.firstFormGroup.value.taxId;
      this.providerModel.WebsiteLink = this.firstFormGroup.value.websiteLink;
      this.providerModel.About = this.firstFormGroup.value.about;
      this.providerModel.PhotoPath = this.croppedImage;
      this.providerModel.VideoPath = this.firstFormGroup.value.videoPath;
      this.providerModel.Password = this.firstFormGroup.value.password;
      this.providerModel.BriefDescription = this.firstFormGroup.value.BriefDescription;
      this.providerModel.Username = this.firstFormGroup.value.Username;
      this.providerModel.PublicEmail = this.firstFormGroup.value.PublicEmail;
      this.providerModel.ListservEmail = this.firstFormGroup.value.ListservEmail;
      // this.providerModel.ProviderLocation.Latitude = this.latitude;
      // this.providerModel.ProviderLocation.Longitude = this.longitude;

      // this.providerModel.ProviderLocation.Address1 = this.firstFormGroup.value.address1;
      // this.providerModel.ProviderLocation.State1 = this.firstFormGroup.value.state1;
      // this.providerModel.ProviderLocation.City1 = this.firstFormGroup.value.city1;
      // this.providerModel.ProviderLocation.Zip1 = this.firstFormGroup.value.zip1;
      // this.providerModel.ProviderLocation.FaxNumber1 = this.firstFormGroup.value.fax1;
      // this.providerModel.ProviderLocation.PhoneNumber1 = this.firstFormGroup.value.phoneNumber1;

      // this.providerModel.ProviderLocation.Address2 = this.firstFormGroup.value.address2;
      // this.providerModel.ProviderLocation.State2 = this.firstFormGroup.value.state2;
      // this.providerModel.ProviderLocation.City2 = this.firstFormGroup.value.city2;
      // this.providerModel.ProviderLocation.ZIP2 = this.firstFormGroup.value.zip2;
      // this.providerModel.ProviderLocation.Fax2 = this.firstFormGroup.value.fax2;
      // this.providerModel.ProviderLocation.PhoneNumber2 = this.firstFormGroup.value.phoneNumber2;

      this.providerModel.ProviderTag = this.__PushAllTagsInObject;
      this.providerModel.ProviderEducationDetails = this.__PushAllEducation;
      this.providerModel.ProviderExperience = this.__PushAllExperience;
      this.providerModel.ProviderLocation = this.__PushAllLocation;
      this.providerModel.ManageHoursDaysViewModel = this.__PushAllHoursDays;

      // this.providerModel.ProviderLocation.Address2 = this.firstFormGroup.value.address2;
      // this.providerModel.ProviderLocation.State2 = this.firstFormGroup.value.state2;
      // this.providerModel.ProviderLocation.City2 = this.firstFormGroup.value.city2;
      // this.providerModel.ProviderLocation.ZIP2 = this.firstFormGroup.value.zip2;
      // this.providerModel.ProviderLocation.Fax2 = this.firstFormGroup.value.fax2;
      // this.providerModel.ProviderLocation.PhoneNumber2 = this.firstFormGroup.value.phoneNumber2;

      // this.providerModel.ProviderEducationDetails.DegreeName = this.firstFormGroup.value.degreeName;
      // this.providerModel.ProviderEducationDetails.EndYear = this.firstFormGroup.value.endYearEdu;
      // this.providerModel.ProviderEducationDetails.StartYear = this.firstFormGroup.value.startYearEdu;
      // this.providerModel.ProviderEducationDetails.InstituteName = this.firstFormGroup.value.university;
      // this.providerModel.ProviderEducationDetails.QualificationCategoryId = this.firstFormGroup.value.QualificationCategoryId;
      // this.providerModel.ProviderEducationDetails.StartYear = this.firstFormGroup.value.middleName;
      // this.providerModel.MasterEducationQualificationCategory.QualificationCategoryName = this.firstFormGroup.value.middleName;
      // this.providerModel.ProviderLocation = this.firstFormGroup.value.middleName;
      // this.providerModel.ProviderExperience.Description = this.firstFormGroup.value.description;
      // this.providerModel.ProviderExperience.PastRole = this.firstFormGroup.value.middleName;
      // this.providerModel.ProviderExperience.PastMedicalOrganisation = this.firstFormGroup.value.middleName;
      // this.providerModel.ProviderExperience.StartYear = this.firstFormGroup.value.middleName;
      // this.providerModel.ProviderExperience.EndYear = this.firstFormGroup.value.middleName;

      this.spinnerService.show();
      this.providerService.PostProviderInfo(this.appSettingService.getBaseUrl() + 'Account/RegisterProvider', this.providerModel).subscribe(response => {
        if (response.StatusCode == 200) //Success
        {
          debugger;
          this.spinnerService.hide();
          localStorage.setItem("providerUserId", response.data.ProviderUserId)
          this.providerService.componentMethodCallSingupPayment.next({ signupFlag: true, password: this.providerModel.Password, providerUserId: response.data.ProviderUserId, phoneNo: this.firstFormGroup.value.phoneNumber1 });
          this.scrollToTop();
          //this.regProvDiag.openDialog();
        }
        else if (response.StatusCode == 201) {
          this.spinnerService.hide();
          this.toasterService.error("Email already exist");
        }
        else {
          this.spinnerService.hide();
          this.toasterService.error("Something went wrong!!!");
        }

      })
      //this.providerService.componentMethodCallSingupPayment.next({ signupFlag: true, providerUserId: '702fe0de-53af-4f5c-b4b4-a90101146e57' });
    }
    //this.providerService.componentMethodCallSingupPayment.next({ signupFlag: true, providerUserId: '702fe0de-53af-4f5c-b4b4-a90101146e57' });
  }
  appendNewEducation() {
    if (this.AddEducation == false) {
      this.AddEducation = true;
    }
    // if (this.AddEducation2 == false && this.AddEducation == true) 
    else {
      this.AddEducation2 = true;
    }
    // var node = document.getElementById("educationDiv");
    // document.getElementById("appendedEducation").appendChild(node);
    // // var x = document.getElementById("div");
    // // var t = document.createElement("This is a paragraph.");
    // // x.appendChild(t);
    // // document.body.appendChild(x);
    // ("p").append.getElementById("appendedEducation");
    // if (this.AddEducation == true) {
    //   this.AddEducation = false;
    // }
    // else {
    //   this.AddEducation = true;
    // }
  }
  removeEducation2() {

    this.AddEducation2 = false;
  }
  removeEducation() {

    this.AddEducation = false;
  }
  appendNewExperience() {
    if (this.AddExperience2 == false) {
      this.AddExperience2 = true;
      //break;
    }
    else {
      if (this.AddExperience3 == false) {
        this.AddExperience3 = true;
      }
      else {
        this.AddExperience4 = true;
      }
    }
  }
  removeExperience2() {

    this.AddExperience2 = false;
  }
  removeExperience3() {

    this.AddExperience3 = false;
  }
  removeExperience4() {

    this.AddExperience4 = false;
  }
  // startLoadingSpinner() {
  //   this.spinnerService.show();

  //   setTimeout(function () {
  //     this.spinnerService.hide();
  //   }.bind(this), 4000);
  // }
  redirectProvider() {
    this.spinnerService.show();
    this.regProvDiag.closeDialog();
    this.router.navigate(['/providerhome']);
    this.spinnerService.hide();
  }
  errorYear: boolean = false;
  CheckEndYear(startYearEdu, endYearEdu) {
    if (endYearEdu != "") {
      if (startYearEdu > endYearEdu) {
        this.errorYear = true;
      }
      else {
        this.errorYear = false;
      }
    }
    // if(event.key==)
  }
  errorYear2: boolean = false;
  CheckEndYear2(startYearEdu, endYearEdu) {
    if (endYearEdu != "") {
      if (startYearEdu > endYearEdu) {
        this.errorYear2 = true;
      }
      else {
        this.errorYear2 = false;
      }
    }
  }
  errorYear3: boolean = false;
  CheckEndYear3(startYearEdu, endYearEdu) {
    if (endYearEdu != "") {
      if (startYearEdu > endYearEdu) {
        this.errorYear3 = true;
      }
      else {
        this.errorYear3 = false;
      }
    }
  }
  errorExpYear: boolean = false;
  CheckExpEndYear(startYearEdu, endYearEdu) {
    if (endYearEdu != "") {
      if (startYearEdu > endYearEdu) {
        this.errorExpYear = true;
      }
      else {
        this.errorExpYear = false;
      }
    }
  }
  errorExpYear2: boolean = false;
  CheckExpEndYear2(startYearEdu, endYearEdu) {
    if (endYearEdu != "") {
      if (startYearEdu > endYearEdu) {
        this.errorExpYear2 = true;
      }
      else {
        this.errorExpYear2 = false;
      }
    }
  }
  errorExpYear3: boolean = false;
  CheckExpEndYear3(startYearEdu, endYearEdu) {

    if (endYearEdu != "") {
      if (startYearEdu > endYearEdu) {
        this.errorExpYear3 = true;
      }
      else {
        this.errorExpYear3 = false;
      }
    }
  }
  errorExpYear4: boolean = false;
  CheckExpEndYear4(startYearEdu, endYearEdu) {
    if (endYearEdu != "") {
      if (startYearEdu > endYearEdu) {
        this.errorExpYear4 = true;
      }
      else {
        this.errorExpYear4 = false;
      }
    }
  }
  open() {
    this.regProvDiag.openDialog();
  }

  validateFirst() {
    if (this.firstFormGroup.status == "INVALID" || (this.firstFormGroup.value.password !== this.firstFormGroup.value.confirmpassword)) {
      this.validateProvDiag.openDialog();
      return false;
    }
    else if (this.firstFormGroup.status == "VALID") {
      debugger;
      this.validateUserNameEmailModel.UserName = this.firstFormGroup.value.Username;
      this.validateUserNameEmailModel.Email = this.firstFormGroup.value.email;
      this.providerService.Validateusername(this.appSettingService.getBaseUrl() + 'Account/ValidateUsernameEmail', this.validateUserNameEmailModel).subscribe(response => {
        debugger
        if (response.StatusCode == 200) //Success
        {
          debugger;
          this.isvalidate = true;
          this.spinnerService.hide();
          this.scrollToTop();
          //this.toasterService.success('Updated successfully');
          //this.regProvDiag.openDialog();
        }
        else if (response.StatusCode == 204) {
          debugger;
          this.isvalidate = false;
          this.spinnerService.hide();
          this.toasterService.error("Username already exist");
          return false;
        }
        else if (response.StatusCode == 201) {
          debugger;
          this.isvalidate = false;
          this.spinnerService.hide();
          this.toasterService.error("Email already exist");
          return false;
        }
        else if (response.StatusCode == 205) {
          debugger;
          this.isvalidate = false;
          this.spinnerService.hide();
          this.toasterService.error("Username and Email already exist");
          return false;
        }
        else {
          debugger;
          this.isvalidate = false;
          this.spinnerService.hide();
          this.toasterService.error("Something went wrong!!!");
          return false;
        }
      })
    }
  }

  CloseValidateForm() {
    this.validateProvDiag.closeDialog();
  }

  validateSecond() {
    if (this.secondFormGroup.status == "INVALID") {
      this.validateProvSecondFormDiag.openDialog();
    }
    else {
      this.scrollToTop();
    }
  }

  CloseValidateSecondForm() {
    this.validateProvSecondFormDiag.closeDialog();
  }

  validateThird() {
    if (this.thirdFormGroup.status == "INVALID") {
      this.validateProvThirdFormDiag.openDialog();
    }
  }

  CloseValidateThirdForm() {
    this.validateProvThirdFormDiag.closeDialog();
  }

  validateOnChangeFirst() {
    debugger

    if (this.firstFormGroup.value.Username != "" || this.firstFormGroup.value.email != "") {
      debugger;
      this.validateUserNameEmailModel.UserName = this.firstFormGroup.value.Username;
      this.validateUserNameEmailModel.Email = this.firstFormGroup.value.email;
      this.providerService.Validateusername(this.appSettingService.getBaseUrl() + 'Account/ValidateUsernameEmail', this.validateUserNameEmailModel).subscribe(response => {
        debugger
        if (response.StatusCode == 200) //Success
        {
          debugger;
          this.isvalidate = true;
          this.spinnerService.hide();
          //this.toasterService.success('Updated successfully');
          //this.regProvDiag.openDialog();
        }
        else if (response.StatusCode == 204) {
          debugger;
          this.isvalidate = false;
          this.spinnerService.hide();
          this.toasterService.error("Username already exist");
          return false;
        }
        else if (response.StatusCode == 201) {
          debugger;
          this.isvalidate = false;
          this.spinnerService.hide();
          this.toasterService.error("Email already exist");
          return false;
        }
        else if (response.StatusCode == 205) {
          debugger;
          this.isvalidate = false;
          this.spinnerService.hide();
          this.toasterService.error("Username and Email already exist");
          return false;
        }
        else {
          debugger;
          this.isvalidate = false;
          this.spinnerService.hide();
          this.toasterService.error("Something went wrong!!!");
          return false;
        }
      })
    }
  }

  somethingChanged() {
    this.confirmpassword = null;
  }
}

