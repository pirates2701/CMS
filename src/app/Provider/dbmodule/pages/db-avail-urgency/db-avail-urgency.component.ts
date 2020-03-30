import { Component, OnInit } from '@angular/core';
import { ProviderService } from '../../../../Services/Provider.Service';
import { ToastrService } from 'ngx-toastr';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { ConsumerService } from '../../../../Services/ConsumerService';
import { AppSettingsService } from '../../../../Services/App-settings.Service';
import { AuthenticationService } from '../../../../Services/Authentication.Service';
import { FormBuilder } from '@angular/forms';
import { MasterTags } from '../../../../Enum/Enums';
import { element } from 'protractor';
import { ProviderTag, ProviderInformation, ManageHoursDaysViewModel } from '../../../../Models/Provider/ProviderModel';
import * as _ from 'underscore';

@Component({
  selector: 'app-db-avail-urgency',
  templateUrl: './db-avail-urgency.component.html',
  styleUrls: ['./db-avail-urgency.component.scss']
})
export class DbAvailUrgencyComponent implements OnInit {
  providerUserId = localStorage.getItem("providerUserId");
  MasterTagResult = [];
  Urgency = [];
  CashOnly = [];
  Telehealth = [];
  Scheduling = [];
  AvailiabilityDay = [];
  AvailiabilityHours = [];
  CurrentLoginUrgency = [];
  CurrentLoginTelehealth = [];
  CurrentLoginSchedulling = [];
  CurrentLoginUrgencyCode = [];
  CurrentLoginSchedullingCode = [];
  AvailiabilityHoursChangeCheckbox = [];
  AvailiabilityDaysChangeCheckbox = [];
  ScheduleChangeCheckbox = [];
  UrgencyChangeCheckbox = [];
  TelehealthChangeCheckbox = [];
  __PushAllTagsInObject: ProviderTag[];
  __AllMasterCode: any = [];
  __AllTypeCode: any = [];
  CurrentLoginAvailiabilityDays = [];
  CurrentLoginAvailiabilityHours = [];
  providerModel: ProviderInformation;
  __PushAllHoursDays: ManageHoursDaysViewModel[];
  checkedUrgency = [];
  checkedTelehealth = [];
  CheckedDays: any[];
  CheckedHours: any[];
  checkedSchedule: any[];
  DeletedAvailiabilityDays = [];
  DeletedAvailiabilityHours = [];
  DeletedSchedule = [];
  DeletedTelehealth = [];
  DeletedUrgency = [];
  __PushDeleteAllHoursDays: ManageHoursDaysViewModel[];
  __PushDeleteTagsInObject: ProviderTag[];
  deletetags = [];
  addtags = [];
  TypeOfAgeCatg = [];
  CurrentLoginTypeOfAgeCatg = [];
  CurrentLoginTypeOfAgeCatgCode = [];
  CheckedAge: any[];
  DeletedAge = [];
  CurrentLoginCashOnly = [];
  CheckedCashOnly = [];
  finalArray = [];
  flag: boolean = false;
  constructor(private providerService: ProviderService, private toasterService: ToastrService, private spinnerService: Ng4LoadingSpinnerService, private consumerService: ConsumerService, private appSettingService: AppSettingsService, private authenticationService: AuthenticationService, private formBuilder: FormBuilder) {
    // this.initialize();
    //urgency
    debugger;
    this.spinnerService.show();
    this.providerService.GetProviderDetails(this.appSettingService.getBaseUrl() + 'GetCurrentLoginProviderDetails?providerUserId=' + this.providerUserId).subscribe(response => {
      response.data.CurrentLoginProviderViewModel.forEach(element => {
        if (element.TypeCode == MasterTags.Urgency) {
          this.CurrentLoginUrgency.push(element);
        }
        if (element.TypeCode == MasterTags.Telehealth) {
          this.CurrentLoginTelehealth.push(element);
        }
        if (element.TypeCode == MasterTags.Scheduling) {
          this.CurrentLoginSchedulling.push(element);
        }
        if (element.TypeCode == MasterTags.Age) {
          this.CurrentLoginTypeOfAgeCatg.push(element);
        }
        if (element.TypeCode == MasterTags.CashOnly) {
          this.CurrentLoginCashOnly.push(element);
        }
        //#region "Checked Urgency Checkboxes"

        //#endregion

      });

      this.consumerService.MasterTagList(this.appSettingService.getBaseUrl() + 'GetMasterTagForProvSignup').subscribe(response => {
        this.Urgency = [];
        this.Telehealth = [];
        this.Scheduling = [];
        this.TypeOfAgeCatg = [];
        this.CashOnly = [];
        response.data.MasterData.forEach(element => {
          this.MasterTagResult.push({
            TypeCode: element.TypeCode,
            TypeName: element.TypeName,
            MasterName: element.MasterName,
            MasterCode: element.MasterCode
          });
          if (element.TypeCode == MasterTags.Urgency) {
            this.Urgency.push(element);
          }
          if (element.TypeCode == MasterTags.Telehealth) {
            this.Telehealth.push(element);
          }
          if (element.TypeCode == MasterTags.Scheduling) {
            this.Scheduling.push(element);
          }
          if (element.TypeCode == MasterTags.Age) {
            this.TypeOfAgeCatg.push(element);
          }
          if (element.TypeCode == MasterTags.CashOnly) {
            this.CashOnly.push(element);
          }
          this.spinnerService.hide();
        });

        this.checkedUrgency = [];
        this.Urgency.forEach(item => {
          var checked = this.CurrentLoginUrgency.findIndex(x => x.MasterCode == item.MasterCode);
          this.checkedUrgency.push({
            MasterCode: item.MasterCode,
            MasterName: item.MasterName,
            TypeCode: item.TypeCode,
            TypeName: item.TypeName,
            Status: checked != -1 ? "Checked" : "Unchecked"
          });
        });
        this.checkedTelehealth = [];
        this.Telehealth.forEach(item => {
          var checked = this.CurrentLoginTelehealth.findIndex(x => x.MasterCode == item.MasterCode);
          this.checkedTelehealth.push({
            MasterCode: item.MasterCode,
            MasterName: item.MasterName,
            TypeCode: item.TypeCode,
            TypeName: item.TypeName,
            Status: checked != -1 ? "Checked" : "Unchecked"
          })
        });
        this.checkedSchedule = [];
        //this.flag=false;
        this.Scheduling.forEach(item => {
          var checked = this.CurrentLoginSchedulling.findIndex(x => x.MasterCode == item.MasterCode);
          this.checkedSchedule.push({
            MasterCode: item.MasterCode,
            MasterName: item.MasterName,
            TypeCode: item.TypeCode,
            TypeName: item.TypeName,
            Status: checked != -1 ? "Checked" : "Unchecked",
            flag: item.MasterCode == 454 || item.MasterCode == 450 || item.MasterCode == 453 ? true : false
          })
        });
        // this.checkedSchedule.forEach(item => {
        //   debugger
        //   if(item.MasterCode==454||item.MasterCode==450||item.MasterCode==453){

        //       this.flag=true;

        //   }
        // });
        // this.CheckedAge = [];
        // this.TypeOfAgeCatg.forEach(item => {
        //   var checked = this.CurrentLoginTypeOfAgeCatg.findIndex(x => x.MasterCode == item.MasterCode);
        //   this.CheckedAge.push({
        //     MasterCode: item.MasterCode,
        //     MasterName: item.MasterName,
        //     TypeCode: item.TypeCode,
        //     TypeName: item.TypeName,
        //     Status: checked != -1 ? "Checked" : "Unchecked"
        //   })
        // });
        this.CheckedCashOnly = [];
        this.CashOnly.forEach(item => {
          var checked = this.CurrentLoginCashOnly.findIndex(x => x.MasterCode == item.MasterCode);
          this.CheckedCashOnly.push({
            MasterCode: item.MasterCode,
            MasterName: item.MasterName,
            TypeCode: item.TypeCode,
            TypeName: item.TypeName,
            Status: checked != -1 ? "Checked" : "Unchecked"
          })
        });
      });

      this.CurrentLoginUrgency.forEach(element => {
        this.UrgencyChangeCheckbox.push({
          MasterCode: element.MasterCode,
          MasterName: element.MasterName,
          TypeCode: element.TypeCode,
          TypeName: element.TypeName,
          Status: "Checked"
        });
      });
      this.CurrentLoginTelehealth.forEach(element => {
        this.TelehealthChangeCheckbox.push({
          MasterCode: element.MasterCode,
          MasterName: element.MasterName,
          TypeCode: element.TypeCode,
          TypeName: element.TypeName,
          Status: "Checked"
        })
      })
      this.CurrentLoginSchedulling.forEach(element => {
        this.ScheduleChangeCheckbox.push({
          MasterCode: element.MasterCode,
          MasterName: element.MasterName,
          TypeCode: element.TypeCode,
          TypeName: element.TypeName,
          Status: "Checked"
        });
      });
      this.CurrentLoginTypeOfAgeCatg.forEach(element => {
        this.ScheduleChangeCheckbox.push({
          MasterCode: element.MasterCode,
          MasterName: element.MasterName,
          TypeCode: element.TypeCode,
          TypeName: element.TypeName,
          Status: "Checked"
        });
      });
      this.CurrentLoginCashOnly.forEach(element => {
        this.ScheduleChangeCheckbox.push({
          MasterCode: element.MasterCode,
          MasterName: element.MasterName,
          TypeCode: element.TypeCode,
          TypeName: element.TypeName,
          Status: "Checked"
        });
      });
    });

    this.providerService.GetAvailabilityHoursDays(this.appSettingService.getBaseUrl() + 'GetAvaibilityHoursDays').subscribe(response => {
      response.data.AvailabilityDaysViewModel.forEach(element => {
        this.AvailiabilityDay.push(element);
      });;
      response.data.AvailabilityHoursViewModel.forEach(element => {
        this.AvailiabilityHours.push(element);
      });
      this.providerService.GetCurrentloginProviderHoursDays(this.appSettingService.getBaseUrl() + 'GetCurrentLoginUserAvailabilityHoursDays?providerUserId=' + this.providerUserId).subscribe(response => {

        response.data.ManageHoursDaysViewModel.forEach(element => {

          this.CurrentLoginAvailiabilityDays.push(element.AvailabilityDaysId);
          this.CurrentLoginAvailiabilityHours.push(element.AvailabilityHoursId);
          this.CurrentLoginAvailiabilityDays.forEach(element => {
            this.AvailiabilityDaysChangeCheckbox.push({
              Id: element
            })
          });
          // this.CurrentLoginAvailiabilityDays.forEach(element => {
          //   this.AvailiabilityHoursChangeCheckbox.push({
          //     Id: element
          //   })
          // });
        });
        this.CheckedDays = [];
        this.CheckedHours = [];
        this.AvailiabilityDay.forEach(element => {
          var checked = response.data.ManageHoursDaysViewModel.findIndex(x => x.AvailabilityDaysId == element.Id);
          this.CheckedDays.push({
            Days: element.Days,
            Id: element.Id,
            Status: checked == -1 ? "UnChecked" : "Checked"
          });
        });
        this.AvailiabilityDay.forEach(day => {
          this.AvailiabilityHours.forEach(element => {
            var checked = response.data.ManageHoursDaysViewModel.findIndex(x => x.AvailabilityHoursId == element.Id && day.Id == x.AvailabilityDaysId);
            if (this.CheckedHours.findIndex(x => x.day == day.Days && x.Id == element.Id) < 0) {
              this.CheckedHours.push({
                Hours: element.Hours,
                Id: element.Id,
                day: day.Days,
                dayId: day.Id,
                Status: checked == -1 ? "UnChecked" : "Checked"
              });
            }

          });

        });



        var finaltempArray = _.chunk(this.CheckedHours, 4);
        this.finalArray = [];
        finaltempArray.forEach(element => {
          this.finalArray.push({ Days: element[0].day, Id: element[0].dayId, HoursInfo: element })
        });

      });
    });
    //   setTimeout(() => {
    //     this.spinnerService.hide();
    // }, 8000);
    //this.spinnerService.hide();
  }

  OnToggleAvailableHrs(event, day, hour) {
    if (event.checked == true) {
      var record = this.AvailiabilityDaysChangeCheckbox.filter(x => x.Id == day.Id)
      if (record.length == 0) {
        this.AvailiabilityDaysChangeCheckbox.push(day);
      }
      if (this.AvailiabilityHoursChangeCheckbox.length == 0) {
        this.AvailiabilityHoursChangeCheckbox.push(
          {
            CreatedById: hour.CreatedById,
            CreatedDate: hour.CreatedDate,
            Hours: hour.Hours,
            Id: hour.Id,
            IsDeleted: hour.IsDeleted,
            DayId: day.Id
          });
      }
      else {
        // this.AvailiabilityHoursChangeCheckbox.forEach(element => {
        //   if(element.Id!=hour.Id && (element.DayId!=day.Id || element.DayId==day.Id)){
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
        //   }
        // });
      }


      if (this.DeletedAvailiabilityDays.includes(day)) {
        let indexday = this.DeletedAvailiabilityDays.indexOf(day);
        this.DeletedAvailiabilityDays.splice(indexday, 1);
      }
      if (this.DeletedAvailiabilityHours.includes(hour)) {
        let indexhour = this.DeletedAvailiabilityHours.indexOf(hour);
        this.DeletedAvailiabilityHours.splice(indexhour, 1);
      }
      // this.AvailiabilityHoursChangeCheckbox.push(hour);
    }
    else {
      var deleterecord = this.DeletedAvailiabilityDays.filter(x => x.Id == day.Id)
      if (deleterecord.length == 0) {
        this.DeletedAvailiabilityDays.push(day);
      }
      this.DeletedAvailiabilityHours.push(
        {
          CreatedById: hour.CreatedById,
          CreatedDate: hour.CreatedDate,
          Hours: hour.Hours,
          Id: hour.Id,
          IsDeleted: hour.IsDeleted,
          DayId: day.Id
        }
      );
      if (this.AvailiabilityHoursChangeCheckbox.includes(day) || this.AvailiabilityHoursChangeCheckbox.includes(hour)) {
        let indexday = this.AvailiabilityHoursChangeCheckbox.indexOf(day);
        let indexhour = this.AvailiabilityHoursChangeCheckbox.indexOf(hour);

        this.AvailiabilityDaysChangeCheckbox.splice(indexday, 1);
        this.AvailiabilityHoursChangeCheckbox.splice(indexhour, 1);
      }
    }

  }
  OnToggleTag(event) {
    debugger;
    if (event.checked == true) {
      this.addtags.push(event.source.value);
      if (this.deletetags.includes(event.source.value)) {
        let index = this.deletetags.indexOf(event.source.value);
        this.deletetags.splice(index, 1);

      }
    }
    else {

      const i = this.addtags.findIndex(x => x == event.source.value);
      this.addtags.splice(i, 1);

      this.deletetags.push(event.source.value);
      if (this.addtags.includes(event.source.value)) {
        let index = this.addtags.indexOf(event.source.value);
        this.deletetags.splice(index, 1);
      }
    }
  }

  ngOnInit() {
    this.AvailiabilityHoursChangeCheckbox = [];
  }
  ngAfterViewInit() {
  }
  initialize() {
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
  UpdateSchUrgDaysHours() {
    this.spinnerService.show();
    this.initialize();
    this.providerModel.ProviderTag = [];
    this.__PushAllTagsInObject = [];
    this.__PushAllHoursDays = [];
    this.__PushDeleteAllHoursDays = [];
    this.__PushDeleteTagsInObject = [];
    this.addtags.forEach(element => {
      this.__PushAllTagsInObject.push({
        TypeCode: element.TypeCode,
        MasterCode: element.MasterCode
      });
    });
    if (this.__PushAllTagsInObject != undefined) {
      this.__PushAllTagsInObject.forEach(element => {
        this.__AllMasterCode.push(element.MasterCode);
        this.__AllTypeCode.push(element.TypeCode);
      })
    }
    //delete tags
    this.deletetags.forEach(element => {
      this.__PushDeleteTagsInObject.push({
        TypeCode: element.TypeCode,
        MasterCode: element.MasterCode
      });
    });
    if (this.__PushDeleteTagsInObject != undefined) {
      this.__PushDeleteTagsInObject.forEach(element => {
        this.__AllMasterCode.push(element.MasterCode);
        this.__AllTypeCode.push(element.TypeCode);
      })
    }
    // for (var i = 0; i < this.AvailiabilityDaysChangeCheckbox.length; i++) {
    for (var j = 0; j < this.AvailiabilityHoursChangeCheckbox.length; j++) {
      // if (this.AvailiabilityHoursChangeCheckbox[j].DayId == this.AvailiabilityDaysChangeCheckbox[i].Id)

      this.__PushAllHoursDays.push({
        AvailabilityHoursId: this.AvailiabilityHoursChangeCheckbox[j].Id,
        AvailabilityDaysId: this.AvailiabilityHoursChangeCheckbox[j].DayId
      });
    }
    // }
    // }
    for (var i = 0; i < this.DeletedAvailiabilityDays.length; i++) {
      for (var j = 0; j < this.DeletedAvailiabilityHours.length; j++) {
        if (this.DeletedAvailiabilityHours[j].DayId == this.DeletedAvailiabilityDays[i].Id)
          this.__PushDeleteAllHoursDays.push({
            AvailabilityHoursId: this.DeletedAvailiabilityHours[j].Id,
            AvailabilityDaysId: this.DeletedAvailiabilityDays[i].Id
          });
      }
    }
    this.providerModel.ProviderTag = this.__PushAllTagsInObject;
    this.providerModel.ManageHoursDaysViewModel = this.__PushAllHoursDays;
    this.providerModel.DeleteManageHoursDaysViewModel = this.__PushDeleteAllHoursDays;
    this.providerModel.ProviderUserId = this.providerUserId;
    this.providerModel.DeleteProviderTag = this.__PushDeleteTagsInObject;
    this.spinnerService.show();
    this.providerService.SaveUrgSchDaysHours(this.appSettingService.getBaseUrl() + 'SaveCurrentLoginUserUrgSchDaysHours', this.providerModel).subscribe(response => {

      if (response.Message = "Success") {
        this.spinnerService.hide();
        this.toasterService.success('Updated successfully.')
      }
      else {
        this.spinnerService.hide();
        this.toasterService.error('Something went wrong.')
      }
    });
  }
}
