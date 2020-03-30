import { Component, OnInit, ViewChild } from '@angular/core';
import { ConsumerService } from '../../../../Services/ConsumerService';
import { AppSettingsService } from '../../../../Services/App-settings.Service';
import { Router, ActivatedRoute } from '@angular/router';
import { CommonService } from '../../../../Services/CommonService';
import { MasterTags } from '../../../../Enum/Enums';
import { BlogsResult } from '../../../../Models/ConsumerModel';
import { DbDialogComponent } from '../db-dialog/db-dialog.component';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
// import { SendToFriendDialogComponent } from '../../../../components/Dialog/send-to-friend-dialog/send-to-friend-dialog.component';
import { ToastrService } from 'ngx-toastr';
import { FormControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ProviderService } from '../../../../Services/Provider.Service';
import { ShareblogformComponent} from '../../../../components/shareblogform/shareblogform.component';
import { ProviderModelForGettingInfo } from '../../../../Models/ConsumerModel';
import { AdminService } from '../../../../Services/AdminService';
import { DomSanitizer } from '@angular/platform-browser';
@Component({
  selector: 'app-db-view-my-page',
  templateUrl: './db-view-my-page.component.html',
  styleUrls: ['./db-view-my-page.component.scss']
})
export class DbViewMyPageComponent implements OnInit {
  providerUserId = localStorage.getItem("providerUserId");
 @ViewChild('verfiedInfoDialog') verifyDia: DbDialogComponent;
//  @ViewChild('sendToFriend') sendToFriendDialog: SendToFriendDialogComponent;
  lat: number = 51.678418;
  lng: number = 7.809007;
  ProviderInfo: any = {};
  providerid: string;
  //providerId: any = "EC42FFBF-BA5E-4462-8C17-A8B3012C2F95";
  Speciality = [];
  Insurance = [];
  ReccData = [];
  InstituteName = [];
  SearchTagResult = [];
  Skills = [];
  BlogseData: BlogsResult[];
  BlogsResult = [];
  p: number;
  // declare var 
  $: any;
  sendtofriendId:any;
  Id:any;
  sendToForm: FormGroup;
  hideProviderInfoForPrint: boolean;
  CurrentLoginAvailiabilityDays: any[];
  CurrentLoginAvailiabilityHours = [];
  LicensedAs=[];
  Problems=[];
  currentProviderVideo:any;
  Telehealth=[];
  telehealthvalue=false;
  EduInfo=[];
  ExpInfo=[];
  currentProviderPdf:string;
  Pdfname:any;
  TypeOfAgeCatg=[];
  Scheduling=[];
  CurrentLoginSchedulling=[];
  CurrentCards=[];
  checkedSchedule: any[];
  flag:boolean;
  NoOfWeeks:any;
  ProviderModelForGettingInfo:ProviderModelForGettingInfo;
  url:any;
  MinAvgFee:any=0;
  MaxAvgFee:any=0;
  SlidingScale: boolean;
  OutOfNetworkFA: boolean;
  Pdfs=[];
  @ViewChild('sendToFriend') sendToFriendDialog: ShareblogformComponent;
  PID=localStorage.getItem("providerUserId");
  appointment:string;
  PublicEmail:string;
  IsLargeImage: boolean;
  bannerColour: string;
  constructor(private ConsumerService: ConsumerService,private adminService: AdminService, private setting: AppSettingsService, private route: ActivatedRoute, private commonservice: CommonService, private router: Router,
    private spinnerService: Ng4LoadingSpinnerService, private toastr: ToastrService,private fb: FormBuilder, private providerService: ProviderService,private _DomSanitizer: DomSanitizer) {
    // this.commonservice.getProviderId().subscribe(
    //   data => {
      this.spinnerService.show();

      this.ProviderModelForGettingInfo = {
        Id : null,
        URL : null
      }
      this.ProviderModelForGettingInfo.Id = localStorage.getItem("providerUserId");


   
    // });

    this.providerService.GetCurrentloginProviderHoursDays(this.setting.getBaseUrl() + 'GetAvailableDaysHoursForInfo?providerUserId=' + localStorage.getItem("providerUserId")).subscribe(response => {
      this.GetProviderInfo();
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
    this.Get();
    this.initialize();
  }
  GetProviderInfo()
  {
    this.ConsumerService.GetProviderInfo(this.setting.getBaseUrl() + 'ConsumerHome/GetPrvidersInfo', this.ProviderModelForGettingInfo).subscribe(response => {
      debugger;
       this.ProviderInfo = response.data.ProviderFulInformation[0];
       this.EduInfo=response.data.GetProviderEducationModel;
       this.ExpInfo=response.data.ProviderExperienceModel;
       this.url=response.data.ProviderFulInformation[0].URL;
       localStorage.setItem("URL",this.url);
       this.Pdfs=response.data.Pdflist;
       if(response.data.ProviderFulInformation[0]!=null)
       {
       this.MinAvgFee=response.data.ProviderFulInformation[0].MinAvgFee;
       this.MaxAvgFee=response.data.ProviderFulInformation[0].MaxAvgFee;
       this.SlidingScale=response.data.ProviderFulInformation[0].SlidingScale;
       this.OutOfNetworkFA=response.data.ProviderFulInformation[0].OutOfNetworkFA;
       this.PublicEmail=response.data.ProviderFulInformation[0].PublicEmail;
       this.IsLargeImage=response.data.ProviderFulInformation[0].IsLargeImage;
       this.bannerColour=response.data.ProviderFulInformation[0].BannerColour;
       }
 
       this.ProviderInfo.PhotoPath = this.setting.getImageUrl() + "/" + response.data.ProviderFulInformation[0].PhotoPath;
       if(response.data.ProviderFulInformation[0].VideoPath!=null &&response.data.ProviderFulInformation[0].VideoPath!="" ){
         // this.currentProviderVideo= this.setting.getImageUrl() + "/" + response.data.ProviderFulInformation[0].VideoPath;
         this.currentProviderVideo=this._DomSanitizer.bypassSecurityTrustHtml(response.data.ProviderFulInformation[0].VideoPath);
    
       }else{
         this.currentProviderVideo=null;
       }
       this.currentProviderPdf=this.setting.getImageUrl() + "/" + response.data.ProviderFulInformation[0].PdfPath;
       if(response.data.ProviderFulInformation[0].PdfPath!=null)
       {
       this.Pdfname=response.data.ProviderFulInformation[0].Pdfname;
       }
       else
       {
         this.Pdfname="Pdf";
       }
       if(response.data.ProviderFulInformation[0].NoOfWeeks==11)
       {
       this.NoOfWeeks="more than 10";
       }
       else
       {
       this.NoOfWeeks=response.data.ProviderFulInformation[0].NoOfWeeks;
       }
       if (response.data.ProviderFulInformation) {
         response.data.ProviderFulInformation.forEach(element => {
           
           this.ReccData = response.data.ProviderFulInformation;
           this.SearchTagResult.push({
             TypeCode: element.TypeCode,
             TypeName: element.TypeName,
             MasterName: element.MasterName,
             MasterCode: element.MasterCode,
             //Degree:element.Degree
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
           if(element.TypeCode==MasterTags.LicensedAs)
           {  
             this.LicensedAs.push(element);
           }
           // if(element.TypeCode==MasterTags.Problems)
           // {
           //   this.Problems.push(element);
           // }
           if(element.TypeCode==MasterTags.CommonProblems || element.TypeCode==MasterTags.UncommonProblems|| element.TypeCode==MasterTags.SocialProblems)
           {
             this.Problems.push(element);
           }
           if(element.TypeCode==MasterTags.Telehealth)
           {
             this.Telehealth.push(element);
             this.telehealthvalue=true;
           }
           if(element.TypeCode==MasterTags.Age)
           {
             this.TypeOfAgeCatg.push(element);
           }
           if(element.TypeCode==MasterTags.Scheduling)
           {
             this.CurrentLoginSchedulling.push(element);
           }
           if(element.TypeCode==MasterTags.Cards)
           {
             this.CurrentCards.push(element);
           }
           this.InstituteName.push(element);
           response.data.BlogData.forEach(element => {
             this.BlogseData = response.data.BlogData;
             this.BlogsResult.push(element);
 
           })
           //  this.ProvDegree.push(Degree);
         });
         
       }
       this.checkedSchedule = [];
       this.flag=false;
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
       // this.checkedSchedule.forEach(item => {
       //   debugger;
       //   if(item.MasterCode!=631){
 
       //     if(item.Status=="Checked"){
       //       this.flag=true;
       //     }
       //   }
       // });
       this.CurrentLoginSchedulling.forEach(item => {
         if(item.MasterCode==450||item.MasterCode==453||item.MasterCode==454||item.MasterCode==586){
           this.flag=true;
         }
       });
       // var obj = {
       //   a : element.Id        
       // };
       // response.data.MasterData.forEach(element => {
       //   this.MasterTagseData = response.data.MasterData;
       //   this.MasterTagResult.push({
       //     TypeCode: element.TypeCode,
       //     TypeName: element.TypeName,
       //     MasterName: element.MasterName,
       //     MasterCode: element.MasterCode
       //   })
       //   if (element.TypeCode == 1) {
       //     this.ProblemList.push(element);
       //   }
       //   if (element.TypeCode == 8) {
       //     this.Insurance.push(element);
       //   }
       // })
       this.spinnerService.hide();
     });
  }
  ngOnInit() {
  }
  openverified() {
    this.verifyDia.openDialog();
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
  }
  initialize() {
    this.sendToForm = this.fb.group({
      email: ['', Validators.required]
    });
  }
  // SendEmail() {
  //   this.spinnerService.show();
  //    debugger;
  // this.sendtofriendId=this.sendToForm.value.email;
  // //this.sendtofriendId="ayushg@mailinator.com";  
  //   this.Id=localStorage.getItem("providerUserId");
  //   this.ConsumerService.SendToFriendEmail(this.setting.getBaseUrl() + 'ConsumerHome/SendToFriendEmail?Email='+this.sendtofriendId+'&Id='+this.url
  //   ).subscribe(data => {
  //     if (data.StatusCode == 200) {
  //       this.spinnerService.hide();
  //       //this.link=this.href+"/"+this.BlogId
  //       this.toastr.success("Email Sent");
  //       this.sendToFriendDialog.onNoClick();;
  //     }
  //     else{
  //       this.toastr.error("Error occured");
  //       this.spinnerService.hide();
  //     }
  //   })
  // }
  openSendToFriendDiag() {
    this.sendToFriendDialog.openSendToFriendDialog();
  }
  ClosesendToFriend() {
    this.sendToFriendDialog.onNoClick();
  }

  // SimplyBookAppointment()
  // {
  //   localStorage.setItem("ProviderUserID",this.PID);
  //    var AppointmentUrl=window.location.origin+'/#/SimplyBookAppointment';
  //    window.open(AppointmentUrl, "_blank");
  // }
  SimplyBookAppointment()
  {
    //this.router.navigate(['/SimplyBookAppointment']);
    // window.location.reload();
    localStorage.setItem("CodeInj",this.appointment);
     var AppointmentUrl=window.location.origin+'/#/SimplyBookAppointment';
     window.open(AppointmentUrl, "_blank");
  }
  Get() {
    this.adminService.GetAppointment(this.setting.getBaseUrl() + 'AdminUser/GetAppointment?ProviderUserID=' + this.PID).subscribe(response => {
       
      if (response.Boolean = true) {
        this.appointment=response.data.AppointmentCode;
        var iframeSrc="https://app.acuityscheduling.com/schedule.php?owner=14075985&calendarID=" +this.appointment;
        localStorage.setItem("CalenderID",this.appointment);
        //localStorage.setItem("CalenderID",iframeSrc);
        //this.spinnerService.hide();
      }
      else {
        //this.spinnerService.hide();
        this.toastr.error('Something went wrong');
      }
    });
  }
  //   printpage() {

  //     let printContents;
  //     let popupWin;
  //     printContents = document.getElementById('printCurrentPage').innerHTML;
  //     popupWin = window.open('', '_blank', 'top=0,left=0,height=100%,width=auto');
  //     popupWin.document.open();
  //     popupWin.document.write(`
  //       <html>
  //         <head>
  //           <title>Print tab</title>
  //           <style>

  // @media print {
  // tr.vendorListHeading {
  //     background-color: #1a4567 !important;
  //     -webkit-print-color-adjust: exact; 
  // }}

  // @media print {
  //     .vendorListHeading th {
  //     color: white !important;
  // }}
  //           </style>

  //           <h4>{{ProviderInfo.FirstName}} {{ProviderInfo.MiddleName}} {{ProviderInfo.LastName}}</h4>
  // 				<p>{{ProviderInfo.DegreeName}}</p>
  //         </head>



  // <table cellpadding="0" style="margin:0 auto;padding:0;border: none;font-family: arial; width:100%;">
  //   <tr>
  //     <td>
  //       <table cellpadding="4" style="border: none;font-family: arial; width: 100%;background: #2daae1;">
  //         <tr>
  //           <td>
  //         <table cellpadding="0" style="border: none;font-family: arial; margin: 0 auto; width: 98%;background: #2daae1;">
  //         <tr>
  //           <td><img src="assets/img/logo-white.png" alt="" /></td>
  //           <td align="right"><h5  style="font-size:14px;font-weight: 400; margin:0;padding:0px;border: none;font-family: arial;color: #fff; ">Providers Information</h5></td>
  //         </tr>
  //         </table>
  //          </td>
  //       </tr>

  //       </table>
  //     </td>
  //   </tr>

  //     <tr>
  //     <td>
  //       <table cellpadding="4" style="border: none;font-family: arial; width: 98%; margin: 0 auto;">
  //         <tr>
  //           <td height="30">&nbsp;</td>
  //         </tr>
  //         <tr>
  //           <td>
  //            <img src="assets/img/print-image-1.jpg" alt="" />

  //           </td> 
  //           <td align="left">
  //             <table cellpadding="0" style="border: none;font-family: arial; width: 100%; ">
  //               <tr>
  //                 <td>
  //                   <p style="font-size:14px;margin:0;padding:0px;line-height:1.5;font-weight:400;border: none;font-family: arial;color: #363636; font-weight: 600;">Name : </p>
  //                 </td>
  //                 <td><p style="font-size:14px;margin:0;padding:0px;line-height:1.5;font-weight:400;border: none;font-family: arial;color:#2daae1;">Sonya Jones</p></td>
  //               </tr>
  //               <tr>
  //                 <td>
  //                   <p style="font-size:14px;margin:0;padding:0px;line-height:1.5;font-weight:400;border: none;font-family: arial;color: #363636; font-weight: 600;">Phone : </p>
  //                 </td>
  //                 <td><p style="font-size:14px;margin:0;padding:0px;line-height:1.5;font-weight:400;border: none;font-family: arial;color:#2daae1;">+(91) - 9999900000, 8888800000</p></td>
  //               </tr>

  //               <tr>
  //                 <td>
  //                   <p style="font-size:14px;margin:0;padding:0px;line-height:1.5;font-weight:400;border: none;font-family: arial;color: #363636; font-weight: 600;">Website : </p>
  //                 </td>
  //                 <td><p style="font-size:14px;margin:0;padding:0px;line-height:1.5;font-weight:400;border: none;font-family: arial;color:#2daae1;">www.sonyajones.com</p></td>
  //               </tr>
  //               <tr>
  //                 <td>
  //                   <p style="font-size:14px;margin:0;padding:0px;line-height:1.5;font-weight:400;border: none;font-family: arial;color: #363636; font-weight: 600;">Address : </p>
  //                 </td>
  //                 <td><p style="font-size:14px;margin:0;padding:0px;line-height:1.5;font-weight:400;border: none;font-family: arial;color:#2daae1;">618, Lorem Ipsume, Lorem Ispume</p></td>
  //               </tr>

  //             </table>

  //           </td>
  //         </tr>
  //         <tr>
  //           <td height="30">&nbsp;</td>
  //         </tr>
  //       </table>
  //     </td>
  //   </tr>


  //   <tr>
  //     <td>
  //       <table cellpadding="0" style="border: none;font-family: arial; width: 100%;border-top:1px solid #ccc;"></table>
  //     </td>
  //   </tr>



  //   <tr>
  //     <td>
  //       <table cellpadding="4" style="border: none;font-family: arial; width: 98%; margin: 0 auto;" >
  //         <tr>
  //           <td height="30">&nbsp;</td>
  //         </tr>
  //         <tr>
  //           <td>
  //             <h4 style="font-size:18px;margin:0;padding:0px;line-height:1.5;font-weight:400;border: none;font-family: arial;color:#363636; margin-bottom: 25px;">About</h4>
  //             <p style="font-size:14px;margin:0;padding:0px;line-height:1.5;font-weight:400;border: none;font-family: arial;color:#363636;">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ullamcorper id lectus a maximus. Aenean malesuada pharetra arcu, quis iaculis nisi euism. Donec et arcu fringilla, gravida ex vel, pellentesque leo. Vivamus volutpat eu justo eu scelerisque. Sed ac velit at nisl egestas tincidunt. Donec accumsan porttitor sapien sit amet eleifend. Donec vitae bibendum mauris. Nullam cursus nunc lectus, et varius mauris pretium ut.</p>
  //           </td>
  //         </tr>
  //         <tr>
  //           <td height="30">&nbsp;</td>
  //         </tr>
  //       </table>
  //     </td>
  //   </tr>

  //     <tr>
  //       <td>
  //       <table cellpadding="0" style="border: none;font-family: arial; width: 100%;border-top:1px solid #ccc;"></table>
  //     </td>
  //     </tr>


  //   <tr>
  //     <td>
  //       <table cellpadding="4" style="border: none;font-family: arial; width: 98%; margin: 0 auto;" >
  //         <tr>
  //           <td height="30">&nbsp;</td>
  //         </tr>
  //         <tr>
  //           <td>
  //             <h4 style="font-size:18px;margin:0;padding:0px;line-height:1.5;font-weight:400;border: none;font-family: arial;color:#363636; margin-bottom: 25px;">Service</h4>

  //             <p style="display: inline-block; margin-right: 5px"><a href="#" target="_blank" style="padding:0;margin:0;font-family: arial; width: 100%;font-size: 16px; background-color:#f5f5fa;border-radius:30px;color:#363636;display:inline-block;line-height:44px;text-align:center;text-decoration:none;width:210px;-webkit-text-size-adjust:none;mso-hide:all; display: inline-block;">Adolescent/Teen Therapy</a></p>

  //             <p style="display: inline-block; margin-right: 5px"><a href="#" target="_blank" style="padding:0;margin:0;font-family: arial; width: 100%;font-size: 16px; background-color:#f5f5fa;border-radius:30px;color:#363636;display:inline-block;line-height:44px;text-align:center;text-decoration:none;width:150px;-webkit-text-size-adjust:none;mso-hide:all; display: inline-block;">Family Therapy</a></p>

  //              <p style="display: inline-block;margin-right: 5px"><a href="#" target="_blank" style="padding:0;margin:0;font-family: arial; width: 100%;font-size: 16px; background-color:#f5f5fa;border-radius:30px;color:#363636;display:inline-block;line-height:44px;text-align:center;text-decoration:none;width:150px;-webkit-text-size-adjust:none;mso-hide:all; display: inline-block;">Family Therapy</a></p>

  //              <p style="display: inline-block;margin-right: 5px"><a href="#" target="_blank" style="padding:0;margin:0;font-family: arial; width: 100%;font-size: 16px; background-color:#f5f5fa;border-radius:30px;color:#363636;display:inline-block;line-height:44px;text-align:center;text-decoration:none;width:150px;-webkit-text-size-adjust:none;mso-hide:all; display: inline-block;">Individual Therapy</a></p>

  //              <p style="display: inline-block;margin-right: 5px"><a href="#" target="_blank" style="padding:0;margin:0;font-family: arial; width: 100%;font-size: 16px; background-color:#f5f5fa;border-radius:30px;color:#363636;display:inline-block;line-height:44px;text-align:center;text-decoration:none;width:150px;-webkit-text-size-adjust:none;mso-hide:all; display: inline-block;">Individual Therapy</a></p>

  //               <p style="display: inline-block;margin-right: 5px"><a href="#" target="_blank" style="padding:0;margin:0;font-family: arial; width: 100%;font-size: 16px; background-color:#f5f5fa;border-radius:30px;color:#363636;display:inline-block;line-height:44px;text-align:center;text-decoration:none;width:150px;-webkit-text-size-adjust:none;mso-hide:all; display: inline-block;">Family Therapy</a></p>

  //           </td>
  //         </tr>
  //         <tr>
  //           <td height="30">&nbsp;</td>
  //         </tr>
  //       </table>
  //     </td>
  //   </tr>

  //    <tr>
  //       <td>
  //       <table cellpadding="0" style="border: none;font-family: arial; width: 100%;border-top:1px solid #ccc;"></table>
  //     </td>
  //     </tr>

  //    <tr>
  //     <td>
  //       <table cellpadding="4" style="border: none;font-family: arial; width: 98%; margin: 0 auto;" >
  //         <tr>
  //           <td height="30">&nbsp;</td>
  //         </tr>
  //         <tr>
  //           <td>
  //             <h4 style="font-size:18px;margin:0;padding:0px;line-height:1.5;font-weight:400;border: none;font-family: arial;color:#363636; margin-bottom: 25px;">Specialty</h4>
  //             <ul style="width:100%;display: inline-block; font-size:14px;margin:0;padding:0px;line-height:1.5;padding-left: 20px; font-weight:400;border: none;font-family: arial;color:#363636;">
  //               <li style="float: left; width: 23%; vertical-align: top; font-size:14px;margin:8px 2% 0 0;padding:0px;line-height:1.5;font-weight:400;border: none;font-family: arial;color:#2daae1;font-size:21px;">
  //                 <span style="font-size:13px;color:#363636">Attachment Theory</span>
  //               </li>
  //               <li style="float: left;vertical-align: top; width: 23%; font-size:14px;margin:8px 2% 0 0;padding:0px;line-height:1.5;font-weight:400;border: none;font-family: arial;color:#2daae1;font-size:21px;">
  //                 <span style="font-size:13px;color:#363636">Attachment Theory</span>
  //               </li>
  //               <li style="float: left;vertical-align: top;width: 23%; font-size:14px;margin:8px 2% 0 0;padding:0px;line-height:1.5;font-weight:400;border: none;font-family: arial;color:#2daae1;font-size:21px;">
  //                 <span style="font-size:13px;color:#363636">Attachment Theory</span></li>
  //               </li>
  //               <li style="float: left;vertical-align: top;width: 23%; font-size:14px;margin:8px 2% 0 0;padding:0px;line-height:1.5;font-weight:400;border: none;font-family: arial;color:#2daae1;font-size:21px;">
  //                <span style="font-size:13px;color:#363636"> Attachment Theory</span>
  //               </li>
  //               <li style="float: left;vertical-align: top;width: 23%; font-size:14px;margin:8px 2% 0 0;padding:0px;line-height:1.5;font-weight:400;border: none;font-family: arial;color:#2daae1;font-size:21px;">
  //                 <span style="font-size:13px;color:#363636">Dialectical Behavior Therapy</span>
  //               </li>
  //               <li style="float: left;vertical-align: top;width: 23%; font-size:14px;margin:8px 2% 0 0;padding:0px;line-height:1.5;font-weight:400;border: none;font-family: arial;color:#2daae1;font-size:21px;">
  //                 <span style="font-size:13px;color:#363636">Dialectical Behavior Therapy</span>
  //               </li>
  //               <li style="float: left;vertical-align: top;width: 23%; font-size:14px;margin:8px 2% 0 0;padding:0px;line-height:1.5;font-weight:400;border: none;font-family: arial;color:#2daae1;font-size:21px;">
  //                 <span style="font-size:13px;color:#363636">Dialectical Behavior Therapy</span>
  //               </li>
  //               <li style="float: left;vertical-align: top;width: 23%; font-size:14px;margin:8px 2% 0 0;padding:0px;line-height:1.5;font-weight:400;border: none;font-family: arial;color:#2daae1;font-size:21px;">
  //                 <span style="font-size:13px;color:#363636">Dialectical Behavior Therapy</span>
  //               </li>
  //               <li style="float: left;vertical-align: top;width: 23%; font-size:14px;margin:8px 2% 0 0;padding:0px;line-height:1.5;font-weight:400;border: none;font-family: arial;color:#2daae1;font-size:21px;">
  //                 <span style="font-size:13px;color:#363636">Experiential</span></li>
  //               </li>
  //               <li style="float: left;vertical-align: top;width: 23%; font-size:14px;margin:8px 2% 0 0;padding:0px;line-height:1.5;font-weight:400;border: none;font-family: arial;color:#2daae1;font-size:21px;">
  //                 <span style="font-size:13px;color:#363636">Experiential</span>
  //               </li>
  //               <li style="float: left;vertical-align: top;width: 23%; font-size:14px;margin:8px 2% 0 0;padding:0px;line-height:1.5;font-weight:400;border: none;font-family: arial;color:#2daae1;font-size:21px;">
  //                 <span style="font-size:13px;color:#363636">Experiential</span>
  //               </li>
  //               <li style="float: left;vertical-align: top;width: 23%; font-size:14px;margin:8px 2% 0 0;padding:0px;line-height:1.5;font-weight:400;border: none;font-family: arial;color:#2daae1;font-size:21px;">
  //                 <span style="font-size:13px;color:#363636">Experiential</span>
  //               </li>
  //               <li style="float: left;vertical-align: top;width: 23%; font-size:14px;margin:8px 2% 0 0;padding:0px;line-height:1.5;font-weight:400;border: none;font-family: arial;color:#2daae1;font-size:21px;">
  //                 <span style="font-size:13px;color:#363636">Feminist</span>
  //               </li>
  //               <li style="float: left;vertical-align: top;width: 23%; font-size:14px;margin:8px 2% 0 0;padding:0px;line-height:1.5;font-weight:400;border: none;font-family: arial;color:#2daae1;font-size:21px;">
  //                <span style="font-size:13px;color:#363636">eminist</span>
  //               </li>
  //               <li style="float: left;vertical-align: top;width: 23%; font-size:14px;margin:8px 2% 0 0;padding:0px;line-height:1.5;font-weight:400;border: none;font-family: arial;color:#2daae1;font-size:21px;">
  //                 <span style="font-size:13px;color:#363636">eminist</span>
  //               </li>
  //               <li style="float: left;vertical-align: top;width: 23%; font-size:14px;margin:8px 2% 0 0;padding:0px;line-height:1.5;font-weight:400;border: none;font-family: arial;color:#2daae1;font-size:21px;">
  //                 <span style="font-size:13px;color:#363636">eminist</span>
  //               </li>
  //               <li style="float: left;vertical-align: top;width: 23%; font-size:14px;margin:8px 2% 0 0;padding:0px;line-height:1.5;font-weight:400;border: none;font-family: arial;color:#2daae1;font-size:21px;">
  //                 <span style="font-size:13px;color:#363636">estalt</span>
  //               </li>
  //               <li style="float: left;vertical-align: top;width: 23%; font-size:14px;margin:8px 2% 0 0;padding:0px;line-height:1.5;font-weight:400;border: none;font-family: arial;color:#2daae1;font-size:21px;">
  //                 <span style="font-size:13px;color:#363636">estalt</span>
  //               </li>
  //               <li style="float: left;vertical-align: top;width: 23%; font-size:14px;margin:8px 2% 0 0;padding:0px;line-height:1.5;font-weight:400;border: none;font-family: arial;color:#2daae1;font-size:21px;">
  //                 <span style="font-size:13px;color:#363636">estalt</span>
  //               </li>
  //               <li style="float: left;vertical-align: top;width: 23%; font-size:14px;margin:8px 2% 0 0;padding:0px;line-height:1.5;font-weight:400;border: none;font-family: arial;color:#2daae1;font-size:21px;">
  //                 <span style="font-size:13px;color:#363636">Gestalt</span>
  //               </li>
  //               <li style="float: left;vertical-align: top;width: 23%; font-size:14px;margin:8px 2% 0 0;padding:0px;line-height:1.5;font-weight:400;border: none;font-family: arial;color:#2daae1;font-size:21px;">
  //                 <span style="font-size:13px;color:#363636">Interpersonal</span>
  //               </li>
  //               <li style="float: left;vertical-align: top;width: 23%; font-size:14px;margin:8px 2% 0 0;padding:0px;line-height:1.5;font-weight:400;border: none;font-family: arial;color:#2daae1;font-size:21px;">
  //                 <span style="font-size:13px;color:#363636">Interpersonal</span>
  //               </li>
  //               <li style="float: left;vertical-align: top;width: 23%; font-size:14px;margin:8px 2% 0 0;padding:0px;line-height:1.5;font-weight:400;border: none;font-family: arial;color:#2daae1;font-size:21px;">
  //                 <span style="font-size:13px;color:#363636">Interpersonal</span>
  //               </li>
  //               <li style="float: left;vertical-align: top;width: 23%; font-size:14px;margin:8px 2% 0 0;padding:0px;line-height:1.5;font-weight:400;border: none;font-family: arial;color:#2daae1;font-size:21px;">
  //                 <span style="font-size:13px;color:#363636">Interpersonal</span>
  //               </li>
  //               <li style=" float: left;vertical-align: top;width: 23%; font-size:14px;margin:8px 2% 0 0;padding:0px;line-height:1.5;font-weight:400;border: none;font-family: arial;color:#2daae1;font-size:21px;">
  //                 <span style="font-size:13px;color:#363636">Motivational Interviewing</span>
  //               </li>
  //             </ul>
  //           </td>
  //         </tr>
  //         <tr>
  //           <td height="30">&nbsp;</td>
  //         </tr>
  //       </table>
  //     </td>
  //   </tr>


  //   <tr>
  //     <td>
  //       <table cellpadding="0" style="border: none;font-family: arial; width: 100%;border-top:1px solid #ccc;"></table>
  //     </td>
  //   </tr>


  //    <tr>
  //     <td>
  //       <table cellpadding="4" style="border: none;font-family: arial; width: 98%; margin: 0 auto;" >
  //         <tr>
  //           <td height="30">&nbsp;</td>
  //         </tr>
  //         <tr>
  //           <td>
  //             <h4 style="font-size:18px;margin:0;padding:0px;line-height:1.5;font-weight:400;border: none;font-family: arial;color:#363636; margin-bottom: 25px;">Education</h4>
  //             <ul style="width:100%;display: inline-block; font-size:14px;margin:0;padding:0px;line-height:1.5;padding-left: 20px; font-weight:400;border: none;font-family: arial;color:#363636;">
  //               <li style="float: left; width: 100%; vertical-align: top; font-size:14px;margin:8px 2% 0 0;padding:0px;line-height:1.5;font-weight:400;border: none;font-family: arial;color:#2daae1;font-size:21px;">
  //                 <span style="font-size:13px;color:#363636">Lorem University - <strong>MBBS</strong>, Lorem ipsum dolor sit amet, consectetur elit. <strong>2006 - 2011</strong></span>
  //               </li>
  //                <li style="float: left; width: 100%; vertical-align: top; font-size:14px;margin:8px 2% 0 0;padding:0px;line-height:1.5;font-weight:400;border: none;font-family: arial;color:#2daae1;font-size:21px;">
  //                 <span style="font-size:13px;color:#363636">Lorem University - <strong>MD</strong>, Lorem ipsum dolor sit amet, consectetur elit. <strong>2011 - 2013</strong></span>
  //               </li>
  //             </ul>
  //           </td>
  //         </tr>
  //         <tr>
  //           <td height="30">&nbsp;</td>
  //         </tr>
  //       </table>
  //     </td>
  //   </tr>




  //  <tr>
  //     <td>
  //       <table cellpadding="0" style="border: none;font-family: arial; width: 100%;border-top:1px solid #ccc;"></table>
  //     </td>
  //   </tr>


  //  <tr>
  //     <td>
  //       <table cellpadding="4" style="border: none;font-family: arial; width: 98%; margin: 0 auto;" >
  //         <tr>
  //           <td height="30">&nbsp;</td>
  //         </tr>
  //         <tr>
  //           <td>
  //             <h4 style="font-size:18px;margin:0;padding:0px;line-height:1.5;font-weight:400;border: none;font-family: arial;color:#363636; margin-bottom: 25px;">Experience</h4>
  //             <p style="font-size:14px;margin:0;padding:0px;line-height:1.5;font-weight:400;border: none;font-family: arial;color:#363636; margin-bottom: 20px;color:#404040;">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ullamcorper id lectus a maximus. Aenean malesuada pharetra arcu.</br>

  // Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ullamcorper id lectus a maximus.</br>

  // Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
  //             <ul style="width:100%;display: inline-block; font-size:14px;margin:0;padding:0px;line-height:1.5;padding-left: 20px; font-weight:400;border: none;font-family: arial;color:#363636;">
  //               <li style="float: left; width: 100%; vertical-align: top; font-size:14px;margin:8px 2% 0 0;padding:0px;line-height:1.5;font-weight:400;border: none;font-family: arial;color:#2daae1;font-size:21px;">
  //                 <span style="font-size:13px;color:#363636"> Lorem ipsum dolor sit amet, consectetur elitn <strong>( 2011 - 2013)</strong></span>
  //               </li>
  //               <li style="float: left; width: 100%; vertical-align: top; font-size:14px;margin:8px 2% 0 0;padding:0px;line-height:1.5;font-weight:400;border: none;font-family: arial;color:#2daae1;font-size:21px;">
  //                 <span style="font-size:13px;color:#363636"> Lorem ipsum dolor sit amet, consectetur elitn <strong>( 2011 - 2013)</strong></span>
  //               </li>
  //             </ul>
  //           </td>
  //         </tr>
  //         <tr>
  //           <td height="30">&nbsp;</td>
  //         </tr>
  //       </table>
  //     </td>
  //   </tr>



  //  <tr>
  //     <td>
  //       <table cellpadding="0" style="border: none;font-family: arial; width: 100%;border-top:1px solid #ccc;"></table>
  //     </td>
  //   </tr>


  //  <tr>
  //     <td>
  //       <table cellpadding="4" style="border: none;font-family: arial; width: 98%; margin: 0 auto;" >
  //         <tr>
  //           <td height="30">&nbsp;</td>
  //         </tr>
  //         <tr>
  //           <td> 
  //             <h4 style="font-size:18px;margin:0;padding:0px;line-height:1.5;font-weight:400;border: none;font-family: arial;color:#363636; margin-bottom: 25px;">Insurance Plans Accepted</h4>
  //             <ul style="width:100%;display: inline-block; font-size:14px;margin:0;padding:0px;line-height:1.5;padding-left: 20px; font-weight:400;border: none;font-family: arial;color:#363636;">
  //               <li style="float: left; width: 23%; vertical-align: top; font-size:14px;margin:8px 2% 0 0;padding:0px;line-height:1.5;font-weight:400;border: none;font-family: arial;color:#2daae1;font-size:21px;">
  //                 <span style="font-size:13px;color:#363636">Aetna</span>
  //               </li>
  //               <li style="float: left; width: 23%; vertical-align: top; font-size:14px;margin:8px 2% 0 0;padding:0px;line-height:1.5;font-weight:400;border: none;font-family: arial;color:#2daae1;font-size:21px;">
  //                 <span style="font-size:13px;color:#363636">Optum</span>
  //               </li>
  //                <li style="float: left; width: 23%; vertical-align: top; font-size:14px;margin:8px 2% 0 0;padding:0px;line-height:1.5;font-weight:400;border: none;font-family: arial;color:#2daae1;font-size:21px;">
  //                 <span style="font-size:13px;color:#363636">Health Net</span>
  //               </li>
  //                  <li style="float: left; width: 23%; vertical-align: top; font-size:14px;margin:8px 2% 0 0;padding:0px;line-height:1.5;font-weight:400;border: none;font-family: arial;color:#2daae1;font-size:21px;">
  //                 <span style="font-size:13px;color:#363636">Regence BC/BS</span>
  //               </li>
  //               <li style="float: left; width: 23%; vertical-align: top; font-size:14px;margin:8px 2% 0 0;padding:0px;line-height:1.5;font-weight:400;border: none;font-family: arial;color:#2daae1;font-size:21px;">
  //                 <span style="font-size:13px;color:#363636">Cigna</span>
  //               </li>
  //               <li style="float: left; width: 23%; vertical-align: top; font-size:14px;margin:8px 2% 0 0;padding:0px;line-height:1.5;font-weight:400;border: none;font-family: arial;color:#2daae1;font-size:21px;">
  //                 <span style="font-size:13px;color:#363636">Providence Health Plan</span>
  //               </li>
  //                <li style="float: left; width: 23%; vertical-align: top; font-size:14px;margin:8px 2% 0 0;padding:0px;line-height:1.5;font-weight:400;border: none;font-family: arial;color:#2daae1;font-size:21px;">
  //                 <span style="font-size:13px;color:#363636">MHN</span>
  //               </li>
  //                  <li style="float: left; width: 23%; vertical-align: top; font-size:14px;margin:8px 2% 0 0;padding:0px;line-height:1.5;font-weight:400;border: none;font-family: arial;color:#2daae1;font-size:21px;">
  //                 <span style="font-size:13px;color:#363636">TRICARE</span>
  //               </li>
  //             </ul>
  //           </td>
  //         </tr>
  //         <tr>
  //           <td height="30">&nbsp;</td>
  //         </tr>
  //       </table>
  //     </td>
  //   </tr>

  // </table>


  //     <body onload="window.print();window.close()">${printContents}</body>
  //       </html>`
  //     );
  //     popupWin.document.close();
  //   }
  FullBlog(id) {
    localStorage.setItem("BlogId", id);
    this.router.navigate(['/dbmodule/dbblogfulldetail']);
  }

}
