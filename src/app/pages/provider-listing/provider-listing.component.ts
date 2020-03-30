import { Component, OnInit, ViewChild } from '@angular/core';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { AppSettingsService } from '../../Services/App-settings.Service';
import { ConsumerService } from '../../Services/ConsumerService';
import { ProviderListObject, MasterCodeObject } from '../../Models/ConsumerModel';
import { isNullOrUndefined } from 'util';
import { DialogContentExample } from '../../components/Dialog/Dialog.Component';
import {MatDialogModule} from '@angular/material/dialog';
import { Router } from '@angular/router';

@Component({
  selector: 'app-provider-listing',
  templateUrl: './provider-listing.component.html',
  styleUrls: ['./provider-listing.component.scss']
})
export class ProviderListingComponent implements OnInit {
  pagelength:any=true;
  ProviderListResult = [];
  ProviderListData: ProviderListObject;
  MasterCodeParameter: MasterCodeObject;
  TagList=[];
  url:string;
  counter:any=0;
  constructor( private setting: AppSettingsService,private ConsumerService: ConsumerService,private spinnerService: Ng4LoadingSpinnerService, private router: Router) 
  {
    // this.counter=Number(localStorage.getItem("counter"))
    // this.counter += 1
    // localStorage.setItem("counter", this.counter)
    this.MasterCodeParameter = {
      MasterCodes: null,
      latitude:null,
      longitude:null,
      Zipcode:null,
      State:null,
      City:null,
      Days:null,
      Hours:null,
      FirstName:null,
      LastName:null
    }
    this.GetSearchedproviders(this.MasterCodeParameter);
  }

  ngOnInit() {
  }
  GetSearchedproviders(mastercodedata)
  {
      debugger
    this.spinnerService.show();
    this.ConsumerService.ProviderList(this.setting.getBaseUrl() + 'SearchPage/NewProviderList', mastercodedata).subscribe(response => {
      this.pagelength=response.data.ProviderListModel.length==0?false:true;
      this.ProviderListResult.length=0;
        //  var y=response.data.ProviderListModel
        //  console.log(y)
      response.data.ProviderListModel.forEach(element => {
        this.ProviderListData = response.data.ProviderListModel;
        this.spinnerService.hide();
        this.ProviderListResult.push({
          
          Id: element.Id,
          Name: element.Name,
          Tags: !isNullOrUndefined(element.Tags)?element.Tags.split(','):element.Tags,
          Gender:element.Gender,
          degreename: element.degreename,
          providerImage: element.providerImage==null?this.setting.getImageUrl() + "/dummyimage.png":this.setting.getImageUrl() +"/"+element.providerImage,
          About:element.About,
          Postnominalletters:element.Postnominalletters,
          URL:element.URL,
          BriefDescription:element.BriefDescription,
          NoOfWeeks:element.NoOfWeeks
        });
       
        //this.ProviderListResult=this.ProviderListResult 
        this.TagList=response.data.providerPopulationList;
        //pagination to page 1 after checkbox change
        //this.p = 1;
        //end

      })
      // if(this.ProviderListResult.length>this.counter)
      // {
      //   var x=this.ProviderListResult.splice(this.counter);
      //   this.ProviderListResult=x.concat(this.ProviderListResult)
      // }
     
      this.shuffleArray(this.ProviderListResult);
      //console.log(this.ProviderListResult)
      this.spinnerService.hide();
    });

  }
    shuffleArray(array) {
      debugger
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }
  MoreInformation(id,URL) {
    debugger;
    // this.ProviderId=id;
    localStorage.setItem("ProviderInfoId", id)
    this.url= "providerinfo/" + URL;
    this.router.navigateByUrl(this.url);
    // this.router.navigate(['/',{id}]);
  }
}
