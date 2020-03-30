import { Component, OnInit } from '@angular/core';
import { ProviderService } from '../../../../Services/Provider.Service';
import { AppSettingsService } from '../../../../Services/App-settings.Service';
import { BlogsResult } from '../../../../Models/ConsumerModel';
import { MembershipPlanModel } from '../../../../Models/Provider/ProviderModel';
import { Router, ActivatedRoute } from '@angular/router';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { ToastrService } from 'ngx-toastr';


@Component({
  selector: 'app-dbmain',
  templateUrl: './dbmain.component.html',
  styleUrls: ['./dbmain.component.scss']
})
export class DbmainComponent implements OnInit {
  providerUserId = localStorage.getItem("providerUserId");
  providerbasicinformation: any;
  BlogList: BlogsResult[];
  BlogListResult = [];
  MembershipPlanData: MembershipPlanModel[];
  MembershipPlanResult = [];
  AnnouncementDataResult=[];
  Back:boolean=false;
  NoOfWeeks:string="0" ;
  EnableCheckBox:boolean=false;
  Checked:boolean=false;
  HideChecked:boolean=false;
  HasAnyPlan : boolean=false;
  public mask =[ /[1-9]/,/\d/,/\d/]
  WeekSelected:string="0";
  constructor(private providerService: ProviderService, private setting: AppSettingsService,private router: Router,private spinnerService: Ng4LoadingSpinnerService,private toastr: ToastrService) {
    debugger;
    if(localStorage.getItem("redirectedproviderUserId")!="" && localStorage.getItem("redirectedproviderUserId")!=null ){
       
         this.providerUserId=localStorage.getItem("redirectedproviderUserId")
         localStorage.setItem('providerUserId', localStorage.getItem("redirectedproviderUserId"));
         this.Back=true;
    } 
    this.spinnerService.show();
    this.providerService.GetDashboardData(this.setting.getBaseUrl() + 'GetProviderDashboardData?providerUserId=' + this.providerUserId).subscribe(response => {
     debugger;
      this.providerbasicinformation = response.data.ProviderModel;
      if(this.providerbasicinformation.IsAvailable!=null)
      {
      this.Checked=this.providerbasicinformation.IsAvailable;
      }
      else
      {
        this.Checked=false;
      }
      if(this.providerbasicinformation.HideMyProfile!=null)
      {
      this.HideChecked=this.providerbasicinformation.HideMyProfile;
      }
      else
      {
        this.HideChecked=false;
      }
      this.NoOfWeeks=this.providerbasicinformation.NoOfWeeks.toString();
       
      if(this.providerbasicinformation!=undefined) 
      this.providerbasicinformation.ImagePath = this.setting.getImageUrl() + "/" + response.data.ProviderModel.PhotoPath,

        response.data.BlogData.forEach(element => {
          this.BlogList = response.data.BlogData;
          this.BlogListResult.push(
            {
              Name: element.Name,
              Title: element.Title,
              providerImage: this.setting.getImageUrl() + "/" + element.providerImage
            }

          )

        })
        response.data.AnnouncementViewModel.forEach(element=>{

          this.AnnouncementDataResult.push(element)
        });
        debugger;
        response.data.MembershipPlanResult=[];
        response.data.MembershipPlanResult=response.data.MembershipPlans.filter(item => item.Id != "462fe911-399d-4283-3022-08d67c356d94" || item.planavailable!=0);
        this.HasAnyPlan = response.data.MembershipPlanResult.filter(p => p.planavailable === 1).length > 0;
      
        response.data.MembershipPlanResult.forEach(element => {
        debugger
        // this.MembershipPlanData = response.data.MembershipPlans;
        
        this.MembershipPlanResult.push( {
          Id: element.Id,
          PlanType: element.PlanType,
          PlanPrize: element.PlanPrize,
          planavailable:element.planavailable==1?true:false
        });

          // this.HasAnyPlan = this.MembershipPlanResult.filter(p => p.planavailable === true).length > 0;
        
      });
      // for (let i = 0; i < response.data.MembershipPlans.length; i++) {
      //   debugger;
      //   if (response.data.MembershipPlans[i].Id == "462fe911-399d-4283-3022-08d67c356d94" && response.data.MembershipPlans[i].planavailable == 0) {
      //       response.data.MembershipPlanResult.splice(i,1);
      //   }
      // }
       
      this.spinnerService.hide();
    
});
  }

  ngOnInit() {
  }
  OpenHelpPage(PageContent)
  {
    localStorage.setItem('PageContent',PageContent);
    this.router.navigate(['/dbmodule/dbhelp']);
  }

  GoBacktoAdmin(){
     
    this.router.navigate(['/admin/manageuser']);
  }

  GetHidecheckboxValue(data){
    //this.EnableCheckBox=true;
    this.HideChecked=data.checked;
    let HideArray:any={};
    HideArray.HideMyProfile =this.HideChecked;
 
    HideArray.ProviderId=localStorage.getItem("providerUserId");
    this.providerService.SaveProviderWeeklyAvailability(this.setting.getBaseUrl() + 'SaveProviderHideMyProfile',HideArray).subscribe(response => {
     
      if(response.StatusCode==200){
        this.toastr.success("Updated Successfully");
        }
       else
         this.toastr.error("Something went wrong");
       });
  }

  GetcheckboxValue(data){
    debugger;
    this.EnableCheckBox=true;
    this.Checked=data.checked;
    if( this.Checked==false){
    let Availabilitydata:any={};
    Availabilitydata.NoOfWeeks=0;
    Availabilitydata.IsAvailable =this.Checked;
 
    Availabilitydata.ProviderId=localStorage.getItem("providerUserId");
    this.providerService.SaveProviderWeeklyAvailability(this.setting.getBaseUrl() + 'SaveProviderWeeklyAvailability',Availabilitydata).subscribe(response => {
     
      if(response.StatusCode==200){
        this.toastr.success("Availability Updated Successfully");
        }
       else
         this.toastr.error("Something went wrong");
       });
    }
  }
  SaveProviderWeeklyAvailability(){
     
    let data:any={};
  //   if(this.NoOfWeeks==""){
  //        this.toastr.error("Please enter number of weeks !");
  //   }
  //   else{
  //  if(this.NoOfWeeks.indexOf('_')>-1)
  //   data.NoOfWeeks=this.NoOfWeeks.split('_')[0];
  //   else
  //   data.NoOfWeeks=this.NoOfWeeks;
  //   data.IsAvailable =this.Checked;
       data.NoOfWeeks=this.WeekSelected;
    data.ProviderId=localStorage.getItem("providerUserId");
    this.providerService.SaveProviderWeeklyAvailability(this.setting.getBaseUrl() + 'SaveProviderWeeklyAvailability',data).subscribe(response => {
     
      if(response.StatusCode==200){
        this.toastr.success("Availability Updated Successfully");
        }
       else
         this.toastr.error("Something went wrong");
       });

    }
    
  //}




}
