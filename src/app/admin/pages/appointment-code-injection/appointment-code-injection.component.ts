import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AppSettingsService } from '../../../Services/App-settings.Service';
import { AdminService } from '../../../Services/AdminService';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { ToastrService } from 'ngx-toastr';
import { element } from 'protractor';
import { smallDialogComponent } from '../../../components/Dialog/small-dialog/small-dialog.component';
import { CodeInjectionModel } from '../../../Models/AdminModel';
import { Router } from '@angular/router';
@Component({
  selector: 'app-appointment-code-injection',
  templateUrl: './appointment-code-injection.component.html',
  styleUrls: ['./appointment-code-injection.component.scss']
})
export class AppointmentCodeInjectionComponent implements OnInit {
  appointmentForm: FormGroup;
  editForm: FormGroup;
  appointment: string;
  content: string;
  announcementList = [];
  announcementId: string;
  deleteAnnouncementId: string;
  editAnnouncementId: string;
  editTitle: string;
  editContent: string;
  ShowAdd=true;
  ShowUpdate=false;
  ProviderUserID=localStorage.getItem("PUserId");
  Name:string=localStorage.getItem("PName");
  CodeInjectionModel:CodeInjectionModel;
  @ViewChild('DeletePopUpAnnouncement') deleteAnn: smallDialogComponent;
  @ViewChild('EditPopUpAnnouncement') editAnn: smallDialogComponent;
  testcode='{"widget_type":"iframe","url":"https:\/\/oregontherapyoptions.simplybook.me","theme":"adacompliant","theme_settings":{"timeline_show_end_time":"0","hide_img_mode":"1"},"timeline":"flexible","datepicker":"top_calendar","is_rtl":false,"app_config":{"predefined":{"provider":"1","service":"1"}}}';
  constructor(private fb: FormBuilder, private appSettingService: AppSettingsService, private adminService: AdminService, private spinnerService: Ng4LoadingSpinnerService, private toasterService: ToastrService,private router: Router) { }

  ngOnInit() {
    this.intialize();
    this.Get();
  }
  intialize() {
    this.appointmentForm = this.fb.group({
      Appointment: ['', Validators.required],
      //about: ['', Validators.required]
    });
    this.editForm = this.fb.group({
      Appointment: ['', Validators.required],
      //content: ['', Validators.required]
    });
  }
  Get() {
    this.adminService.GetAppointment(this.appSettingService.getBaseUrl() + 'AdminUser/GetAppointment?ProviderUserID=' + this.ProviderUserID).subscribe(response => {
       
      if (response.Boolean = true) {
        // this.announcementList = response.data.AnnouncementViewModel;
        this.appointment=response.data.AppointmentCode;
        // response.data.AnnouncementViewModel.forEach(element => {
        //   this.announcementList.push({
        //     title: element.Title,
        //     content: element.Content,
        //     id: element.Id
        //   });
        // });
        this.spinnerService.hide();
      }
      else {
        this.spinnerService.hide();
        this.toasterService.error('Something went wrong');
      }
      this.CreateInjForm();
    });
  }
  CreateInjForm()
{
  this.appointmentForm = this.fb.group({
    Appointment:[this.appointment,''],
    // PlanType: [this.PlanInformation.PlanType, Validators.required],
  })
}
  addAnnouncement() {
     this.initalizeModel();
   
    if (this.appointmentForm.status == "VALID") {
      this.CodeInjectionModel.appointment=this.appointmentForm.value.Appointment;
      this.CodeInjectionModel.ProviderUserID =this.ProviderUserID;
      //this.content = this.appointmentForm.value.about;
      // this.adminService.AddAppointment(this.appSettingService.getBaseUrl() + 'AdminBlogs/AddAppointment?appointment=' + this.appointment+ '&id=' + this.ProviderUserID).subscribe(response => {
        this.adminService.AddAppointment(this.appSettingService.getBaseUrl() + 'AdminUser/AddAppointment' , this.CodeInjectionModel).subscribe(response => {
          if (response.StatusCode == 200) {
          this.spinnerService.hide();
          //this.announcementList=[];
          //this.Get();
           this.toasterService.success('Appointment Booking Code Added successfully');
           this.router.navigate(['admin/manageuser']);
        }
        else {
          this.spinnerService.hide();
          this.toasterService.error('Something went wrong');
        }
      }
        );
    }
  }
  deleteAnnouncement(event) {
    this.announcementId = event;
    this.deleteAnn.openDialog();
  }
  Clear()
{
  this.appointmentForm.reset();
  //this.announcementList=[];
}

initalizeModel() {
  this.CodeInjectionModel={
    ProviderUserID:null,
    appointment:null
  };
}

  // Yes() {
     
  //   this.deleteAnnouncementId = this.announcementId;
  //   this.adminService.DeleteAnnouncement(this.appSettingService.getBaseUrl() + 'AdminBlogs/DeleteAnnouncement?announcementId=' + this.deleteAnnouncementId).subscribe(response => {
  //     if (response.Boolean == true) {
         
  //       this.deleteAnn.onNoClick();
  //       this.announcementList=[];
  //       this.Get();
  //       this.toasterService.success("Deleted Successfully")
  //     }
  //     else
  //       this.toasterService.error("Something went wrong")
  //   });
  // }
  // No() {
  //   this.deleteAnn.onNoClick();
  // }
  // editAnnouncement(event) {
  //   this.announcementId = event;
  //   this.adminService.EditAnnouncement(this.appSettingService.getBaseUrl() + 'AdminBlogs/GetAnnouncementById?announcementId=' + this.announcementId).subscribe(response => {
  //     if (response.Boolean == true) {
  //       this.ShowAdd=false;
  //       this.ShowUpdate=true;
  //       this.appointmentForm = this.fb.group({
  //         addAnnouncement: [response.data.AnnouncementModel.Title, Validators.required],
  //         about: [response.data.AnnouncementModel.Content, Validators.required]
  //       });
  //     }
  //     else
  //       this.toasterService.error("Something went wrong")
  //   });
  // }
  // updateAnnouncement() {
  //   if (this.appointmentForm.status == "VALID") {
  //     this.editTitle =  this.appointmentForm.value.addAnnouncement;
  //     this.editContent = this.appointmentForm.value.about;
  //     this.editAnnouncementId = this.announcementId;
  //     this.adminService.UpdateAnnouncement(this.appSettingService.getBaseUrl() + 'AdminBlogs/UpdateAnnouncement?announcementId=' + this.editAnnouncementId + '&title=' + this.editTitle + '&content=' + this.editContent).subscribe(response => {
  //       if (response.Boolean == true) {
  //         this.ShowAdd=true;
  //         this.ShowUpdate=false;
  //         this.announcementList=[];
  //         this.Get();
  //         this.appointmentForm.reset();
  //         this.toasterService.success("Updated Successfully")
  //       }
  //       else
  //         this.toasterService.error("Something went wrong")
  //     });
  //   }
  // }
  clear()
  {
    this.appointmentForm.reset();
  }

}
