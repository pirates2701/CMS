import { Component, OnInit,AfterViewInit, OnDestroy } from '@angular/core';
import { AppSettingsService } from '../../Services/App-settings.Service';
import { AdminService } from '../../Services/AdminService';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { ToastrService } from 'ngx-toastr';
//import 'http://simplybook.me/v2/widget/widget.js';
declare var SimplybookWidget: any;
declare var $;
declare var jQuery;
@Component({
  selector: 'app-simply-book-appointment',
  templateUrl: './simply-book-appointment.component.html',
  styleUrls: ['./simply-book-appointment.component.scss']
})
export class SimplyBookAppointmentComponent implements OnInit, AfterViewInit,OnDestroy {

  widget :any;
  appointment: string;
  CodeInj=localStorage.getItem("CodeInj");
  constructor(private appSettingService: AppSettingsService, private adminService: AdminService, private spinnerService: Ng4LoadingSpinnerService, private toasterService: ToastrService) { }

  ngOnInit() {
    //const widget = new SimplybookWidget({ "widget_type": "iframe", "url": "https:\/\/oregontherapyoptions.simplybook.me", "theme": "adacompliant", "theme_settings": { "timeline_show_end_time": "0", "hide_img_mode": "1" }, "timeline": "flexible", "datepicker": "top_calendar", "is_rtl": false, "app_config": { "predefined": { "provider": "1", "service": "1" } } });
  }
  ngAfterViewInit()
  {
    //this.loadScripts();
    // window.location.reload();
    // $(location.reload());
    //const widget = new SimplybookWidget({ "widget_type": "iframe", "url": "https:\/\/oregontherapyoptions.simplybook.me", "theme": "adacompliant", "theme_settings": { "timeline_show_end_time": "0", "hide_img_mode": "1" }, "timeline": "flexible", "datepicker": "top_calendar", "is_rtl": false, "app_config": { "predefined": { "provider": "1", "service": "1" } } });

   // this.widget = new SimplybookWidget({"widget_type":"iframe","url":"https:\/\/oregontherapyoptions.simplybook.me","theme":"adacompliant","theme_settings":{"timeline_show_end_time":"0","hide_img_mode":"1"},"timeline":"flexible","datepicker":"top_calendar","is_rtl":false,"app_config":{"predefined":{"provider":"1","service":"1"}}});
    var JsonCode=jQuery.parseJSON(this.CodeInj);
    this.widget=new SimplybookWidget(JsonCode);
    $("app-root").css("height","50px","!important");
    //$("app-root").addClass(".appointment");
  }
  // loadScripts() {
  //   const dynamicScripts = [
  //    'https://simplybook.me/v2/widget/widget.js'
  //   ];
  //   for (let i = 0; i < dynamicScripts.length; i++) {
  //     const node = document.createElement('script');
  //     node.src = dynamicScripts[i];
  //     node.type = 'text/javascript';
  //     node.async = true;
  //     node.charset = 'utf-8';
  //     document.getElementsByTagName('head')[0].appendChild(node);
  //   }
  // }
  ngOnDestroy(): void {
    //this.widget = new SimplybookWidget();
    $(".sb-widget-iframe").hide();
    $("app-root").removeAttr("style");
  }

  // Get() {
  //   debugger;
  //   this.adminService.GetAppointment(this.appSettingService.getBaseUrl() + 'AdminUser/GetAppointment?ProviderUserID=' + this.ProviderUserID).subscribe(response => {
       
  //     if (response.Boolean = true) {
  //       this.appointment=response.data.AppointmentCode;
  //       this.spinnerService.hide();
  //     }
  //     else {
  //       this.spinnerService.hide();
  //       this.toasterService.error('Something went wrong');
  //     }
  //   });
  // }

}

// app-root{height:auto  !important;}