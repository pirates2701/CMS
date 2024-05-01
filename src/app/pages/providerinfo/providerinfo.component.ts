import { Component, OnInit, ViewChild, NgZone, ElementRef } from '@angular/core';
import { ConsumerService } from '../../Services/ConsumerService';
import { AppSettingsService } from '../../Services/App-settings.Service';
import { AgmCoreModule, MapsAPILoader } from '@agm/core';
import { Router, ActivatedRoute } from '@angular/router';
import { SearchresultComponent } from '../searchresult/searchresult.component';
import { CommonService } from '../../Services/CommonService';
import { MasterTags } from '../../Enum/Enums';
import { DialogContentExample } from '../../components/Dialog/Dialog.Component';
import { BlogsResult, ProviderModelForGettingInfo } from '../../Models/ConsumerModel';
import { ProviderService } from '../../Services/Provider.Service';
import { SendToFriendDialogComponent } from '../../components/Dialog/send-to-friend-dialog/send-to-friend-dialog.component';
import { FormControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { ToastrService } from 'ngx-toastr';
import { ShareblogformComponent } from '../../components/shareblogform/shareblogform.component';
import { AdminService } from '../../Services/AdminService';
import { DomSanitizer } from '@angular/platform-browser';
import { SeoserviceService } from '../../Services/seoservice.service';
@Component({
  selector: 'app-providerinfo',
  templateUrl: './providerinfo.component.html',
  styleUrls: ['./providerinfo.component.scss']
})

export class ProviderinfoComponent implements OnInit {
  @ViewChild('verfiedInfoDialog') verifyDia: DialogContentExample;
  // @ViewChild('sendToFriend') sendToFriendDialog: SendToFriendDialogComponent;
  @ViewChild('TemplateShare') diagForgetPass: ShareblogformComponent;
  @ViewChild('sendToFriend') sendToFriendDialog: ShareblogformComponent;
  @ViewChild("searchmap")
  public searchElementRefMap: ElementRef;

  public searchMapControl = new FormControl();
  routers: string;
  lat: number;
  lng: number;
  zoom: number = 12;
  ProviderInfo: any = {};
  providerid: string;
  //providerId: any = "EC42FFBF-BA5E-4462-8C17-A8B3012C2F95";
  Speciality = [];
  Insurance = [];
  ReccData = [];
  InstituteName = [];
  SearchTagResult = [];
  Skills = [];
  CheckedCashOnly = [];
  BlogData: BlogsResult[];
  BlogsListResult = [];
  p: number;
  // declare var 
  $: any;
  hideProviderInfoForPrint: boolean;
  Experience1 = {};
  Experience2 = {};
  Experience3 = {};
  Experience4 = {};
  Education1 = {};
  Education2 = {};
  Education3 = {};
  CurrentLoginAvailiabilityDays: any[];
  CurrentLoginAvailiabilityHours = [];
  sendToForm: FormGroup;
  sendtofriendId: any;
  Id: any;
  LicensedAs = [];
  Problems = [];
  Telehealth = [];
  currentProviderVideo: any;
  IsAvailable: number = 0;
  NoOfWeeks: any;
  TypeOfAgeCatg = [];
  telehealthvalue = false;
  EduInfo = [];
  ExpInfo = [];
  label: string;
  currentProviderPdf: string;
  Pdfname: any;
  CurrentLoginSchedulling = [];
  ProviderModelForGettingInfo: ProviderModelForGettingInfo;
  checkedSchedule: any[];
  Scheduling = [];
  flag: boolean;
  public href: string = "";
  public link: string = "";
  PID = localStorage.getItem("ProviderInfoId");
  appointment: string;
  MinAvgFee: any = 0;
  MaxAvgFee: any = 0;
  SlidingScale: boolean;
  OutOfNetworkFA: boolean;
  CurrentCards = [];
  Pdfs = [];
  PublicEmail: string;
  IsLargeImage: boolean;
  bannerColour: string;
  facebookLink: string;
  twitterLink: string;
  linkedinLink: string;
  isProviderActive = true;
  constructor(private fb: FormBuilder, private providerService: ProviderService, private adminService: AdminService, private ConsumerService: ConsumerService, private setting: AppSettingsService, private route: ActivatedRoute, private commonservice: CommonService, private router: Router, private spinnerService: Ng4LoadingSpinnerService, private toastr: ToastrService, private mapsAPILoader: MapsAPILoader, private ngZone: NgZone, private _DomSanitizer: DomSanitizer,
    private seoserviceService: SeoserviceService) {
    debugger
    this.routers = router.url;
    this.spinnerService.show();
    debugger
    this.ProviderModelForGettingInfo = {
      Id: null,
      URL: null
    }
    // this.ProviderModelForGettingInfo.Id = localStorage.getItem("ProviderInfoId")
    // if(this.ProviderModelForGettingInfo.Id==null){

    this.route.queryParams.subscribe(params => {
      this.ProviderModelForGettingInfo.Id = "00000000-0000-0000-0000-000000000000";
      debugger
      this.ProviderModelForGettingInfo.URL = this.route.snapshot.params.Id;
    });
    // }
    this.ConsumerService.GetProviderInfo(this.setting.getBaseUrl() + 'ConsumerHome/GetPrvidersInfo', this.ProviderModelForGettingInfo).subscribe(response => {
      debugger
      if (response.data.ProviderFulInformation == null) {
        this.isProviderActive = false;
        this.spinnerService.hide();
        this.router.navigate(['/home']);
        return;
      }
      this.ProviderInfo = response.data.ProviderFulInformation[0];

      let pageTitle = this.ProviderInfo.FirstName + ' ' + this.ProviderInfo.LastName + ', ' + this.ProviderInfo.Postnominalletters + ', ' + this.ProviderInfo.LicensedAs + ', ' + this.ProviderInfo.City1 + ', ' + this.ProviderInfo.StateName + ', ' + this.ProviderInfo.Zip1 + ' | Oregon Therapy Options';
      let metaDescription = this.ProviderInfo.FirstName + '' + this.ProviderInfo.LastName + ', ' + this.ProviderInfo.Postnominalletters + ', ' + this.ProviderInfo.LicensedAs + ', offers counseling & therapy services with an online video system to some patients where it can be helpful. Call me to discuss' + ' ' + this.ProviderInfo.PhoneNumber1;

      this.facebookLink = this.ProviderInfo.FacebookLink == null || this.ProviderInfo.FacebookLink == "" ? 'https://www.facebook.com/' : this.ProviderInfo.FacebookLink;
      this.twitterLink = this.ProviderInfo.TwitterLink == null || this.ProviderInfo.TwitterLink == "" ? 'https://www.twitter.com/' : this.ProviderInfo.TwitterLink;
      this.linkedinLink = this.ProviderInfo.LinkedinLink == null || this.ProviderInfo.LinkedinLink == "" ? 'https://www.linkedin.com/' : this.ProviderInfo.LinkedinLink;
      this.seoserviceService.setPageTitle(pageTitle);
      this.seoserviceService.updateDescription(metaDescription);
      if (this.ProviderInfo) {
        if (response.data.ProviderFulInformation[0].VideoPath != null && response.data.ProviderFulInformation[0].VideoPath != "") {
          //this.currentProviderVideo= this.setting.getImageUrl() + "/" + response.data.ProviderFulInformation[0].VideoPath;
          this.currentProviderVideo = this._DomSanitizer.bypassSecurityTrustHtml(response.data.ProviderFulInformation[0].VideoPath);
        } else {
          this.currentProviderVideo = null;
        }
        // this.currentProviderVideo= this.setting.getImageUrl() + "/" + response.data.ProviderFulInformation[0].VideoPath;
        this.EduInfo = response.data.GetProviderEducationModel;
        this.ExpInfo = response.data.ProviderExperienceModel;
        this.ProviderInfo.PhotoPath = this.setting.getImageUrl() + "/" + response.data.ProviderFulInformation[0].PhotoPath;
        this.currentProviderPdf = this.setting.getImageUrl() + "/" + response.data.ProviderFulInformation[0].PdfPath;
        this.Pdfs = response.data.Pdflist;
        if (response.data.ProviderFulInformation[0].PdfPath != null) {
          this.Pdfname = response.data.ProviderFulInformation[0].Pdfname;
        }
        else {
          this.Pdfname = "Pdf";
        }
        if (response.data.ProviderFulInformation[0] != null) {
          this.MinAvgFee = response.data.ProviderFulInformation[0].MinAvgFee;
          this.MaxAvgFee = response.data.ProviderFulInformation[0].MaxAvgFee;
          this.SlidingScale = response.data.ProviderFulInformation[0].SlidingScale;
          this.OutOfNetworkFA = response.data.ProviderFulInformation[0].OutOfNetworkFA;
          this.PublicEmail = response.data.ProviderFulInformation[0].PublicEmail;
          this.IsLargeImage = response.data.ProviderFulInformation[0].IsLargeImage;
          this.bannerColour = response.data.ProviderFulInformation[0].BannerColour;
        }
        this.lng = parseFloat(this.ProviderInfo.Longitude);
        this.lat = parseFloat(this.ProviderInfo.Latitude);
        this.label = this.ProviderInfo.Address1 + ' ' + this.ProviderInfo.City1 + ' ' + this.ProviderInfo.StateName;
        this.IsAvailable = this.ProviderInfo.IsAvailable;

        if (response.data.ProviderFulInformation[0].NoOfWeeks == 11) {
          this.NoOfWeeks = "more than 10";
        }
        else {
          this.NoOfWeeks = this.ProviderInfo.NoOfWeeks;
        }
      }
      if (response.data.ProviderFulInformation) {
        response.data.ProviderFulInformation.forEach(element => {

          this.ReccData = response.data.ProviderFulInformation;
          this.SearchTagResult.push({
            TypeCode: element.TypeCode,
            TypeName: element.TypeName,
            MasterName: element.MasterName,
            MasterCode: element.MasterCode,
          });
          if (element.TypeCode == MasterTags.Speciality) {
            this.Speciality.push(element);

          }
          if (element.TypeCode == MasterTags.Insurance) {
            this.Insurance.push(element);
          }
          if (element.TypeCode == MasterTags.Skills) {
            this.Skills.push(element);
          }
          if (element.TypeCode == MasterTags.LicensedAs) {
            this.LicensedAs.push(element);
          }
          if (element.TypeCode == MasterTags.CommonProblems || element.TypeCode == MasterTags.UncommonProblems || element.TypeCode == MasterTags.SocialProblems) {
            this.Problems.push(element);
          }
          if (element.TypeCode == MasterTags.Telehealth) {
            this.Telehealth.push(element);
            this.telehealthvalue = true;
          }
          if (element.TypeCode == MasterTags.Age) {
            this.TypeOfAgeCatg.push(element);
          }
          if (element.TypeCode == MasterTags.Scheduling) {
            this.CurrentLoginSchedulling.push(element);
          }
          if (element.TypeCode == MasterTags.CashOnly) {
            this.CheckedCashOnly.push(element);
          }
          if (element.TypeCode == MasterTags.Cards) {
            this.CurrentCards.push(element);
          }
          this.InstituteName.push(element);


        });
        response.data.BlogData.forEach(element => {
          this.BlogData = response.data.BlogData;
          this.BlogsListResult.push(
            {
              Name: element.Name,
              degreename: element.degreename,
              PostedDate: element.PostedDate,
              Title: element.Title,
              Description: element.Description,
              ImagePath: this.setting.getImageUrl() + "/" + element.ImagePath,
              Id: element.Id,
              providerImage: this.setting.getImageUrl() + "/" + element.providerImage,
              ProviderUrl: this.setting.webUrl() + "providerinfo" + "/" + element.URL,
              emptyImage: element.ImagePath == null ? true : false
            }

          )
        });
      }
      this.checkedSchedule = [];
      this.flag = false;
      this.Scheduling.forEach(item => {
        var checked = this.CurrentLoginSchedulling.findIndex(x => x.MasterCode == item.MasterCode);
        this.checkedSchedule.push({
          MasterCode: item.MasterCode,
          MasterName: item.MasterName,
          TypeCode: item.TypeCode,
          TypeName: item.TypeName,
          Status: checked != -1 ? "Checked" : "Unchecked"
        })
      });
      this.CurrentLoginSchedulling.forEach(item => {
        if (item.MasterCode == 450 || item.MasterCode == 453 || item.MasterCode == 454 || item.MasterCode == 586) {
          this.flag = true;
        }
      });
      this.spinnerService.hide();
    });
    this.providerService.GetProviderDetails(this.setting.getBaseUrl() + 'GetCurrentLoginProviderEducationExperience?providerUserId=' + localStorage.getItem("ProviderInfoId")).subscribe(response => {
      this.Experience1 = response.data.ProviderExperienceModel[0];
      this.Experience2 = response.data.ProviderExperienceModel[1];
      this.Experience3 = response.data.ProviderExperienceModel[2];
      this.Experience4 = response.data.ProviderExperienceModel[3];

      this.Education1 = response.data.ProviderEducationModel[0];
      this.Education2 = response.data.ProviderEducationModel[1];
      this.Education3 = response.data.ProviderEducationModel[2];

      // this.createEducExpForm();
      // response.data.ProviderExperienceModel.forEach(element => {
      //   this.PastRole.push(element.PastRole);
      //   this.PastMedicalOrg.push(element.PastMedicalOrganisation);
      //   this.StartYearEdu.push(element.StartYear);
      //   this.EndYearExp.push(element.EndYear);
      //   this.Description.push(element.Description);
      // });
      // response.data.ProviderEducationModel.forEach(element => {
      //   this.DegreeName.push(element.DegreeName);
      //   this.InstituteName.push(element.InstituteName);
      //   this.StartYearEdu.push(element.StartYearEdu);
      //   this.EndYearEdu.push(element.EndYearEducation);
      //   //this.QualificationCategory.push(element.QualificationCategoryId);
      // });
    });
    this.providerService.GetCurrentloginProviderHoursDays(this.setting.getBaseUrl() + 'GetAvailableDaysHoursForInfo?providerUserId=' + localStorage.getItem("ProviderInfoId")).subscribe(response => {
      this.CurrentLoginAvailiabilityDays = [];
      response.data.ManageHoursDaysViewModel.forEach(element => {
        if (this.CurrentLoginAvailiabilityDays.length > 0) {
          let c = 0;
          this.CurrentLoginAvailiabilityDays.forEach(item => {
            if (item.DaysId == element.AvailabilityDaysId)
              c++;
          })
          // var item = this.CurrentLoginAvailiabilityDays.findIndex(x => x.AvailabilityDaysId == element.AvailabilityDaysId);          
          if (c == 0) {
            this.CurrentLoginAvailiabilityDays.push({
              DaysId: element.AvailabilityDaysId,
              Days: element.Days
            });
          }
        }
        else {
          this.CurrentLoginAvailiabilityDays.push({
            DaysId: element.AvailabilityDaysId,
            Days: element.Days
          });
        }
        this.CurrentLoginAvailiabilityHours.push({
          HoursId: element.AvailabilityHoursId,
          Hours: element.Hours,
          DaysId: element.AvailabilityDaysId
        });
      });
    });
    this.initialize();
    this.Get();

  }


  ngOnInit() {


    this.createLinkForCanonicalURL();
    //this.setCurrentPosition();

    //load Places Autocomplete
    this.mapsAPILoader.load().then(() => {


      debugger
      if (this.searchElementRefMap !== undefined) {
        let autocomplete = new google.maps.places.Autocomplete(this.searchElementRefMap.nativeElement, {
          types: ["address"]
        });
        autocomplete.addListener("place_changed", () => {
          this.ngZone.run(() => {
            //get the place result
            let place: google.maps.places.PlaceResult = autocomplete.getPlace();

            //verify result
            if (place.geometry === undefined || place.geometry === null) {
              return;
            }

            //set latitude, longitude and zoom
            this.lat = place.geometry.location.lat();
            this.lng = place.geometry.location.lng();
            this.zoom = 3;
          });
        });
      }
    });


  }

  createLinkForCanonicalURL() {
    this.seoserviceService.createLinkForCanonicalURL();
  }

  openverified() {
    this.verifyDia.openDialog();
  }
  Url(Link, event) {
    //this.router.navigate([Link]);
    //event.stopPropagation();
    window.open(Link, "_blank");
  }
  printpage() {
    let printContents, popupWin;
    printContents = document.getElementById('printinfopage').innerHTML;
    popupWin = window.open('', '_blank', '');
    popupWin.document.open();
    popupWin.document.write(`
          <html>
            <head>
              <title></title>
              <style>
              //........Customized style.......
              </style>
            </head>
        <body onload="window.print();window.close()">${printContents}</body>
          </html>`
    );
    popupWin.document.close();
    // window.stop();
  }
  SimplyBookAppointment() {
    localStorage.setItem("CodeInj", this.appointment);
    //var AppointmentUrl=window.location.origin+'/#/SimplyBookAppointment';
    var AppointmentUrl = this.appointment;
    window.open(AppointmentUrl, "_blank");
  }
  Get() {
    this.adminService.GetAppointment(this.setting.getBaseUrl() + 'AdminUser/GetAppointment?ProviderUserID=' + this.PID).subscribe(response => {

      if (response.Boolean = true) {
        this.appointment = response.data.AppointmentCode;
        var iframeSrc = "https://app.acuityscheduling.com/schedule.php?owner=14075985&calendarID=" + this.appointment;
        localStorage.setItem("CalenderID", this.appointment);
        //localStorage.setItem("CalenderID",iframeSrc);
        // this.spinnerService.hide();
      }
      else {
        // this.spinnerService.hide();
        this.toastr.error('Something went wrong');
      }
    });
  }
  FullBlog(id, Title) {
    var DashTitle = Title.replace(/\s/g, "-");
    localStorage.setItem("BlogId", id);
    this.router.navigate(['/blogdetail/' + id + '/' + DashTitle]);

  }
  openSendToFriendDiag() {
    this.sendToFriendDialog.openSendToFriendDialog();
  }
  initialize() {
    this.sendToForm = this.fb.group({
      email: ['', Validators.required]
    });
  }
  // sendEmail() {
  //   if (this.sendToForm.status == "VALID") {

  //   }
  // }
  Share(id) {
    this.href = window.location.href;
    localStorage.setItem("BlogId", id);
    this.link = this.href + "/" + id;

    this.diagForgetPass.openDialog(id);
    //this.sendToFriendDialog.openDialog(id);

  }

  // SendEmail() {
  //   this.spinnerService.show();
  //    debugger;
  // this.sendtofriendId=this.sendToForm.value.email;
  //   this.Id=localStorage.getItem("ProviderInfoId")
  //   this.ConsumerService.SendToFriendEmail(this.setting.getBaseUrl() + 'ConsumerHome/SendToFriendEmail?Email='+this.sendtofriendId+'&Id='+this.ProviderModelForGettingInfo.URL
  //   ).subscribe(data => {
  //     if (data.StatusCode == 200) {
  //       this.spinnerService.hide();
  //       //this.link=this.href+"/"+this.BlogId
  //       this.toastr.success("Email Sent");
  //       this.sendToFriendDialog.onNoClick();
  //     }
  //     else{
  //       this.toastr.error("Error occured");
  //       this.spinnerService.hide();
  //     }
  //   })
  // }
  ClosesendToFriend() {
    this.sendToFriendDialog.onNoClick();
  }
  CloseVerified() {
    this.verifyDia.onNoClick();
  }

  private setCurrentPosition() {

    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition((position) => {
        this.lat = position.coords.latitude;
        this.lng = position.coords.longitude;
        this.zoom = 3;

      });
    }
  }
}
