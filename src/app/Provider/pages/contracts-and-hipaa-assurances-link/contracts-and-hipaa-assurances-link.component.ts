import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AdminService } from '../../../Services/AdminService';
import { AppSettingsService } from '../../../Services/App-settings.Service';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-contracts-and-hipaa-assurances-link',
  templateUrl: './contracts-and-hipaa-assurances-link.component.html',
  styleUrls: ['./contracts-and-hipaa-assurances-link.component.scss']
})
export class ContractsAndHipaaAssurancesLinkComponent implements OnInit {
  pageFlag:string="True";
  userId:string;
  announcementid:string;
  constructor(private activatedRoute: ActivatedRoute, private adminService: AdminService, private appSettingService: AppSettingsService, private spinnerService: Ng4LoadingSpinnerService, private toasterService: ToastrService,private router: Router) 
  { 
    debugger;
    this.activatedRoute.queryParams.subscribe(params => {
      this.userId = this.activatedRoute.snapshot.queryParams.userid;
      this.announcementid=this.activatedRoute.snapshot.queryParams.announcementid;
      this.pageFlag=this.activatedRoute.snapshot.params.pageFlag;
    });
    // this.adminService.ShareContractsAndHipaaAssurancesLink(this.appSettingService.getBaseUrl() + 'Account/ShareContractsAndHipaaAssurancesLink?userId='+this.userId +'&announcementid='+this.announcementid).subscribe(response => {         
    //   this.pageFlag=response.data.PageOpenFlag;
    //   if (response.Boolean = true) {
    //   }
    //   else {
    //     this.spinnerService.hide();
    //     this.toasterService.error('Something went wrong');
    //   }
    // });
  }

  ngOnInit() {
  }

}
