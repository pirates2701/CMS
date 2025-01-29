import { Component, OnInit } from '@angular/core';
import { AdminService } from '../../../../Services/AdminService';
import { AppSettingsService } from '../../../../Services/App-settings.Service';
import { MasterPages } from '../../../../Enum/Enums';
import { forEach } from '@angular/router/src/utils/collection';
import { DomSanitizer } from '@angular/platform-browser';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
@Component({
  selector: 'app-dbhelp',
  templateUrl: './dbhelp.component.html',
  styleUrls: ['./dbhelp.component.scss']
})
export class DbhelpComponent implements OnInit {
  DynamicPageContent = [];
  CurrentContent: any;
  constructor(private AdminService: AdminService, private setting: AppSettingsService, private _DomSanitizer: DomSanitizer, private spinnerService: Ng4LoadingSpinnerService) {
    this.spinnerService.show();
    this.ConsumerStaticpage();
  }

  ngOnInit() {
  }
  ConsumerStaticpage() {
    var pagecode = localStorage.getItem('PageContent')
    this.AdminService.GetDynamicPageContent(this.setting.getBaseUrl() + 'StaticPages/GetDynamicPageContent?pagecode=' + pagecode).subscribe(response => {
      if (response.data.DynamicPagesContentModel != null) {
        this.CurrentContent = this._DomSanitizer.bypassSecurityTrustHtml(response.data.DynamicPagesContentModel.PageContent)
      }
      else {
        this.CurrentContent = "No data to display!"
        localStorage.setItem('PageContent', "")
      }
      this.spinnerService.hide();
    })

  }
}
