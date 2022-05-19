import { Component, OnInit } from '@angular/core';
import { AdminService } from '../../../Services/AdminService';
import { AppSettingsService } from '../../../Services/App-settings.Service';
import { MasterAdminPermission } from '../../../Enum/Enums';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
@Component({
  selector: 'app-admindashboard',
  templateUrl: './admindashboard.component.html',
  styleUrls: ['./admindashboard.component.scss']
})
export class AdmindashboardComponent implements OnInit {
  AdminUserId = localStorage.getItem("LoginUserId");
  MembershipPlanList=[];
  ManageUser=false;
  ManageTags=false;
  MembershipPlan=false;
  Payments=false;
  Blogs=false;
  StaticPages=false;
  NumberOfMembers:number;
  PaymentList=[];
  constructor(private setting: AppSettingsService, private AdminService: AdminService,private spinnerService: Ng4LoadingSpinnerService) { 
    this.spinnerService.show();
    this.getpermissiontouser();
    this.getdashboarddata();
    
  }

  ngOnInit() {
  }
  getdashboarddata()
  {
    debugger
    this.AdminService.GetDashBoardData(this.setting.getBaseUrl() + 'AdminDashboard/GetDashBoardData?Id='+this.AdminUserId).subscribe(response => {
     debugger
      response.data.MembershipPlans.forEach(element => {
       
        this.MembershipPlanList.push(element);
      });
      debugger
      this.NumberOfMembers=response.data.NumberOfMembers;
      response.data.GetPayment.forEach(element => {
        this.PaymentList.push(element);
      });
      this.spinnerService.hide();
    })
  }
  getpermissiontouser()
  {
    this.AdminService.GetActiveTabs(this.setting.getBaseUrl() + 'AdminDashboard/GetActiveTabs?Id='+this.AdminUserId).subscribe(response => {
      
      response.data.PermissionsModel.forEach(element => {
         
        if (element.TabName == MasterAdminPermission.ManageUser) {
          this.ManageUser=true;
        }
        if (element.TabName == MasterAdminPermission.ManageTags) {
          this.ManageTags=true;
        }
        if (element.TabName == MasterAdminPermission.MembershipPlan) {
          this.MembershipPlan=true;
        }
        if (element.TabName == MasterAdminPermission.Payments) {
          this.Payments=true;
        }
        if (element.TabName == MasterAdminPermission.Blogs) {
          this.Blogs=true;
        }
        if (element.TabName == MasterAdminPermission.StaticPages) {
          this.StaticPages=true;
        }
      })
    });
  }
}
