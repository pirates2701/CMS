import { Component, OnInit, NgZone, ElementRef, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormControl, FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { MatFormFieldModule } from '@angular/material';
import { MatInputModule } from '@angular/material';
import { AuthenticationService } from '../../../../Services/Authentication.Service';
import { AppSettingsService } from '../../../../Services/App-settings.Service';
import { ProviderService } from '../../../../Services/Provider.Service';
import { ProviderInformation,ProviderNewInformation } from '../../../../Models/Provider/ProviderModel';
import { ConsumerService } from '../../../../Services/ConsumerService';
import { MasterTags } from '../../../../Enum/Enums';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-dbbasicinfo',
  templateUrl: './dbbasicinfo.component.html',
  styleUrls: ['./dbbasicinfo.component.scss']
})
export class DbbasicinfoComponent implements OnInit {
  providerUserId = localStorage.getItem("providerUserId");
  providerInformation: any = {};
  basicInfo: FormGroup;
  providerInfo: ProviderNewInformation;
  MasterTagResult = [];
  Age = [];
  Insurance = [];
  Problems = [];
  Speciality = [];
  LicensedAs = [];
  Language = [];
  languageArray = [];
  __PushAllTagsInObject=[];
  languagetest=[];
  GenderTypeCode:any=[];
  LanguageCode:any=[];
  options =
    {
      placeholder: "Edit Me",
      key: 'CA4D5E4D3F1B2tA6B4B3A1C7D1C1E1D4C3oB-22gspwwnsyoD-16oynrwmjhtD6jef==',
      imageUploadURL: this.setting.getBaseUrl() + 'ManageTags/FroalaImageUpload',
      videoUploadURL: this.setting.getBaseUrl() + 'ManageTags/FroalaVideoUpload',
      fileUploadURL: this.setting.getBaseUrl() + 'MUS/FroalaFileUpload',
      toolbarButtons: ['fullscreen',
        'bold',
        'italic',
        'underline',
        'strikeThrough',
        //'subscript',
        //'superscript',
        '|',
        'fontFamily',
        'fontSize',
        'color',
        'inlineClass',
        'inlineStyle',
        'paragraphStyle',
        'lineHeight',
        '|',
        'paragraphFormat',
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
        'insertFile',
        'insertTable',
        '|',
        //'emoticons',
        'fontAwesome',
        'specialCharacters',
        'insertHR',
        'selectAll',
        'clearFormatting',
        '|',
        'print',
        'getPDF',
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
        "'Open Sans Condensed',sans-serif": 'Open Sans Condensed'
      },
      //fontFamilyDefaultSelection: 'Font',
      //fontFamilySelection: true
    }
  constructor(private providerService: ProviderService,private setting: AppSettingsService, private toasterService: ToastrService, private spinnerService: Ng4LoadingSpinnerService, private consumerService: ConsumerService, private appSettingService: AppSettingsService, private authenticationService: AuthenticationService, private formBuilder: FormBuilder) {
    this.initialize();
    this.languageArray=[];
    this.spinnerService.show();
    this.providerService.GetProviderDetails(this.appSettingService.getBaseUrl() + 'GetCurrentLoginProviderDetails?providerUserId=' + this.providerUserId).subscribe(response => {
       debugger;
      this.providerInformation = response.data.CurrentLoginProviderViewModel[0];
      response.data.CurrentLoginProviderViewModel.forEach(element => {
      
          if (element.TypeCode == MasterTags.Language) {
            this.languagetest.push(element);
          }
        });
      //if (this.languagetest !== null && this.languagetest.length > 0) {
        this.languagetest.forEach(element => {

          this.languageArray.push(element.MasterCode);
        });
      //}
        this.createForm();
        this.spinnerService.hide();
    });
  
    this.consumerService.MasterTagList(this.appSettingService.getBaseUrl() + 'GetMasterTagForProvSignup').subscribe(response => {
      response.data.MasterData.forEach(element => {
 
        this.MasterTagResult.push({
          TypeCode: element.TypeCode,
          TypeName: element.TypeName,
          MasterName: element.MasterName,
          MasterCode: element.MasterCode
        })
        if (element.TypeCode == MasterTags.Gender) {

          this.Age.push(element);
        }
        if (element.TypeCode == MasterTags.Insurance) {
          this.Insurance.push(element);
        }
        if (element.TypeCode == MasterTags.LicensedAs) {
          this.LicensedAs.push(element);
        }
        if (element.TypeCode == MasterTags.Language) {
           
          this.Language.push(element);
        }
      });
    });
   
  }


  ageControl = new FormControl(this.providerInformation.Gender);
  initialize() {
    this.basicInfo = this.formBuilder.group({
      firstName: [''],
      middleName: [''],
      lastName: [''],
      Postnominalletters:[''],
      licencedAs: this.formBuilder.control(''),
      licencedNumber: [''],
      npi: [''],
      ein: [''],
      taxId: [''],
      email: [''],
      websiteLink: [''],
      about: [''],
      BriefDescription:[''],
      // gender:[''],
      gender: this.formBuilder.control(''),
      language: this.formBuilder.control('', Validators.required)
    });
    this.providerInfo = {
      ProviderUserId: null,
      FirstName: null,
      MiddleName: null,
      LastName: null,
      Postnominalletters:null,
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
      // StateId?: string;
      ProviderLocation: null,
      ProviderEducationDetails: null,
      // MasterEducationQualificationCategory?: MasterEducationQualificationCategory;
      ProviderTag: null,
      ProviderExperience: null,
      ManageHoursDaysViewModel: null,
      DeleteManageHoursDaysViewModel:null,
      DeleteProviderTag:null,
      CreatedById:null,
      BriefDescription:null
    }
  }
  createForm() {
    this.basicInfo = this.formBuilder.group({
      firstName: [this.providerInformation.FirstName, Validators.required],
      middleName: [this.providerInformation.MiddleName],
      lastName: [this.providerInformation.LastName, Validators.required],
      Postnominalletters:[this.providerInformation.Postnominalletters,''],
      licencedAs: this.formBuilder.control(this.providerInformation.LicensedAs, Validators.required),
      licencedNumber: [this.providerInformation.LicenseNumber, Validators.required],
      npi: [this.providerInformation.NPI, ''],
      ein: [this.providerInformation.EIN,''],
      taxId: [this.providerInformation.TaxId, ''],
      email: [this.providerInformation.Email, Validators.required],
      websiteLink: [this.providerInformation.WebsiteLink],
      about: [this.providerInformation.About],
      BriefDescription:[this.providerInformation.BriefDescription],
      // gender: [''],
      gender: this.formBuilder.control(this.providerInformation.Gender, Validators.required),
      language: this.formBuilder.control(this.languageArray, Validators.required)
      //gender: new formBuilder.value(this.providerInformation.Gender)// [this.providerInformation.Gender]
    });
  }
  ngOnInit() {
  }
  OnToggleType(event) {
     
    if (event.checked == true) {
      this.basicInfo.value.language.push(event.source.value);
    }
    else {
      if (this.basicInfo.value.language.includes(event.source.value)) {
        let index = this.basicInfo.value.language.indexOf(event.source.value);
        this.basicInfo.value.language.splice(index, 1);
      }
    }
  }
  SaveBasicInfo() {
    if (this.basicInfo.status == 'VALID') {
      //let id = localStorage.getItem("providerUserId");
      this.providerInfo.ProviderUserId = this.providerUserId;
      this.providerInfo.FirstName = this.basicInfo.value.firstName;
      this.providerInfo.LastName = this.basicInfo.value.lastName;
      this.providerInfo.Postnominalletters=this.basicInfo.value.Postnominalletters;
      this.providerInfo.MiddleName = this.basicInfo.value.middleName;
      this.providerInfo.NPI = this.basicInfo.value.npi;
      this.providerInfo.About = this.basicInfo.value.about;
      this.providerInfo.EIN = this.basicInfo.value.ein;
      this.providerInfo.Email = this.basicInfo.value.email;
      this.providerInfo.Gender = this.basicInfo.value.gender;
      this.providerInfo.BriefDescription=this.basicInfo.value.BriefDescription;
      if (this.basicInfo.value.licencedAs.MasterName != null) {
        this.providerInfo.LicensedAs = this.basicInfo.value.licencedAs.MasterName;
      }
      else {
        this.providerInfo.LicensedAs = this.basicInfo.value.licencedAs;
      }
      this.providerInfo.LicenseNumber = this.basicInfo.value.licencedNumber;
      this.providerInfo.TaxId = this.basicInfo.value.taxId;
      this.providerInfo.WebsiteLink = this.basicInfo.value.websiteLink;
      this.providerInfo.CreatedById=localStorage.getItem("LoginUserId");
      // if (this.basicInfo.value.language.MasterName != null) {
      //    
      //   this.providerInfo.Language = this.basicInfo.value.language.MasterName;
      // }
      // else {
      //   var res = this.basicInfo.value.language;
      //    
      //   this.providerInfo.Language = res.toString();
      // }
      this.__PushAllTagsInObject = [];
      this.LanguageCode=[];
      this.GenderTypeCode=[];
      this.MasterTagResult.forEach(element=>{
        if(element.TypeName=="Language"){
          this.LanguageCode.push(element)
        }
      })
      if(this.LanguageCode.length > 0){
        this.LanguageCode.forEach(element=>{
             this.basicInfo.value.language.forEach(element1 => {
              if(element.MasterCode===element1){
                 this.__PushAllTagsInObject.push({
                  TypeCode: element.TypeCode,
               MasterCode: element.MasterCode
            });
          }
        });
      });
    }
      // this.basicInfo.value.language.forEach(element => {
      //   this.__PushAllTagsInObject.push({
      //       TypeCode: element.TypeCode,
      //     MasterCode: element.MasterCode
      //   });
      // });

      this.MasterTagResult.forEach(element=>{
        if(element.TypeName=="Gender"){
          this.GenderTypeCode.push(element)
        }
      })
      if(this.GenderTypeCode.length > 0){
        this.GenderTypeCode.forEach(element=>{
          if(element.MasterName===this.basicInfo.value.gender){
            this.__PushAllTagsInObject.push({
              TypeCode: element.TypeCode,
              MasterCode: element.MasterCode
            })
          }
        })
      }

    this.providerInfo.ProviderTag=this.__PushAllTagsInObject
      this.spinnerService.show();
      this.providerService.PostCurrentLoginProvider(this.appSettingService.getBaseUrl() + 'SaveCurrentLoginProviderBasicInfo', this.providerInfo).subscribe(response => {
        if (response.Message = "Success") {
          this.spinnerService.hide();
          this.toasterService.success('Updated successfully');
        }
        else {
          this.spinnerService.hide();
          this.toasterService.error('Something went wrong');
        }
      });
    }
  }
}
