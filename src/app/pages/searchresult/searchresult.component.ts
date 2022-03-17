import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { ConsumerService } from '../../Services/ConsumerService';
import { AppSettingsService } from '../../Services/App-settings.Service';
import { MasterTagResult, MasterCodeObject, ProviderListObject, QuickSearchObject, locationmodel } from '../../Models/ConsumerModel';
import { MasterTags } from '../../Enum/Enums';
import { Router, ActivatedRoute } from '@angular/router';
import { CommonService } from '../../Services/CommonService';
import { Validators, FormGroup, FormBuilder } from '@angular/forms';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
@Component({
  selector: 'app-searchresult',
  templateUrl: './searchresult.component.html',
  styleUrls: ['./searchresult.component.scss']
})

export class SearchresultComponent implements OnInit {
  SearchTagseData: MasterTagResult[];
  SearchTagResult = [];
  ProblemList = [];
  Insurance = [];
  Age = [];
  AvailiabilityDay = [];
  AvailiabilityHours = [];
  CashOnly = [];
  Gender = [];
  LengthOfAppointment = [];
  Skills = [];
  TypeOfService = [];
  Urgency = [];
  CommonProblems = [];
  UncommonProblems = [];
  SocialProblems = [];
  Language = [];
  pagelength: any = true;
  LicensedAs = [];
  CheckedBoxCode = [];
  ShowSearch: boolean = false;
  Count: number = 0;
  paramPrbTypeID: string;
  ProblemMasterCodeData: string;
  paramInsTypeID: string;
  InsuranceMasterCodeData: string;
  MasterCodeParameter: MasterCodeObject;
  ProviderListData: ProviderListObject;
  ProviderListResult = [];
  ProviderId: string;
  p: number;
  latitude: string;
  longitude: string;
  CloseFilters: boolean = false;
  Scheduling = [];
  //QuickSearchParameter: QuickSearchObject;
  ProvideOnlineAppointment: string;
  CheckedBoxName = [];
  ZipCode: string;
  LocationSearch: FormGroup;
  locationmodel: locationmodel;
  daysarray = [];
  hoursarray = [];
  ageMenu = false;
  CommonProblemsMenu = false;
  UncommonProblemsMenu = false;
  SocialProblemsMenu = false;
  AvailiabilityDayMenu = false;
  AvailiabilityHoursMenu = false;
  CashOnlyMenu = false;
  GenderMenu = false;
  LengthOfAppointmentMenu = false;
  SkillsMenu = false;
  TypeOfServiceMenu = false;
  UrgencyMenu = false;
  InsuranceMenu = false;
  LanguageMenu = false;
  LicensedAsMenu = false;
  SchedulingMenu = false;
  LocationMenu = false;
  CheckedMasterCodes: string;
  FirstName: string;
  LastName: string;
  url: string;
  letterstrim: string;
  MasterCodesArray = [];
  constructor(private ConsumerService: ConsumerService, private setting: AppSettingsService, private route: ActivatedRoute, private router: Router, private commonservice: CommonService, private fb: FormBuilder, private spinnerService: Ng4LoadingSpinnerService) {
    this.spinnerService.show();
    this.ProblemMasterCodeData = "";
    this.InsuranceMasterCodeData = "";
    this.latitude = "";
    this.longitude = "";
    this.ProvideOnlineAppointment = "";
    this.ZipCode = "";
    this.LocationSearch = this.fb.group({
      State: [null],
      City: [null],
      Zip: [null]
    });
    this.Getsearchdata();
    // this.route.queryParams.subscribe(params => {
    //   this.paramPrbTypeID = this.route.snapshot.params.pTypeCode;
    //   this.paramPrbMasterCodeID.push(this.route.snapshot.params.pMasterCode);
    //   this.paramInsTypeID = this.route.snapshot.params.iTypeCode;
    //   this.paramInsMasterID.push(this.route.snapshot.params.iMasterCode);
    // });
    this.ProblemMasterCodeData = localStorage.getItem("ProblemMasterCode")
    this.InsuranceMasterCodeData = localStorage.getItem("InsuranceMasterCode")
    this.latitude = localStorage.getItem("latitude")
    this.longitude = localStorage.getItem("longitude")
    this.ProvideOnlineAppointment = localStorage.getItem("ProvideOnlineAppointment")
    this.ZipCode = localStorage.getItem("Zipcode");
    this.FirstName = localStorage.getItem("QSearchFirstName");
    this.LastName = localStorage.getItem("QSearchLastName");
    debugger
    //if (this.ProblemMasterCodeData == "" && this.InsuranceMasterCodeData == ""&& this.latitude=="" && this.longitude=="" && this.ProvideOnlineAppointment=="" &&  this.ZipCode=="" && this.FirstName=="" && this.LastName=="" && this.ProblemMasterCodeData == null && this.InsuranceMasterCodeData == null && this.latitude==null && this.longitude==null && this.ProvideOnlineAppointment==null &&  this.ZipCode==null && this.FirstName==null && this.LastName==null) {
    if (this.ProblemMasterCodeData == null && this.InsuranceMasterCodeData == null && this.latitude == null && this.longitude == null && this.ProvideOnlineAppointment == null && this.ZipCode == null && this.FirstName == null && this.LastName == null) {
      this.MasterCodeParameter = {
        MasterCodes: null,
        latitude: null,
        longitude: null,
        Zipcode: null,
        State: null,
        City: null,
        Days: null,
        Hours: null,
        FirstName: null,
        LastName: null
      }
      this.GetSearchedproviders(this.MasterCodeParameter);
    }
    else {
      this.MasterCodesArray = [];
      if (this.ProblemMasterCodeData != "") {
        this.MasterCodesArray.push(this.ProblemMasterCodeData);
        this.CheckedBoxCode.push(this.ProblemMasterCodeData);
        // this.CheckedBoxName.push(localStorage.getItem("ProblemMasterName"));
        this.CheckedBoxName.push({
          mastername: localStorage.getItem("ProblemMasterName"),
          mastercode: this.ProblemMasterCodeData,
          TypeCode: MasterTags.CommonProblems

        })
      }
      if (this.FirstName != "") {
        // var ZipcodeParameter=this.ZipCode;
        //  this.CheckedBoxName.push(this.ZipCode);
        this.CheckedBoxName.push({
          mastername: this.FirstName,
          mastercode: "FirstName",
          TypeCode: MasterTags.FirstName

        })
      }
      if (this.LastName != "") {
        this.CheckedBoxName.push({
          mastername: this.LastName,
          mastercode: "LastName",
          TypeCode: MasterTags.LastName

        })
      }

      if (this.InsuranceMasterCodeData != "") {
        this.MasterCodesArray.push(this.InsuranceMasterCodeData)
        this.CheckedBoxCode.push(this.InsuranceMasterCodeData);
        //this.CheckedBoxName.push(localStorage.getItem("InsuranceMasterName"));
        this.CheckedBoxName.push({
          mastername: localStorage.getItem("InsuranceMasterName"),
          mastercode: this.InsuranceMasterCodeData,
          TypeCode: MasterTags.Insurance

        })
      }

      if (this.latitude != "")
        var latitudeParameter = this.latitude;
      if (this.longitude != "")
        var longitudeParameter = this.longitude;
      if (this.ProvideOnlineAppointment != "") {
        this.MasterCodesArray.push('586', '452', '454', '450', '451', '453'); //master code of "I offer online appointment scheduling"
        this.CheckedBoxCode.push(this.MasterCodesArray);
        this.CheckedBoxName.push({
          mastername: 'offer online appointment scheduling',
          mastercode: 454,
          TypeCode: MasterTags.Telehealth
        })
      }
      if (this.ZipCode != "") {
        var ZipcodeParameter = this.ZipCode;
        //  this.CheckedBoxName.push(this.ZipCode);
        this.CheckedBoxName.push({
          mastername: this.ZipCode,
          mastercode: "",
          TypeCode: MasterTags.Zip

        })
      }

      let MasterCodes = this.MasterCodesArray.toString();
      this.MasterCodeParameter = {
        MasterCodes: MasterCodes,
        latitude: latitudeParameter,
        longitude: longitudeParameter,
        Zipcode: ZipcodeParameter,
        State: null,
        City: null,
        Days: null,
        Hours: null,
        FirstName: this.FirstName == '' ? null : this.FirstName,
        LastName: this.LastName == '' ? null : this.LastName
      }
      this.GetSearchedproviders(this.MasterCodeParameter);
    }
  }

  showOptions(event) {
  }

  ngOnInit() { }
  ExpandSearch() {
    // 	this.Count=this.Count+1;
    // 	if(this.Count/2==0){
    // 	this.ShowSearch=false;
    //   }
    // else{
    // 	this.ShowSearch=true;
    // }
  }
  ToggleCheckbox(event, mastername, TypeCode) {
    window.scroll(0, 0);
    if (event.checked == true) {
      this.CheckedBoxCode.push(event.source.value);
      this.CheckedBoxName.push({
        mastername: mastername,
        mastercode: event.source.value,
        TypeCode: TypeCode

      })
      let CheckedMasterCodes = this.CheckedBoxCode.toString();
      let days = this.daysarray.toString();
      let hours = this.hoursarray.toString();
      if (this.locationmodel != undefined) {
        this.MasterCodeParameter = {
          MasterCodes: CheckedMasterCodes,
          State: this.locationmodel.State,
          City: this.locationmodel.City,
          Zipcode: this.locationmodel.ZipCode,
          latitude: null,
          longitude: null,
          Days: days,
          Hours: hours,
          FirstName: this.FirstName == '' ? null : this.FirstName,
          LastName: this.LastName == '' ? null : this.LastName
        }
      }
      else if (this.ZipCode != '') {
        this.MasterCodeParameter = {
          MasterCodes: CheckedMasterCodes,
          State: null,
          City: null,
          Zipcode: this.ZipCode,
          latitude: null,
          longitude: null,
          Days: days,
          Hours: hours,
          FirstName: this.FirstName == '' ? null : this.FirstName,
          LastName: this.LastName == '' ? null : this.LastName
        }

      }
      else {
        this.MasterCodeParameter = {
          MasterCodes: CheckedMasterCodes,
          State: null,
          City: null,
          Zipcode: null,
          latitude: null,
          longitude: null,
          Days: days,
          Hours: hours,
          FirstName: this.FirstName == '' ? null : this.FirstName,
          LastName: this.LastName == '' ? null : this.LastName
        }
      }

      this.ProviderListResult = [];
      this.GetSearchedproviders(this.MasterCodeParameter);
    }
    else {
      if (this.CheckedBoxCode.includes(event.source.value)) {
        let index = this.CheckedBoxCode.indexOf(event.source.value);
        this.CheckedBoxCode.splice(index, 1);
        let indexname = this.CheckedBoxName.findIndex(r => r.mastercode === event.source.value);
        this.CheckedBoxName.splice(indexname, 1);
        let CheckedMasterCodes = this.CheckedBoxCode.toString();
        let days = this.daysarray.toString();
        let hours = this.hoursarray.toString();
        if (this.locationmodel != undefined) {
          this.MasterCodeParameter = {
            MasterCodes: CheckedMasterCodes,
            State: this.locationmodel.State,
            City: this.locationmodel.City,
            Zipcode: this.locationmodel.ZipCode,
            latitude: null,
            longitude: null,
            Days: days,
            Hours: hours,
            FirstName: this.FirstName == '' ? null : this.FirstName,
            LastName: this.LastName == '' ? null : this.LastName
          }
        }
        else if (this.ZipCode != '') {
          this.MasterCodeParameter = {
            MasterCodes: CheckedMasterCodes,
            State: null,
            City: null,
            Zipcode: this.ZipCode,
            latitude: null,
            longitude: null,
            Days: days,
            Hours: hours,
            FirstName: this.FirstName == '' ? null : this.FirstName,
            LastName: this.LastName == '' ? null : this.LastName
          }

        }
        else {
          this.MasterCodeParameter = {
            MasterCodes: CheckedMasterCodes,
            State: null,
            City: null,
            Zipcode: null,
            latitude: null,
            longitude: null,
            Days: days,
            Hours: hours,
            FirstName: this.FirstName == '' ? null : this.FirstName,
            LastName: this.LastName == '' ? null : this.LastName
          }
        }
        this.ProviderListResult = [];
        this.GetSearchedproviders(this.MasterCodeParameter);
      }
    }

  }
  shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    this.spinnerService.hide();
  }

  ToggleDaysHours(event, Id, dayhour, isday) {
    if (event.checked == true) {
      let CheckedMasterCodes = this.CheckedBoxCode.toString();
      if (isday == 1) {
        this.daysarray.push(Id);
        this.CheckedBoxName.push({
          mastername: dayhour,
          mastercode: Id,
          TypeCode: MasterTags.AvailiabilityDay

        })
      }
      else {
        this.hoursarray.push(Id)
        this.CheckedBoxName.push({
          mastername: dayhour,
          mastercode: Id,
          TypeCode: MasterTags.AvailiabilityHours

        })
      }

      let days = this.daysarray.toString();
      let hours = this.hoursarray.toString();
      if (this.locationmodel != undefined) {
        this.MasterCodeParameter = {
          MasterCodes: CheckedMasterCodes,
          State: this.locationmodel.State,
          City: this.locationmodel.City,
          Zipcode: this.locationmodel.ZipCode,
          latitude: null,
          longitude: null,
          Days: days,
          Hours: hours,
          FirstName: this.FirstName == '' ? null : this.FirstName,
          LastName: this.LastName == '' ? null : this.LastName
        }
      }
      else if (this.ZipCode != '') {
        this.MasterCodeParameter = {
          MasterCodes: CheckedMasterCodes,
          State: null,
          City: null,
          Zipcode: this.ZipCode,
          latitude: null,
          longitude: null,
          Days: days,
          Hours: hours,
          FirstName: this.FirstName == '' ? null : this.FirstName,
          LastName: this.LastName == '' ? null : this.LastName
        }

      }
      else {
        this.MasterCodeParameter = {
          MasterCodes: CheckedMasterCodes,
          State: null,
          City: null,
          Zipcode: null,
          latitude: null,
          longitude: null,
          Days: days,
          Hours: hours,
          FirstName: this.FirstName == '' ? null : this.FirstName,
          LastName: this.LastName == '' ? null : this.LastName
        }
      }



      this.ProviderListResult = [];
      this.GetSearchedproviders(this.MasterCodeParameter);
    }
    else {
      // let index = this.CheckedBoxCode.indexOf(event.source.value);
      // this.CheckedBoxCode.splice(index, 1);
      let indexname = this.CheckedBoxName.findIndex(r => r.mastercode === Id);
      this.CheckedBoxName.splice(indexname, 1);
      let CheckedMasterCodes = this.CheckedBoxCode.toString();
      if (isday == 1) {
        let indexday = this.daysarray.indexOf(event.source.value);
        this.daysarray.splice(indexday, 1);
      }
      else {
        let indexhours = this.hoursarray.indexOf(event.source.value);
        this.hoursarray.splice(indexhours, 1);
      }
      let days = this.daysarray.toString();
      let hours = this.hoursarray.toString();
      if (this.locationmodel != undefined) {
        this.MasterCodeParameter = {
          MasterCodes: CheckedMasterCodes,
          State: this.locationmodel.State,
          City: this.locationmodel.City,
          Zipcode: this.locationmodel.ZipCode,
          latitude: null,
          longitude: null,
          Days: days,
          Hours: hours,
          FirstName: this.FirstName == '' ? null : this.FirstName,
          LastName: this.LastName == '' ? null : this.LastName
        }
      }
      else if (this.ZipCode != '') {
        this.MasterCodeParameter = {
          MasterCodes: CheckedMasterCodes,
          State: null,
          City: null,
          Zipcode: this.ZipCode,
          latitude: null,
          longitude: null,
          Days: days,
          Hours: hours,
          FirstName: this.FirstName == '' ? null : this.FirstName,
          LastName: this.LastName == '' ? null : this.LastName
        }

      }
      else {
        this.MasterCodeParameter = {
          MasterCodes: CheckedMasterCodes,
          State: null,
          City: null,
          Zipcode: null,
          latitude: null,
          longitude: null,
          Days: days,
          Hours: hours,
          FirstName: this.FirstName == '' ? null : this.FirstName,
          LastName: this.LastName == '' ? null : this.LastName
        }
      }
      this.ProviderListResult = [];
      this.GetSearchedproviders(this.MasterCodeParameter);

    }

  }
  LocationSearchSubmit(model) {
    if (model.State != null) {
      if (model.State != "")
        this.CheckedBoxName.push({
          mastername: model.State,
          mastercode: model.State,
          TypeCode: MasterTags.State

        })
      // this.CheckedBoxName.push(model.State);
    }
    if (model.City != null) {
      if (model.City != "")
        if (model.State != "")
          this.CheckedBoxName.push({
            mastername: model.City,
            mastercode: model.City,
            TypeCode: MasterTags.City

          })
      // this.CheckedBoxName.push(model.City);
    }
    if (model.Zip != null) {
      if (model.Zip != "")
        this.CheckedBoxName.push({
          mastername: model.Zip,
          mastercode: model.Zip,
          TypeCode: MasterTags.Zip

        })
      // this.CheckedBoxName.push(model.Zip);
    }
    this.locationmodel = {
      State: model.State,
      City: model.City,
      ZipCode: model.Zip
    }
    let CheckedMasterCodes = this.CheckedBoxCode.toString();
    let days = this.daysarray.toString();
    let hours = this.hoursarray.toString();
    this.MasterCodeParameter = {
      MasterCodes: CheckedMasterCodes,
      State: this.locationmodel.State,
      City: this.locationmodel.City,
      Zipcode: this.locationmodel.ZipCode,
      latitude: null,
      longitude: null,
      Days: days,
      Hours: hours,
      FirstName: this.FirstName == '' ? null : this.FirstName,
      LastName: this.LastName == '' ? null : this.LastName
    }
    this.ProviderListResult = [];
    this.GetSearchedproviders(this.MasterCodeParameter);
  }
  ClearFilter() {
    localStorage.setItem("ProblemMasterCode", "")
    localStorage.setItem("InsuranceMasterCode", "")
    localStorage.setItem("latitude", "")
    localStorage.setItem("longitude", "")
    localStorage.setItem("Zipcode", "")
    localStorage.setItem("QSearchFirstName", "")
    localStorage.setItem("QSearchLastName", "")
    window.location.reload();
  }
  MoreInformation(id, URL) {
    // this.ProviderId=id;
    localStorage.setItem("ProviderInfoId", id)
    //    this.commonservice.setProviderId(id);
    //let url: string = "providerinfo/" + id;
    // let a1= name.replace(',','');
    // let a=a1.replace(' ',"-");
    // if(letters!=null)
    // {
    // let b=letters.replace(' ','');
    // this.letterstrim=b.replace(',','-');
    // }
    // if(this.letterstrim!=null)
    // {
    // this.url = "providerinfo/" + a+"-"+this.letterstrim;
    // }
    // else
    // {
    // this.url= "providerinfo/" + a;
    // }
    this.url = "providerinfo/" + URL;
    this.router.navigateByUrl(this.url);
    // this.router.navigate(['/',{id}]);
  }
  Location(event) {
  }
  opensearchclass: boolean = false;

  showfilter() {
    this.Count = this.Count + 1;
    if (this.Count % 2 == 0) {
      this.opensearchclass = false;

    }
    else {
      this.opensearchclass = true;

    }

  }
  Openbox(id, name, typecode) {
    debugger
    // let index = this.CheckedBoxCode.indexOf(id);
    // this.CheckedBoxCode.splice(index, 1);
    if (id == "") {
      id = name;
      this.locationmodel = {
        State: '',
        City: '',
        ZipCode: id
      }
    }


    let indexname = this.CheckedBoxName.findIndex(r => r.mastercode === id);
    this.CheckedBoxCode.splice(indexname, 1);
    this.CheckedBoxName.splice(indexname, 1);
    let days = this.daysarray.toString();
    let hours = this.hoursarray.toString();
    if (typecode == MasterTags.State) {
      this.locationmodel.State = null;
      // this.LocationSearch.value.State="";
      this.LocationSearch = this.fb.group({
        State: [null],
        City: [null],
        Zip: [null]
      });
    }
    if (typecode == MasterTags.City) {
      this.locationmodel.City = null;
      this.LocationSearch = this.fb.group({
        State: [null],
        City: [null],
        Zip: [null]
      });

    }
    if (typecode == MasterTags.Zip) {
      this.locationmodel.ZipCode = null;
      this.LocationSearch = this.fb.group({
        State: [null],
        City: [null],
        Zip: [null]
      });
    }
    if (typecode == MasterTags.AvailiabilityDay) {
      let AvailiabilityDayindex = this.AvailiabilityDay.findIndex(r => r.Id === id);
      this.AvailiabilityDay[AvailiabilityDayindex].Checked = false;
      let daysindex = this.daysarray.indexOf(id);
      this.daysarray.splice(daysindex, 1);
      days = this.daysarray.toString();
      //this.CheckedMasterCodes = this.CheckedBoxCode.toString();
    }
    else if (typecode == MasterTags.AvailiabilityHours) {
      let AvailiabilityHoursindex = this.AvailiabilityHours.findIndex(r => r.Id === id);
      this.AvailiabilityHours[AvailiabilityHoursindex].Checked = false;
      let hoursindex = this.hoursarray.indexOf(id);
      this.hoursarray.splice(hoursindex, 1);
      // hours=this.daysarray.toString();
      hours = this.hoursarray.toString();
      //this.CheckedMasterCodes = this.CheckedBoxCode.toString();
    }
    // else {
    //   let index = this.CheckedBoxCode.indexOf(id);
    //   this.CheckedBoxCode.splice(index, 1);
    //   this.CheckedMasterCodes = this.CheckedBoxCode.toString();
    // }

    this.CheckedMasterCodes = this.CheckedBoxCode.toString();

    if (this.locationmodel != undefined) {
      this.MasterCodeParameter = {
        MasterCodes: this.CheckedMasterCodes,
        State: this.locationmodel.State,
        City: this.locationmodel.City,
        Zipcode: this.locationmodel.ZipCode,
        latitude: null,
        longitude: null,
        Days: days,
        Hours: hours,
        FirstName: this.FirstName == '' ? null : this.FirstName,
        LastName: this.LastName == '' ? null : this.LastName
      }
    }
    else if (this.ZipCode != '') {
      this.MasterCodeParameter = {
        MasterCodes: this.CheckedMasterCodes,
        State: null,
        City: null,
        Zipcode: this.ZipCode,
        latitude: null,
        longitude: null,
        Days: days,
        Hours: hours,
        FirstName: this.FirstName == '' ? null : this.FirstName,
        LastName: this.LastName == '' ? null : this.LastName
      }

    }
    else {
      this.MasterCodeParameter = {
        MasterCodes: this.CheckedMasterCodes,
        State: null,
        City: null,
        Zipcode: null,
        latitude: null,
        longitude: null,
        Days: days,
        Hours: hours,
        FirstName: this.FirstName == '' ? null : this.FirstName,
        LastName: this.LastName == '' ? null : this.LastName
      }
    }
    this.ProviderListResult = [];
    this.GetSearchedproviders(this.MasterCodeParameter);
    if (typecode == MasterTags.Age) {
      let Ageindex = this.Age.findIndex(r => r.MasterCode === id);
      this.Age[Ageindex].Checked = false;
    }
    if (typecode == MasterTags.Problems) {
      let ProblemListindex = this.ProblemList.findIndex(r => r.MasterCode === id);
      this.ProblemList[ProblemListindex].Checked = false;
    }
    if (typecode == MasterTags.Insurance) {
      let Insuranceindex = this.Insurance.findIndex(r => r.MasterCode === id);
      this.Insurance[Insuranceindex].Checked = false;
    }
    // if (typecode == MasterTags.AvailiabilityDay) {
    //   let AvailiabilityDayindex = this.AvailiabilityDay.findIndex(r=>r.MasterCode===id);
    //   this.AvailiabilityDay[AvailiabilityDayindex].Checked = false;
    // }
    // if (typecode == MasterTags.AvailiabilityHours) {
    //   let AvailiabilityHoursi  ndex = this.AvailiabilityHours.findIndex(r=>r.MasterCode===id);
    //   this.AvailiabilityHours[AvailiabilityHoursindex].Checked = false;
    // }
    if (typecode == MasterTags.CashOnly) {
      let CashOnlyindex = this.CashOnly.findIndex(r => r.MasterCode === id);
      this.CashOnly[CashOnlyindex].Checked = false;
    }
    if (typecode == MasterTags.Gender) {
      let Genderindex = this.Gender.findIndex(r => r.MasterCode === id);
      this.Gender[Genderindex].Checked = false;
    }
    if (typecode == MasterTags.LengthOfAppointment) {
      let LengthOfAppointmentindex = this.LengthOfAppointment.findIndex(r => r.MasterCode === id);
      this.LengthOfAppointment[LengthOfAppointmentindex].Checked = false;
    }
    if (typecode == MasterTags.Skills) {
      let Skillsindex = this.Skills.findIndex(r => r.MasterCode === id);
      this.Skills[Skillsindex].Checked = false;
    }
    if (typecode == MasterTags.TypeOfService) {
      let TypeOfServiceindex = this.TypeOfService.findIndex(r => r.MasterCode === id);
      this.TypeOfService[TypeOfServiceindex].Checked = false;
    }
    if (typecode == MasterTags.Urgency) {
      let Urgencyindex = this.Urgency.findIndex(r => r.MasterCode === id);
      this.Urgency[Urgencyindex].Checked = false;
    }
    if (typecode == MasterTags.CommonProblems) {
      let CommonProblemsindex = this.CommonProblems.findIndex(r => r.MasterCode === id);
      this.CommonProblems[CommonProblemsindex].Checked = false;
    }
    if (typecode == MasterTags.UncommonProblems) {
      let UncommonProblemsindex = this.UncommonProblems.findIndex(r => r.MasterCode === id);
      this.UncommonProblems[UncommonProblemsindex].Checked = false;
    }
    if (typecode == MasterTags.SocialProblems) {
      let SocialProblemsindex = this.SocialProblems.findIndex(r => r.MasterCode === id);
      this.SocialProblems[SocialProblemsindex].Checked = false;
    }
    if (typecode == MasterTags.Language) {
      let Languageindex = this.Language.findIndex(r => r.MasterCode === id);
      this.Language[Languageindex].Checked = false;
    }
    if (typecode == MasterTags.LicensedAs) {
      let LicensedAsindex = this.LicensedAs.findIndex(r => r.MasterCode === id);
      this.LicensedAs[LicensedAsindex].Checked = false;
    }
    if (typecode == MasterTags.Scheduling) {
      let Schedulingindex = this.Scheduling.findIndex(r => r.MasterCode === id);
      this.Scheduling[Schedulingindex].Checked = false;
    }
    //remove firstname and LastName
    if (typecode == MasterTags.FirstName) {
      this.FirstName = "";
      this.MasterCodeParameter = {
        MasterCodes: this.CheckedMasterCodes,
        State: this.locationmodel.State,
        City: this.locationmodel.City,
        Zipcode: this.locationmodel.ZipCode,
        latitude: null,
        longitude: null,
        Days: days,
        Hours: hours,
        FirstName: this.FirstName == '' ? null : this.FirstName,
        LastName: this.LastName == '' ? null : this.LastName
      }
    }
    if (typecode == MasterTags.LastName) {
      this.LastName = "";
      this.MasterCodeParameter = {
        MasterCodes: this.CheckedMasterCodes,
        State: this.locationmodel.State,
        City: this.locationmodel.City,
        Zipcode: this.locationmodel.ZipCode,
        latitude: null,
        longitude: null,
        Days: days,
        Hours: hours,
        FirstName: this.FirstName == '' ? null : this.FirstName,
        LastName: this.LastName == '' ? null : this.LastName
      }
    }

    //

  }


  /*CloseFilter(){
  this.opensearchclass=false;   
  }*/
  opentab(typecode) {
    if (window.innerWidth <= 767)
      this.opensearchclass = true;
    if (typecode == MasterTags.Age) {
      this.ageMenu = !this.ageMenu;
    }
    if (typecode == MasterTags.CommonProblems) {
      this.CommonProblemsMenu = !this.CommonProblemsMenu;
    }
    if (typecode == MasterTags.UncommonProblems) {
      this.UncommonProblemsMenu = !this.UncommonProblemsMenu;
    }
    if (typecode == MasterTags.SocialProblems) {
      this.SocialProblemsMenu = !this.SocialProblemsMenu;
    }
    if (typecode == MasterTags.AvailiabilityDay) {
      this.AvailiabilityDayMenu = !this.AvailiabilityDayMenu;
    }
    if (typecode == MasterTags.AvailiabilityHours) {
      this.AvailiabilityHoursMenu = !this.AvailiabilityHoursMenu;
    }
    if (typecode == MasterTags.CashOnly) {
      this.CashOnlyMenu = !this.CashOnlyMenu;
    }
    if (typecode == MasterTags.Gender) {
      this.GenderMenu = !this.GenderMenu;
    }
    if (typecode == MasterTags.LengthOfAppointment) {
      this.LengthOfAppointmentMenu = !this.LengthOfAppointmentMenu;
    }
    if (typecode == MasterTags.Skills) {
      this.SkillsMenu = !this.SkillsMenu;
    }
    if (typecode == MasterTags.TypeOfService) {
      this.TypeOfServiceMenu = !this.TypeOfServiceMenu;
    }
    if (typecode == MasterTags.Urgency) {
      this.UrgencyMenu = !this.UrgencyMenu;
    }
    if (typecode == MasterTags.Insurance) {
      this.InsuranceMenu = !this.InsuranceMenu;
    }
    if (typecode == MasterTags.Language) {
      this.LanguageMenu = !this.LanguageMenu;
    }
    if (typecode == MasterTags.LicensedAs) {
      this.LicensedAsMenu = !this.LicensedAsMenu;
    }
    if (typecode == MasterTags.Scheduling) {
      this.SchedulingMenu = !this.SchedulingMenu;
    }
    if (typecode == MasterTags.State || typecode == MasterTags.City || typecode == MasterTags.Zip) {
      this.LocationMenu = !this.LocationMenu;
    }
  }
  GetSearchedproviders(mastercodedata) {
    this.spinnerService.show();
    this.ConsumerService.ProviderList(this.setting.getBaseUrl() + 'SearchPage/ProviderList', mastercodedata).subscribe(response => {
      this.pagelength = response.data.ProviderListModel.length == 0 ? false : true;
      this.ProviderListResult.length = 0;
      response.data.ProviderListModel.forEach(element => {
        this.ProviderListData = response.data.ProviderListModel;
        // this.spinnerService.hide();
        this.ProviderListResult.push({

          Id: element.Id,
          Name: element.Name,
          Tags: element.Tags,
          Gender: element.Gender,
          degreename: element.degreename,
          providerImage: element.providerImage == null ? this.setting.getImageUrl() + "/dummyimage.png" : this.setting.getImageUrl() + "/" + element.providerImage,
          About: element.About,
          Postnominalletters: element.Postnominalletters,
          URL: element.URL,
          BriefDescription: element.BriefDescription
        });
        //this.ProviderListResult=this.ProviderListResult 

        //pagination to page 1 after checkbox change
        this.p = 1;
        //end
      })
      this.shuffleArray(this.ProviderListResult);
      // console.log(this.ProviderListResult)
    });

    //this.spinnerService.hide();
  }
  Getsearchdata() {
    this.spinnerService.show();
    this.ConsumerService.SearchData(this.setting.getBaseUrl() + 'SearchPage/SearchData').subscribe(response => {
      response.data.MasterData.forEach(element => {
        this.SearchTagseData = response.data.MasterData;
        this.SearchTagResult.push({
          TypeCode: element.TypeCode,
          TypeName: element.TypeName,
          MasterName: element.MasterName,
          MasterCode: element.MasterCode,
          Checked: false
        })

        if (element.TypeCode == MasterTags.Problems) {
          this.ProblemList.push(element);
        }
        if (element.TypeCode == MasterTags.Insurance) {
          this.Insurance.push(element);
        }
        if (element.TypeCode == MasterTags.Age) {
          this.Age.push(element);
        }
        // if (element.TypeCode == MasterTags.AvailiabilityDay) {
        //   this.AvailiabilityDay.push(element);
        // }
        // if (element.TypeCode == MasterTags.AvailiabilityHours) {
        //   this.AvailiabilityHours.push(element);
        // }
        if (element.TypeCode == MasterTags.CashOnly) {
          this.CashOnly.push(element);
        }
        if (element.TypeCode == MasterTags.Gender) {
          this.Gender.push(element);
        }
        if (element.TypeCode == MasterTags.LengthOfAppointment) {
          this.LengthOfAppointment.push(element);
        }
        if (element.TypeCode == MasterTags.Skills) {
          this.Skills.push(element);
        }
        if (element.TypeCode == MasterTags.TypeOfService) {
          this.TypeOfService.push(element);
        }
        if (element.TypeCode == MasterTags.Urgency) {
          this.Urgency.push(element);
        }
        if (element.TypeCode == MasterTags.CommonProblems) {
          this.CommonProblems.push(element);
        }
        if (element.TypeCode == MasterTags.UncommonProblems) {
          this.UncommonProblems.push(element);
        }
        if (element.TypeCode == MasterTags.SocialProblems) {
          this.SocialProblems.push(element);
        }
        if (element.TypeCode == MasterTags.Language) {
          this.Language.push(element);
        }
        if (element.TypeCode == MasterTags.LicensedAs) {
          this.LicensedAs.push(element);
        }
        if (element.TypeCode == MasterTags.Scheduling) {
          this.Scheduling.push(element);
        }
      })
      response.data.AvailabilityDays.forEach(element => {
        this.AvailiabilityDay.push({
          Id: element.Id,
          Days: element.Days,
          Checked: false
        })
      })
      response.data.AvailabilityHours.forEach(element => {
        this.AvailiabilityHours.push({
          Id: element.Id,
          Hours: element.Hours,
          Checked: false
        })
      })

    });
    //this.spinnerService.hide();
  }
  onPageChange(page: number) {
    this.p = page;
    window.scrollTo(0, 0);
  }
}
