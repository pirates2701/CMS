import { Component, OnInit } from '@angular/core';
import { ProviderService } from '../../../../Services/Provider.Service';
import { AppSettingsService } from '../../../../Services/App-settings.Service';
import { Router } from '@angular/router';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';

@Component({
  selector: 'app-db-contracts-and-hipaaassurances',
  templateUrl: './db-contracts-and-hipaaassurances.component.html',
  styleUrls: ['./db-contracts-and-hipaaassurances.component.scss']
})
export class DbContractsAndHipaaassurancesComponent implements OnInit {
  providerUserId = localStorage.getItem("providerUserId");
  AnnouncementDataResult=[];
  noDataFlag:boolean=false;
  constructor(private providerService: ProviderService, private setting: AppSettingsService,private router: Router, private spinnerService: Ng4LoadingSpinnerService) 
  {
    this.spinnerService.show();
    this.providerService.GetContractsData(this.setting.getBaseUrl() + 'GetContractsData?providerUserId=' + this.providerUserId).subscribe(response => {
      if( response.data.AnnouncementViewModel.length>0)
      {
        response.data.AnnouncementViewModel.forEach(element=>{
          debugger;
            this.AnnouncementDataResult.push(element)
          });
          this.noDataFlag=true;
      }
      else
      {
      this.noDataFlag=false;
      }
      this.spinnerService.hide();
        })
  }

  ngOnInit() {
  }
  readmoreAnnouncements(id) 
  {
    debugger;
    localStorage.setItem('AnnouncementsID', id);
    this.router.navigate(['/dbmodule/ProviderFullContracts']);
  }
}
