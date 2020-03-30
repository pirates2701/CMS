import { Component, OnInit, ViewChild } from '@angular/core';
import { ProviderService } from '../../../Services/Provider.Service';
import { AppSettingsService } from '../../../Services/App-settings.Service';
import { Router, ActivatedRoute } from '@angular/router';
import { MembershipPlanModel } from '../../../Models/Provider/ProviderModel';
import { smallDialogComponent } from '../../../components/Dialog/small-dialog/small-dialog.component';
import { AdminService } from '../../../Services/AdminService';
import { ToastrService } from 'ngx-toastr';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';

@Component({
  selector: 'app-adminmembershipplan',
  templateUrl: './adminmembershipplan.component.html',
  styleUrls: ['./adminmembershipplan.component.scss']
})




export class AdminmembershipplanComponent implements OnInit {
  @ViewChild('DeletePlanPopUp') diagLoginPlanDelete: smallDialogComponent;
  DeleteId: any;
  MembershipPlanData: MembershipPlanModel[];
  MembershipPlanResult = [];
  PageLength: any = true;
  length: any;
  noOfRows: any;
  MembershipPlanResult1 = [];
  ShowHideStripeCoupon:boolean=false;
  constructor(private ProviderService: ProviderService, private setting: AppSettingsService, private router: Router, private AdminService: AdminService, private toastr: ToastrService,private spinnerService: Ng4LoadingSpinnerService) {
    localStorage.setItem("EditPlanId", "");
    this.spinnerService.show();
    this.getmembershiplist();
  }

  ngOnInit() {
  }

  EditPlan(id) {
    localStorage.setItem("EditPlanId", id);
    this.router.navigate(['/admin/addmembershipplan']);
  }
  getmembershiplist() {
    this.ProviderService.MembershipPlanList(this.setting.getBaseUrl() + 'ProviderMembershipPlan/GetMembershipPlans').subscribe(response => {

      if (!response.data.MembershipPlans) {
        this.PageLength = false;
      }


      this.length = response.data.MembershipPlans.length;
      this.noOfRows =3;
      let i, j, temparray, chunk = this.noOfRows;
      this.MembershipPlanResult=[];
      for (i = 0, j = response.data.MembershipPlans.length; i < j; i += chunk) {
        let result=response.data.MembershipPlans.slice(i, i + chunk).map(x=>{
      if(x.PlanIncludes!=null)
      {
        x.PlanIncludes=x.PlanIncludes.split(";");
      }
        //x.ShowHideStripeCoupon=response.data.MembershipPlans[chunk].ShowHideStripeCoupon;
        })
        this.MembershipPlanResult.push(response.data.MembershipPlans.slice(i, i + chunk));
        // do whatever
        console.log(this.MembershipPlanResult);
      }
      // response.data.MembershipPlans.forEach(element => {
      //   this.MembershipPlanData = response.data.MembershipPlans;
      //   this.length = response.data.MembershipPlans.length;
      //   this.noOfRows = Math.ceil(this.length / 3);
      //   this.MembershipPlanResult1 = new Array<object>(this.noOfRows);
      //   if (element.PlanIncludes != null) {
      //     debugger;
      //     this.MembershipPlanResult1.push(
      //       {
      //         Id: element.Id,
      //         PlanType: element.PlanType,
      //         PlanDescription: element.PlanDescription,
      //         PlanPrize: element.PlanPrize,
      //         PlanSpanOfTime: element.PlanSpanOfTime,
      //         PlanIncludes: element.PlanIncludes.split(","),
      //         PlanIncludesId: element.PlanIncludesId.split(","),
      //       }
      //     )
      //   }
      //   this.MembershipPlanResult.push(this.MembershipPlanResult1);
      // });
      this.spinnerService.hide();
    });
  }

  OpenDeleteFullPlanDialog(Id) {
    this.DeleteId = Id;
    this.diagLoginPlanDelete.openDialog();
  }

  YesPlan() {

    //this.AddTags.Id=this.DeleteId;
    //this.AddTags.CreatedById=this.AdminUserId;
    this.AdminService.DeleteFullPlan(this.setting.getBaseUrl() + 'MembershipPlans/DeletePlan?Id=' + this.DeleteId).subscribe(response => {
      if (response.StatusCode == 200) {
        this.diagLoginPlanDelete.onNoClick();
        this.MembershipPlanResult = [];
        this.getmembershiplist();
        this.router.navigate(['admin/adminmembershipplan']);
        this.toastr.success("Plan Deleted Successfully");
      }
      else
        this.toastr.error("Something went wrong");
    })
  }
  NoPlan() {
    this.diagLoginPlanDelete.onNoClick();
  }
  GetcheckboxValue(data){
    debugger;
    this.ShowHideStripeCoupon=data.checked;
    // this.MembershipPlanResult.forEach(items => {
    //   let count = items.filter(x => x.Id === PlanId).length;
    //   if (count > 0) {
    //     if(items.filter(x => x.Id === PlanId)[0].ShowHideStripeCoupon==false)
    //     {
    //       this.StripeData.CouponCode="";
    //     }
    //     else
    //     {
    //     this.StripeData.CouponCode=items.filter(x => x.Id === PlanId)[0].StripeCouponCode.toString();
    //     }
    //   }
    // })
    //this.EnableCheckBox=true;
    // this.Checked=data.checked;
    // if( this.Checked==false){
     let ShowHideStripeCoupondata:any={};
     ShowHideStripeCoupondata.PlanId=data.source.id;
     ShowHideStripeCoupondata.ShowHideStripeCoupon =data.checked;
 
    // Availabilitydata.ProviderId=localStorage.getItem("providerUserId");
    this.AdminService.ShowHideStripeCoupon(this.setting.getBaseUrl() + 'MembershipPlans/ShowHideStripeCoupon',ShowHideStripeCoupondata).subscribe(response => {
     
      if(response.StatusCode==200){
        this.toastr.success("Coupon Updated Successfully");
        }
       else
         this.toastr.error("Something went wrong");
       });
    }
  //}
}