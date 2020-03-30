import { Component, OnInit } from '@angular/core';
import { AppSettingsService } from '../../Services/App-settings.Service';
import { ConsumerService } from '../../Services/ConsumerService';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { Router } from '@angular/router';

@Component({
  selector: 'app-group-listing',
  templateUrl: './group-listing.component.html',
  styleUrls: ['./group-listing.component.scss']
})
export class GroupListingComponent implements OnInit {
  GroupResult: any;

  constructor( private setting: AppSettingsService,private ConsumerService: ConsumerService,private spinnerService: Ng4LoadingSpinnerService, private router: Router) {
    this.GetGroupPractices();
   }

  ngOnInit() {
  }
  GetGroupPractices()
  {
      debugger
    this.spinnerService.show();
     this.ConsumerService.GetGroupPractices(this.setting.getBaseUrl() + 'ConsumerHome/GetGroupPracticesList').subscribe(response => {
    //   this.pagelength=response.data.ProviderListModel.length==0?false:true;
    //   this.ProviderListResult.length=0;
    //   response.data.ProviderListModel.forEach(element => {
    //     this.ProviderListData = response.data.ProviderListModel;
    //     this.spinnerService.hide();
    //     this.ProviderListResult.push({
          
    //       Id: element.Id,
    //       Name: element.Name,
    //       Tags: !isNullOrUndefined(element.Tags)?element.Tags.split(','):element.Tags,
    //       Gender:element.Gender,
    //       degreename: element.degreename,
    //       providerImage: element.providerImage==null?this.setting.getImageUrl() + "/dummyimage.png":this.setting.getImageUrl() +"/"+element.providerImage,
    //       About:element.About,
    //       Postnominalletters:element.Postnominalletters,
    //       URL:element.URL,
    //       BriefDescription:element.BriefDescription,
    //       NoOfWeeks:element.NoOfWeeks
    //     });
       
    //     //this.ProviderListResult=this.ProviderListResult 
    //     this.TagList=response.data.providerPopulationList;
    //     //pagination to page 1 after checkbox change
    //     //this.p = 1;
    //     //end

    //   })
      this.GroupResult=response.data.GetGroupList;
      this.spinnerService.hide();
    });

  }
}
