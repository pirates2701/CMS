import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { AuthenticationService } from '../../../../Services/Authentication.Service';
import { AppSettingsService } from '../../../../Services/App-settings.Service';
import { ConsumerService } from '../../../../Services/ConsumerService';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { ToastrService } from 'ngx-toastr';
import { ProviderService } from '../../../../Services/Provider.Service';
import { ProviderEducationDetails, ProviderExperience, ProviderInformation, YearList } from '../../../../Models/Provider/ProviderModel';
import { element } from 'protractor';

@Component({
  selector: 'app-db-education',
  templateUrl: './db-education.component.html',
  styleUrls: ['./db-education.component.scss']
})
export class DbEducationComponent implements OnInit {
  educationAndLocation: FormGroup;
  providerUserId = localStorage.getItem("providerUserId");
  providerInformation: any = {};
  ProviderEducationDetails = [];
  DegreeName = [];
  InstituteName = [];
  StartYearEdu = [];
  EndYearEdu = [];
  SortOrder=[];
  QualificationCategory = [];
  PastRole = [];
  PastMedicalOrg: any=[];
  StartYearExp = [];
  EndYearExp = [];
  Description = [];
  Experience1: any = {};
  Experience2: any = {};
  Experience3: any = {};
  Experience4: any = {};
  Education1: any = {}; Education2: any = {}; Education3: any = {};Education4: any = {};
  __PushAllEducation: ProviderEducationDetails[];
  __PushAllExperience: ProviderExperience[];
  providerModel: ProviderInformation;
  yearlist: YearList[];
  todaydate: any = {};
  qualification2 = true;
  qualification3 = true;
  qualification4 = true;
  job2 = true;
  job3 = true;
  job4 = true;
  errorYear: boolean = false;
  Experience1Id: any;
  Experience2Id: any;
  Experience3Id: any;
  Experience4Id: any;
  Education1Id: any;
  Education2Id: any;
  Education3Id: any;
  Education4Id: any;
  sortOrder1: number;
  sortOrder2: number;
  sortOrder3: number;
  sortOrder4: number;
  constructor(private providerService: ProviderService, private toasterService: ToastrService, private spinnerService: Ng4LoadingSpinnerService, private consumerService: ConsumerService, private appSettingService: AppSettingsService, private authenticationService: AuthenticationService, private formBuilder: FormBuilder) {
    this.initialize();
    this.getYear();
    this.spinnerService.show();
    this.Getdata();
    this.providerService.GetQualificationCategory(this.appSettingService.getBaseUrl() + 'GetQualificationForProvSignUp').subscribe(response => {
      response.data.MasterEducationQualificationCategoryModel.forEach(element => {
        this.QualificationCategory.push(element);
      });;
    })
    //this.spinnerService.hide();
  }

  ngOnInit() {
  }
  Getdata() {
debugger;
    this.providerService.GetProviderDetails(this.appSettingService.getBaseUrl() + 'GetCurrentLoginProviderEducationExperience?providerUserId=' + this.providerUserId).subscribe(response => {
      this.spinnerService.hide();
      this.Experience1 = response.data.ProviderExperienceModel[0];
      this.Experience2 = response.data.ProviderExperienceModel[1];
      this.Experience3 = response.data.ProviderExperienceModel[2];
      this.Experience4 = response.data.ProviderExperienceModel[3];

      this.Education1 = response.data.ProviderEducationModel[0];
      this.Education2 = response.data.ProviderEducationModel[1];
      this.Education3 = response.data.ProviderEducationModel[2];
      this.Education4 = response.data.ProviderEducationModel[3];
      if (response.data.ProviderExperienceModel[0]) {
        this.Experience1Id = response.data.ProviderExperienceModel[0].Id;
      }
      if (response.data.ProviderExperienceModel[1]) {
        this.Experience2Id = response.data.ProviderExperienceModel[1].Id;
      }
      if (response.data.ProviderExperienceModel[2]) {
        this.Experience3Id = response.data.ProviderExperienceModel[2].Id;
      }
      if (response.data.ProviderExperienceModel[3]) {
        this.Experience4Id = response.data.ProviderExperienceModel[3].Id;
      }
      if (response.data.ProviderEducationModel[1]) {
        this.Education1Id = response.data.ProviderEducationModel[0].Id;
      }
      if (response.data.ProviderEducationModel[1]) {
        this.Education2Id = response.data.ProviderEducationModel[1].Id;
      }
      if (response.data.ProviderEducationModel[2]) {
        this.Education3Id = response.data.ProviderEducationModel[2].Id;
      }
      if(response.data.ProviderEducationModel[3]){
        this.Education4Id=response.data.ProviderEducationModel[3].Id;
      }
      if (this.Education2 == undefined) {
        this.qualification2 = false;
        // if (this.Education2.QualificationCategoryId == "" && this.Education2.DegreeName == "" && this.Education2.EndYear == "" && this.Education2.StartYear == "" && this.Education2.InstituteName == "") 
        // {  
        //   this.qualification2=false;
        // }
      }
       
      if (this.Education3 == undefined) {
        this.qualification3 = false;
      }
      if (this.Education4== undefined){
        this.qualification4=false;
      }
      if (this.Experience2 == undefined) {
        this.job2 = false;
      }
      if (this.Experience3 == undefined) {
        this.job3 = false;
      }
      if (this.Experience4 == undefined) {
        this.job4 = false;
      }
      this.createEducExpForm();
      response.data.ProviderExperienceModel.forEach(element => {
        this.PastRole.push(element.PastRole);
        this.PastMedicalOrg.push(element.PastMedicalOrganisation);
        this.StartYearEdu.push(element.StartYear);
        this.EndYearExp.push(element.EndYear);
        this.Description.push(element.Description);
      });
      response.data.ProviderEducationModel.forEach(element => {

        this.DegreeName.push(element.DegreeName);
        this.InstituteName.push(element.InstituteName);
        this.StartYearEdu.push(element.StartYearEdu);
        this.EndYearEdu.push(element.EndYearEducation);
        this.SortOrder.push(element.SortOrder)
        //this.QualificationCategory.push(element.QualificationCategoryId);
      });
      
    });
  //   setTimeout(() => {
  //     this.spinnerService.hide();
  // }, 3000);
  }

  initialize() {
    this.educationAndLocation = this.formBuilder.group({
      education: [''],
      qualificationCategory1: this.formBuilder.control(''),
      university: [''],
      startYearEdu: this.formBuilder.control(''),
      endYearEdu: this.formBuilder.control(''),
      sortOrder1: this.formBuilder.control(''),
      education2: [''],
      qualificationCategory2: this.formBuilder.control(''),
      university2: [''],
      startYearEdu2: this.formBuilder.control(''),
      endYearEdu2: this.formBuilder.control(''),
      sortOrder2: this.formBuilder.control(''),
      education3: [''],
      qualificationCategory3: this.formBuilder.control(''),
      university3: [''],
      startYearEdu3: this.formBuilder.control(''),
      endYearEdu3: this.formBuilder.control(''),
      sortOrder3: this.formBuilder.control(''),
      education4: [''],
      qualificationCategory4: this.formBuilder.control(''),
      university4: [''],
      startYearEdu4: this.formBuilder.control(''),
      endYearEdu4: this.formBuilder.control(''),
      sortOrder4: this.formBuilder.control(''),
      pastRole: [''],
      pastMedOrg: this.formBuilder.control(''),
      startYearExp: this.formBuilder.control(''),
      endYearExp: this.formBuilder.control(''),
      description: [''],
      pastRole2: [''],
      pastMedOrg2: [''],
      startYearExp2: this.formBuilder.control(''),
      endYearExp2: this.formBuilder.control(''),
      description2: [''],
      pastRole3: [''],
      pastMedOrg3: [''],
      startYearExp3: this.formBuilder.control(''),
      endYearExp3: this.formBuilder.control(''),
      description3: [''],
      pastRole4: [''],
      pastMedOrg4: [''],
      startYearExp4: this.formBuilder.control(''),
      endYearExp4: this.formBuilder.control(''),
      description4: [''],
    });
    this.providerModel = {
      FirstName: null,
      MiddleName: null,
      LastName: null,
      LicensedAs: null,
      LicenseNumber: null,
      Gender: null,
      Email: null,
      NPI: null,
      EIN: null,
      TaxId: null,
      WebsiteLink: null,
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
      DeleteProviderTag: null
    };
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
  DeleteEducation(EducationId) {
    this.spinnerService.show();
    this.providerService.DeleteEducation(this.appSettingService.getBaseUrl() + 'DeleteCurrentLoginUserEducationExperience?providerUserId=' + this.providerUserId + '&Id=' + EducationId).subscribe(response => {

      if (response.Message = "Success") {
         

        this.spinnerService.hide();
        this.toasterService.success('Deleted successfully');

      }
      else {
        this.spinnerService.hide();
        this.toasterService.error('Something went wrong');
      }
    });
  }
  appendNewEducation() {

    if (this.qualification2 == false) {
      this.qualification2 = true;
    }
    // if (this.AddEducation2 == false && this.AddEducation == true) 
    else if (this.qualification3 == false) {
      this.qualification3 = true;
    }
    else{
      this.qualification4=true;
    }
  }
  removeEducation4() {
    this.qualification4 = false;
    this.educationAndLocation.controls['education4'].setValue('');
    this.educationAndLocation.controls['qualificationCategory4'].setValue('');
    this.educationAndLocation.controls['university4'].setValue('');
    this.educationAndLocation.controls['startYearEdu4'].setValue('');
    this.educationAndLocation.controls['endYearEdu4'].setValue('');
    this.DeleteEducation(this.Education3Id);

  }
  removeEducation3() {
    this.qualification3 = false;
    this.educationAndLocation.controls['education3'].setValue('');
    this.educationAndLocation.controls['qualificationCategory3'].setValue('');
    this.educationAndLocation.controls['university3'].setValue('');
    this.educationAndLocation.controls['startYearEdu3'].setValue('');
    this.educationAndLocation.controls['endYearEdu3'].setValue('');
    this.DeleteEducation(this.Education3Id);

  }
  removeEducation2() {
    this.qualification2 = false;
    this.educationAndLocation.controls['education2'].setValue('');
    this.educationAndLocation.controls['qualificationCategory2'].setValue('');
    this.educationAndLocation.controls['university2'].setValue('');
    this.educationAndLocation.controls['startYearEdu2'].setValue('');
    this.educationAndLocation.controls['endYearEdu2'].setValue('');
    // education2: [''],
    // qualificationCategory2: this.formBuilder.control(''),
    // university2: [''],
    // startYearEdu2: this.formBuilder.control(''),
    // endYearEdu2: this.formBuilder.control(''),
    this.DeleteEducation(this.Education2Id);

  }
  appendNewExperience() {

    if (this.job2 == false) {
      this.job2 = true;
      //break;
    }
    else {
      if (this.job3 == false) {
        this.job3 = true;
      }
      else {
        this.job4 = true;
      }
    }
  }
  removeExperience2() {
    this.job2 = false;
    // pastRole:
    //   pastMedOrg:
    //   startYearExp: 
    //   endYearExp: 
    //   description
    this.educationAndLocation.controls['pastRole2'].setValue('');
    this.educationAndLocation.controls['pastMedOrg2'].setValue('');
    this.educationAndLocation.controls['startYearExp2'].setValue('');
    this.educationAndLocation.controls['endYearExp2'].setValue('');
    this.educationAndLocation.controls['description2'].setValue('');
    this.DeleteEducation(this.Experience2Id);
  }
  removeExperience3() {

    this.job3 = false;
    this.educationAndLocation.controls['pastRole3'].setValue('');
    this.educationAndLocation.controls['pastMedOrg3'].setValue('');
    this.educationAndLocation.controls['startYearExp3'].setValue('');
    this.educationAndLocation.controls['endYearExp3'].setValue('');
    this.educationAndLocation.controls['description3'].setValue('');
    this.DeleteEducation(this.Experience3Id);

  }
  removeExperience4() {

    this.job4 = false;
    this.educationAndLocation.controls['pastRole4'].setValue('');
    this.educationAndLocation.controls['pastMedOrg4'].setValue('');
    this.educationAndLocation.controls['startYearExp4'].setValue('');
    this.educationAndLocation.controls['endYearExp4'].setValue('');
    this.educationAndLocation.controls['description4'].setValue('');
    this.DeleteEducation(this.Experience4Id);

  }
  //errorYear: boolean = false;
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
  createEducExpForm() {
    debugger;
    this.educationAndLocation = this.formBuilder.group({
      education: this.Education1 == undefined ? [''] : [this.Education1.DegreeName],
      qualificationCategory1: this.Education1 == undefined ? [''] : this.formBuilder.control(this.Education1.QualificationCategoryId),
      university: this.Education1 == undefined ? [''] : [this.Education1.InstituteName],
      startYearEdu: this.Education1 == undefined ? [''] : '0',
      endYearEdu: this.Education1 == undefined ? [''] : '0',
      sortOrder1: this.Education1==undefined?['']:[this.Education1.SortOrder],
      education2: this.Education2 == undefined ? [''] : [this.Education2.DegreeName],
      qualificationCategory2: this.Education2 == undefined ? [''] : this.formBuilder.control(this.Education2.QualificationCategoryId),
      university2: this.Education2 == undefined ? [''] : [this.Education2.InstituteName],
      startYearEdu2: this.Education2 == undefined ? [''] : '0',
      endYearEdu2: this.Education2 == undefined ? [''] : '0',
      sortOrder2: this.Education2==undefined?['']:[this.Education2.SortOrder],
      education3: this.Education3 == undefined ? [''] : [this.Education3.DegreeName],
      qualificationCategory3: this.Education3 == undefined ? [''] : this.formBuilder.control(this.Education3.QualificationCategoryId),
      university3: this.Education3 == undefined ? [''] : [this.Education3.InstituteName],
      startYearEdu3: this.Education3 == undefined ? [''] : '0',
      endYearEdu3: this.Education3 == undefined ? [''] : '0',
      sortOrder3: this.Education3==undefined?['']:[this.Education3.SortOrder],
      education4: this.Education4 == undefined ? [''] : [this.Education4.DegreeName],
      qualificationCategory4: this.Education4 == undefined ? [''] : this.formBuilder.control(this.Education4.QualificationCategoryId),
      university4: this.Education4 == undefined ? [''] : [this.Education4.InstituteName],
      startYearEdu4: this.Education4 == undefined ? [''] : '0',
      endYearEdu4: this.Education4 == undefined ? [''] : '0',
      sortOrder4: this.Education4==undefined?['']:[this.Education4.SortOrder],

      ///exp
      pastRole: this.Experience1 == undefined ? [''] : [this.Experience1.PastRole],
      pastMedOrg: this.Experience1 == undefined ? [''] : '0',
      startYearExp: this.Experience1 == undefined ? [''] : '0',
      endYearExp: this.Experience1 == undefined ? [''] : '0',
      description: this.Experience1 == undefined ? [''] : [this.Experience1.Description],
      pastRole2: this.Experience2 == undefined ? [''] : [this.Experience2.PastRole],
      pastMedOrg2: this.Experience2 == undefined ? [''] : '0',
      startYearExp2: this.Experience2 == undefined ? [''] : '0',
      endYearExp2: this.Experience2 == undefined ? [''] : '0',
      description2: this.Experience2 == undefined ? [''] : [this.Experience2.Description],
      pastRole3: this.Experience3 == undefined ? [''] : [this.Experience3.PastRole],
      pastMedOrg3: this.Experience3 == undefined ? [''] : '0',
      startYearExp3: this.Experience3 == undefined ? [''] : '0',
      endYearExp3: this.Experience3 == undefined ? [''] : '0',
      description3: this.Experience3 == undefined ? [''] : [this.Experience3.Description],
      pastRole4: this.Experience4 == undefined ? [''] : [this.Experience4.PastRole],
      pastMedOrg4: this.Experience4 == undefined ? [''] : '0',
      startYearExp4: this.Experience4 == undefined ? [''] : '0',
      endYearExp4: this.Experience4 == undefined ? [''] : '0',
      description4: this.Experience4 == undefined ? [''] : [this.Experience4.Description],
    });
  }
  updateEducationExp() {
    this.spinnerService.show();
    if (this.educationAndLocation.status == 'VALID') {
      this.__PushAllEducation = [];
      this.__PushAllExperience = [];

      //push all education
      this.__PushAllEducation.push({
        QualificationCategoryId: this.educationAndLocation.value.qualificationCategory1,
        DegreeName: this.educationAndLocation.value.education,
        // EndYear: this.educationAndLocation.value.endYearEdu,
        // StartYear: this.educationAndLocation.value.startYearEdu,
        EndYear:'0',
        StartYear:'0',
        InstituteName: this.educationAndLocation.value.university,
        //SortOrder:this.educationAndLocation.value.sortOrder1
      });
      if (this.educationAndLocation.value.qualificationCategory2 != "" || this.educationAndLocation.value.education2 != "" || this.educationAndLocation.value.endYearEdu2 != "" || this.educationAndLocation.value.startYearEdu2 != "" || this.educationAndLocation.value.university2 != "") {
        this.__PushAllEducation.push({
          QualificationCategoryId: this.educationAndLocation.value.qualificationCategory2,
          DegreeName: this.educationAndLocation.value.education2,
          // EndYear: this.educationAndLocation.value.endYearEdu2,
          // StartYear: this.educationAndLocation.value.startYearEdu2,
          EndYear:'0',
          StartYear:'0',
          InstituteName: this.educationAndLocation.value.university2,
          //SortOrder:this.educationAndLocation.value.sortOrder2
        });
      }
      if (this.educationAndLocation.value.qualificationCategory3 != "" || this.educationAndLocation.value.education3 != "" || this.educationAndLocation.value.endYearEdu3 != "" || this.educationAndLocation.value.startYearEdu3 != "" || this.educationAndLocation.value.university3 != "") {
        this.__PushAllEducation.push({
          QualificationCategoryId: this.educationAndLocation.value.qualificationCategory3,
          DegreeName: this.educationAndLocation.value.education3,
          // EndYear: this.educationAndLocation.value.endYearEdu3,
          // StartYear: this.educationAndLocation.value.startYearEdu3,
          EndYear:'0',
          StartYear:'0',
          InstituteName: this.educationAndLocation.value.university3,
          //SortOrder:this.educationAndLocation.value.sortOrder3
        });
      }
      if (this.educationAndLocation.value.qualificationCategory4 != "" || this.educationAndLocation.value.education4 != "" || this.educationAndLocation.value.endYearEdu4 != "" || this.educationAndLocation.value.startYearEdu4 != "" || this.educationAndLocation.value.university4 != "") {
        this.__PushAllEducation.push({
          QualificationCategoryId: this.educationAndLocation.value.qualificationCategory4,
          DegreeName: this.educationAndLocation.value.education4,
          EndYear:'0',
          StartYear:'0',
          InstituteName: this.educationAndLocation.value.university4,
          //SortOrder:this.educationAndLocation.value.sortOrder4
        });
      }
      ///exp
      this.__PushAllExperience.push({
        Description: this.educationAndLocation.value.description,
        PastRole: this.educationAndLocation.value.pastRole,
        // PastMedicalOrganisation: this.educationAndLocation.value.pastMedOrg,
        // StartYear: this.educationAndLocation.value.startYearExp,
        // EndYear: this.educationAndLocation.value.endYearExp,
        PastMedicalOrganisation: '0',
        EndYear:'0',
        StartYear:'0',
      });
      //extra exp
      if (this.educationAndLocation.value.description2 != "" || this.educationAndLocation.value.pastRole2 != "" || this.educationAndLocation.value.pastMedOrg2 != "" || this.educationAndLocation.value.startYearExp2 != "" || this.educationAndLocation.value.endYearExp2 != "") {
        this.__PushAllExperience.push({
          Description: this.educationAndLocation.value.description2,
          PastRole: this.educationAndLocation.value.pastRole2,
          // PastMedicalOrganisation: this.educationAndLocation.value.pastMedOrg2,
          // StartYear: this.educationAndLocation.value.startYearExp2,
          // EndYear: this.educationAndLocation.value.endYearExp2,
          PastMedicalOrganisation: '0',
          EndYear:'0',
          StartYear:'0',
        });
      }
      if (this.educationAndLocation.value.description3 != "" || this.educationAndLocation.value.pastRole3 != "" || this.educationAndLocation.value.pastMedOrg3 != "" || this.educationAndLocation.value.startYearExp3 != "" || this.educationAndLocation.value.endYearExp3 != "") {
        this.__PushAllExperience.push({
          Description: this.educationAndLocation.value.description3,
          PastRole: this.educationAndLocation.value.pastRole3,
          // PastMedicalOrganisation: this.educationAndLocation.value.pastMedOrg3,
          // StartYear: this.educationAndLocation.value.startYearExp3,
          // EndYear: this.educationAndLocation.value.endYearExp3,
          PastMedicalOrganisation: '0',
          EndYear:'0',
          StartYear:'0',
        });
      }
      if (this.educationAndLocation.value.description4 != "" || this.educationAndLocation.value.pastRole4 != "" || this.educationAndLocation.value.pastMedOrg4 != "" || this.educationAndLocation.value.startYearExp4 != "" || this.educationAndLocation.value.endYearExp4 != "") {
        this.__PushAllExperience.push({
          Description: this.educationAndLocation.value.description4,
          PastRole: this.educationAndLocation.value.pastRole4,
          // PastMedicalOrganisation: this.educationAndLocation.value.pastMedOrg4,
          // StartYear: this.educationAndLocation.value.startYearExp4,
          // EndYear: this.educationAndLocation.value.endYearExp4,
          PastMedicalOrganisation: '0',
          EndYear:'0',
          StartYear:'0',
        });
      }
      this.providerModel.ProviderUserId = this.providerUserId;
      this.providerModel.ProviderEducationDetails = this.__PushAllEducation;
      this.providerModel.ProviderExperience = this.__PushAllExperience;
      this.providerService.PostProviderInfo(this.appSettingService.getBaseUrl() + 'SaveCurrentLoginUserEducationExperience', this.providerModel).subscribe(response => {

        if (response.Message = "Success") {
          this.spinnerService.hide();
          this.toasterService.success('Update successfully');
        }
        else {
          this.spinnerService.hide();
          this.toasterService.error('Something went wrong');
        }
      });
    }
  }


  getSequinceId(val) {
    
  }
}


