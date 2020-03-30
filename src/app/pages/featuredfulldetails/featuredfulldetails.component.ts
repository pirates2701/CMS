import { Component, OnInit } from '@angular/core';
import { AdminService } from '../../Services/AdminService';
import { AppSettingsService } from '../../Services/App-settings.Service';
import { ActivatedRoute, Router } from '@angular/router';
@Component({
  selector: 'app-featuredfulldetails',
  templateUrl: './featuredfulldetails.component.html',
  styleUrls: ['./featuredfulldetails.component.scss']
})
export class FeaturedfulldetailsComponent implements OnInit {
  TherapistList=[];
  featuretherapistinfo:any;
  TherapistId:string;
  constructor( private setting: AppSettingsService,private AdminService: AdminService, private route: ActivatedRoute, private router: Router) { 
    this.GetTherapist();
  }

  ngOnInit() {
  }
  GetTherapist()
  {
    //let TherapistId=localStorage.getItem("TherapistId");
    this.route.queryParams.subscribe(params => {
      // this.ProviderModelForGettingInfo.Id = "00000000-0000-0000-0000-000000000000";
      debugger
      
        this.TherapistId = this.route.snapshot.params.Id;
    });
    this.AdminService.GetFeatureTherapistById(this.setting.getBaseUrl() + 'StaticPages/GetFeatureTherapistById?TherapistId='+this.TherapistId).subscribe(response => {
      this.featuretherapistinfo=response.data.FeatureTherapistModelById
      this.featuretherapistinfo.Photo=this.setting.getImageUrl() +"/"+this.featuretherapistinfo.Photo
  
    });
    
  }
  printpage() {
    let printContents, popupWin;
    printContents = document.getElementById('printinfopage1').innerHTML;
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
 
}
