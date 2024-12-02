import { Component, OnInit } from '@angular/core';
import { AppSettingsService } from '../../../Services/App-settings.Service';
import { AdminService } from '../../../Services/AdminService';
import { MasterAdminPermission } from '../../../Enum/Enums';

@Component({
  selector: 'app-adminsidebar',
  templateUrl: './adminsidebar.component.html',
  styleUrls: ['./adminsidebar.component.scss']
})
export class AdminsidebarComponent implements OnInit {
  AdminUserId = localStorage.getItem("LoginUserId");
  ManageUser = false;
  ManageTags = false;
  MembershipPlan = false;
  Payments = false;
  Blogs = false;
  StaticPages = false;
  constructor(private AdminService: AdminService, private appSettingService: AppSettingsService) {
    this.AdminService.GetActiveTabs(this.appSettingService.getBaseUrl() + 'AdminDashboard/GetActiveTabs?Id=' + this.AdminUserId).subscribe(response => {

      response.data.PermissionsModel.forEach(element => {

        if (element.TabName == MasterAdminPermission.ManageUser) {
          this.ManageUser = true;
        }
        if (element.TabName == MasterAdminPermission.ManageTags) {
          this.ManageTags = true;
        }
        if (element.TabName == MasterAdminPermission.MembershipPlan) {
          this.MembershipPlan = true;
        }
        if (element.TabName == MasterAdminPermission.Payments) {
          this.Payments = true;
        }
        if (element.TabName == MasterAdminPermission.Blogs) {
          this.Blogs = true;
        }
        if (element.TabName == MasterAdminPermission.StaticPages) {
          this.StaticPages = true;
        }
      })
    });
  }

  ngOnInit() {
  }
  remainopen(e) {
    e.stopPropagation();
  }
}
