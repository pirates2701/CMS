import { Component, OnInit } from '@angular/core';
import { ProviderService } from '../../Services/Provider.Service';
import { AppSettingsService } from '../../Services/App-settings.Service';
import { ToastrService } from 'ngx-toastr';
import { Router, ActivatedRoute } from '@angular/router';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
@Component({
  selector: 'app-payment-redirection-success',
  templateUrl: './payment-redirection-success.component.html',
  styleUrls: ['./payment-redirection-success.component.scss']
})
export class PaymentRedirectionSuccessComponent implements OnInit {
  MembershipPlansId=localStorage.getItem('MembershipPlansId');
  ProviderUsersId=localStorage.getItem('ProviderUsersId');
  ExecuteUrl=localStorage.getItem('ExecuteUrl');
  constructor(private ProviderService: ProviderService, private setting: AppSettingsService, private toastr: ToastrService, private router: Router, private route: ActivatedRoute,private spinnerService: Ng4LoadingSpinnerService) { }
  
  ngOnInit() {
    this.ProviderService.postCreateUrl(this.setting.getBaseUrl() + 'Payment/PaypalReturnUrl?MembershipPlansId=' + this.MembershipPlansId+'&ProviderUsersId=' + this.ProviderUsersId+'&ExecuteUrl=' + this.ExecuteUrl).subscribe(response => {  
      this.spinnerService.show();
      this.toastr.success("Payment Successfull");
      localStorage.setItem('MembershipPlansId','');
      localStorage.setItem('ProviderUsersId','');
      localStorage.setItem('ExecuteUrl','');
      this.spinnerService.hide();
      this.router.navigate(['/dbmodule/dbmembershipplan']);
    })
  }

}
