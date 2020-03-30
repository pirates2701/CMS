import { Component, OnInit } from '@angular/core';
import { ProviderService } from '../../Services/Provider.Service';
import { AppSettingsService } from '../../Services/App-settings.Service';
import { ToastrService } from 'ngx-toastr';
import { Router, ActivatedRoute } from '@angular/router';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
@Component({
  selector: 'app-payment-redirection',
  templateUrl: './payment-redirection.component.html',
  styleUrls: ['./payment-redirection.component.scss']
})
export class PaymentRedirectionComponent implements OnInit {

  MembershipPlansId=localStorage.getItem('MembershipPlansId');
  ProviderUsersId=localStorage.getItem('ProviderUsersId');
  ExecuteUrl=localStorage.getItem('ExecuteUrl');

  constructor(private ProviderService: ProviderService, private setting: AppSettingsService, private toastr: ToastrService ,private router: Router, private route: ActivatedRoute,private spinnerService: Ng4LoadingSpinnerService) 
  {
    console.log("-------------------- MembershipPlansId ------------------",this.MembershipPlansId);
    console.log("-------------------- ProviderUsersId ------------------",this.ProviderUsersId);
    console.log("-------------------- ExecuteUrl ------------------",this.ExecuteUrl);

   }

  ngOnInit() {
    this.ProviderService.postCreateUrl(this.setting.getBaseUrl() + 'Payment/PaypalCancelUrl?MembershipPlansId=' + this.MembershipPlansId+'&ProviderUsersId=' + this.ProviderUsersId+'&ExecuteUrl=' + this.ExecuteUrl).subscribe(response => {  
      this.spinnerService.show();
      this.toastr.error("Payment Cancelled or error occured");
      this.spinnerService.hide();
      localStorage.setItem('MembershipPlansId','');
      localStorage.setItem('ProviderUsersId','');
      localStorage.setItem('ExecuteUrl','');
      this.router.navigate(['/dbmodule/dbmembershipplan']);
    })
  }

}
