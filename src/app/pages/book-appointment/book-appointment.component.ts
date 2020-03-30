import { Component, OnInit } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
declare var SimplybookWidget: any;
declare var $;
@Component({
  selector: 'app-book-appointment',
  templateUrl: './book-appointment.component.html',
  styleUrls: ['./book-appointment.component.scss']
})

export class BookAppointmentComponent implements OnInit {
  // CalenderID=localStorage.getItem("CalenderID");
 
  CalenderID: SafeResourceUrl;
  IFrameSrc = "https://app.acuityscheduling.com/schedule.php?owner=14075985&calendarID=" + this.CalenderID;
  constructor( private domSanitizer: DomSanitizer) { }

  ngOnInit() {
    // const widget = new SimplybookWidget({ "widget_type": "iframe", "url": "https:\/\/oregontherapyoptions.simplybook.me", "theme": "adacompliant", "theme_settings": { "timeline_show_end_time": "0", "hide_img_mode": "1" }, "timeline": "flexible", "datepicker": "top_calendar", "is_rtl": false, "app_config": { "predefined": { "provider": "1", "service": "1" } } });
    // console.log(widget);
    //$("app-root").css("height","auto","!important");
    this.CalenderID = this.domSanitizer.bypassSecurityTrustResourceUrl(localStorage.getItem("CalenderID"));
  }
}
