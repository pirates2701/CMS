import { Component, OnInit } from '@angular/core';
import { ProviderService } from '../../../../Services/Provider.Service';
import { AppSettingsService } from '../../../../Services/App-settings.Service';
import { Router } from '@angular/router';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
@Component({
  selector: 'app-db-announcements',
  templateUrl: './db-announcements.component.html',
  styleUrls: ['./db-announcements.component.scss']
})
export class DbAnnouncementsComponent implements OnInit {
  providerUserId = localStorage.getItem("providerUserId");
  AnnouncementDataResult = [];
  read: string = '';
  constructor(private providerService: ProviderService, private setting: AppSettingsService, private router: Router, private spinnerService: Ng4LoadingSpinnerService) {
    debugger;
    this.spinnerService.show();
    this.providerService.GetAnnouncementData(this.setting.getBaseUrl() + 'GetAnnouncementData?providerUserId=' + this.providerUserId).subscribe(response => {

      response.data.AnnouncementViewModel.forEach(element => {
        debugger;
        this.AnnouncementDataResult.push(element)
      });
      this.spinnerService.hide();
    })
  }

  ngOnInit() {
  }
  readmoreAnnouncements(id, IsAddLink) {
   
    debugger;
    localStorage.setItem('AnnouncementsID', id);
    this.read = 'read';
    // if (IsAddLink) {
    //   this.providerService.UpdateContractsAndHipaaAssurances(this.setting.getBaseUrl() + 'Account/UpdateContractsAndHipaaAssurances?userId=' + this.providerUserId + '&announcementid=' + id).subscribe(response => {
    //     if (response.Boolean = true) {
    //     }
    //     else {
    //       this.spinnerService.hide();
    //     }
    //   });
    // }
    this.router.navigate(['/dbmodule/ProviderFullAnnouncements']);
    
  }
}
