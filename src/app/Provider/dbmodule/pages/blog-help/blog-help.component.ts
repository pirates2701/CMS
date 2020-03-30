import { Component, OnInit } from '@angular/core';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { AppSettingsService } from '../../../../Services/App-settings.Service';
import { ToastrService } from 'ngx-toastr';
import { ProviderService } from '../../../../Services/Provider.Service';

@Component({
  selector: 'app-blog-help',
  templateUrl: './blog-help.component.html',
  styleUrls: ['./blog-help.component.scss']
})
export class BlogHelpComponent implements OnInit {

  helptext = '';
  constructor(
    private providerService: ProviderService,
    private spinnerService: Ng4LoadingSpinnerService,
    private appSettingService: AppSettingsService,
    private toastr: ToastrService) { }

  ngOnInit() {
    this.spinnerService.show();
    this.GetHeaderContentDetail();
    this.providerService.componentMethodCallSource.next({ color: 'none' });
  }

  GetHeaderContentDetail() {
    this.providerService.GetBlogHelpContent(this.appSettingService.getBaseUrl() + 'GetBlogHelpContent').subscribe(response => {
      this.helptext = response.responseData.PageContent;
      this.spinnerService.hide();
    }, err => {
      this.toastr.error('Something went wrong');
      this.spinnerService.hide();
    });
  }


}
