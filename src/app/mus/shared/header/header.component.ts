import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { Router } from '@angular/router';
import { ProviderService } from '../../../Services/Provider.Service';
import { ToastrService } from 'ngx-toastr';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { ConsumerService } from '../../../Services/ConsumerService';
import { AppSettingsService } from '../../../Services/App-settings.Service';
import { AuthenticationService } from '../../../Services/Authentication.Service';
import { FormBuilder } from '@angular/forms';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {

  providerInformation: any = {};
  ProviderImage: string;
  providerUserId = localStorage.getItem("providerUserId");
  constructor(private router: Router, private providerService: ProviderService, private toasterService: ToastrService, private spinnerService: Ng4LoadingSpinnerService, private consumerService: ConsumerService, private appSettingService: AppSettingsService, private authenticationService: AuthenticationService, private formBuilder: FormBuilder) {

    if (localStorage.getItem("redirectedproviderUserId") != "" && localStorage.getItem("redirectedproviderUserId") != null) {
      this.providerUserId = localStorage.getItem("redirectedproviderUserId");
    }
    // this.initialize();
    this.providerService.GetProviderDetails(this.appSettingService.getBaseUrl() + 'GetCurrentLoginProviderDetails?providerUserId=' + this.providerUserId).subscribe(response => {

      this.providerInformation = response.data.CurrentLoginProviderViewModel[0];
      if (this.providerInformation != undefined)
        this.providerInformation.PhotoPath = this.appSettingService.getImageUrl() + "/" + response.data.CurrentLoginProviderViewModel[0].PhotoPath;
      // this.createForm();
    });
  }

  @Output() showToggle: EventEmitter<any> = new EventEmitter<any>();
  ngOnInit() {
  }

  count: number = 0
  public menuclose(): void {
    this.count = this.count + 1;
    if (this.count % 2 == 0) {
      this.showToggle.emit(false);
    }
    else {
      this.showToggle.emit(true);
    }
  }
  logoutProvider() {
    this.authenticationService.logout()
    this.router.navigate(['/providerhome']);
  }

}
