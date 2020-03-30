import { Component, OnInit } from '@angular/core';
import { ProviderService } from '../../../../Services/Provider.Service';
import { AppSettingsService } from '../../../../Services/App-settings.Service';
import { MasterTags } from '../../../../Enum/Enums';
import { ConsumerService } from '../../../../Services/ConsumerService';
import { ToastrService } from 'ngx-toastr';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { ProviderTag, ProviderInformation, ManageHoursDaysViewModel ,ProviderNewInformation} from '../../../../Models/Provider/ProviderModel';
@Component({
  selector: 'app-db-finances',
  templateUrl: './db-finances.component.html',
  styleUrls: ['./db-finances.component.scss']
})
export class DbFinancesComponent implements OnInit {
  providerUserId = localStorage.getItem("providerUserId");
  CheckedCashOnly=[];
  CheckedCardsOnly=[];
  CashOnly = [];
  CardsOnly=[];
  MasterTagResult = [];
  CurrentLoginCashOnly=[];
  CurrentLoginCardsOnly=[];
  providerModel: ProviderNewInformation;
  deletetags=[];
  addtags=[];
  __PushAllTagsInObject: ProviderTag[];
  __AllMasterCode: any = [];
  __AllTypeCode: any = [];
  __PushDeleteTagsInObject: ProviderTag[];
  MinAvgFee:any=0;
  MaxAvgFee:any=0;
  SlidingScale: boolean;
  OutOfNetworkFA: boolean;
  constructor(private providerService: ProviderService, private appSettingService: AppSettingsService, private consumerService: ConsumerService,private toasterService: ToastrService, private spinnerService: Ng4LoadingSpinnerService) 
  {


  }
  OnToggleTag(event) {
    if (event.checked == true) {
      this.addtags.push(event.source.value);
      if (this.deletetags.includes(event.source.value)) {
        let index = this.deletetags.indexOf(event.source.value);
        this.deletetags.splice(index, 1);

      }
    }
    else {
      const i = this.addtags.findIndex(x => x == event.source.value);
      this.addtags.splice(i, 1);
      this.deletetags.push(event.source.value);
      if (this.addtags.includes(event.source.value)) {
        let index = this.addtags.indexOf(event.source.value);
        this.deletetags.splice(index, 1);
      }
    }
  }

  ngOnInit() {
    this.spinnerService.show();
    this.providerService.GetProviderDetails(this.appSettingService.getBaseUrl() + 'GetCurrentLoginProviderDetails?providerUserId=' + this.providerUserId).subscribe(response => {
       response.data.CurrentLoginProviderViewModel.forEach(element => {
 
         if (element.TypeCode == MasterTags.CashOnly) {
           this.CurrentLoginCashOnly.push(element);
         }
         if (element.TypeCode == MasterTags.Cards) {
          this.CurrentLoginCardsOnly.push(element);
        }
        
       });
       if(response.data.CurrentLoginProviderViewModel[0]!=null)
       {
       this.MinAvgFee=response.data.CurrentLoginProviderViewModel[0].MinAvgFee;
       this.MaxAvgFee=response.data.CurrentLoginProviderViewModel[0].MaxAvgFee;
       this.SlidingScale=response.data.CurrentLoginProviderViewModel[0].SlidingScale;
       this.OutOfNetworkFA=response.data.CurrentLoginProviderViewModel[0].OutOfNetworkFA;
       }

       this.consumerService.MasterTagList(this.appSettingService.getBaseUrl() + 'GetMasterTagForProvSignup').subscribe(response => {
        // this.spinnerService.show();
        debugger;
        this.CashOnly=[];
        this.CardsOnly=[];
        response.data.MasterData.forEach(element => {
          this.MasterTagResult.push({
            TypeCode: element.TypeCode,
            TypeName: element.TypeName,
            MasterName: element.MasterName,
            MasterCode: element.MasterCode
          });
         
          if (element.TypeCode == MasterTags.CashOnly) {
            this.CashOnly.push(element);
          }
          if (element.TypeCode == MasterTags.Cards) {
            this.CardsOnly.push(element);
          }
        });
  
        this.CheckedCashOnly=[];
        this.CheckedCardsOnly=[];
        this.CashOnly.forEach(item => {
         var checked = this.CurrentLoginCashOnly.findIndex(x => x.MasterCode == item.MasterCode);
         this.CheckedCashOnly.push({
           MasterCode: item.MasterCode,
           MasterName: item.MasterName,
           TypeCode: item.TypeCode,
           TypeName: item.TypeName,
           Status: checked != -1 ? "Checked" : "Unchecked"
         })
       });
       this.CardsOnly.forEach(item => {
        var checked = this.CurrentLoginCardsOnly.findIndex(x => x.MasterCode == item.MasterCode);
        this.CheckedCardsOnly.push({
          MasterCode: item.MasterCode,
          MasterName: item.MasterName,
          TypeCode: item.TypeCode,
          TypeName: item.TypeName,
          Status: checked != -1 ? "Checked" : "Unchecked"
        })
      });
      this.spinnerService.hide();
      });
      
     });
    // setTimeout(() => {
    //   this.spinnerService.hide();
    // }, 6000);
  }
  initialize() {
    this.providerModel = {
      FirstName: null,
      MiddleName: null,
      LastName: null,
      LicensedAs: null,
      LicenseNumber: null,
      Gender: null,
      Email: null,
      NPI: null,
      EIN: null,
      TaxId: null,
      WebsiteLink: null,
      About: null,
      PhotoPath: null,
      VideoPath: null,
      Password: null,
      ProviderLocation: null,
      ProviderEducationDetails: null,
      ProviderExperience: null,
      // MasterEducationQualificationCategory: null,
      ProviderTag: null,
      //  StateId: null,
      ManageHoursDaysViewModel: null,
      DeleteManageHoursDaysViewModel: null,
      DeleteProviderTag: null,
      CreatedById:null
    };
  }
  savefinances() 
  {
   this.initialize();
   this.providerModel.ProviderTag = [];
   this.__PushAllTagsInObject = [];
   this.__PushDeleteTagsInObject = [];
    this.addtags.forEach(element => {
     this.__PushAllTagsInObject.push({
       TypeCode: element.TypeCode,
       MasterCode: element.MasterCode
     });
   });
   if (this.__PushAllTagsInObject != undefined) {
     this.__PushAllTagsInObject.forEach(element => {
       this.__AllMasterCode.push(element.MasterCode);
       this.__AllTypeCode.push(element.TypeCode);
     })
   }
   //delete tags
   this.deletetags.forEach(element => {
     this.__PushDeleteTagsInObject.push({
       TypeCode: element.TypeCode,
       MasterCode: element.MasterCode
     });
   });
   if (this.__PushDeleteTagsInObject != undefined) {
     this.__PushDeleteTagsInObject.forEach(element => {
       this.__AllMasterCode.push(element.MasterCode);
       this.__AllTypeCode.push(element.TypeCode);
     })
   }

   this.providerModel.ProviderTag = this.__PushAllTagsInObject;
   this.providerModel.ProviderUserId = this.providerUserId;
   this.providerModel.DeleteProviderTag = this.__PushDeleteTagsInObject;
   this.providerModel.CreatedById=localStorage.getItem("LoginUserId");
   this.providerModel.MinAvgFee=this.MinAvgFee;
   this.providerModel.MaxAvgFee=this.MaxAvgFee;
   this.providerModel.SlidingScale=this.SlidingScale;
  this.providerModel.OutOfNetworkFA=this.OutOfNetworkFA;
   this.spinnerService.show();
   this.providerService.SaveFinances(this.appSettingService.getBaseUrl() + 'SaveFinances', this.providerModel).subscribe(response => {

     if (response.Message = "Success") {
       this.spinnerService.hide();
       this.toasterService.success('Updated successfully.')
     }
     else {
       this.toasterService.error('Something went wrong.')
     }
   });
  }

}
