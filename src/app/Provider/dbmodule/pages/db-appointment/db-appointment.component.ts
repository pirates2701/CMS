import { Component, OnInit } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
@Component({
  selector: 'app-db-appointment',
  templateUrl: './db-appointment.component.html',
  styleUrls: ['./db-appointment.component.scss']
})
export class DbAppointmentComponent implements OnInit {
  CalenderID: SafeResourceUrl;

/*terminalUrl: any = 'http://secure.acuityscheduling.com/login';*/


  constructor( private domSanitizer: DomSanitizer) { }

  ngOnInit() {
    this.CalenderID = this.domSanitizer.bypassSecurityTrustResourceUrl(localStorage.getItem("CalenderID"));
  }


}
