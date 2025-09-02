import { Component, OnInit } from '@angular/core';
import { AdminService } from '../../../../Services/AdminService';
import { AppSettingsService } from '../../../../Services/App-settings.Service';
import { MasterPages } from '../../../../Enum/Enums';
import { forEach } from '@angular/router/src/utils/collection';
import { DomSanitizer } from '@angular/platform-browser';
@Component({
  selector: 'app-dbstaticpage',
  templateUrl: './dbstaticpage.component.html',
  styleUrls: ['./dbstaticpage.component.scss']
})
export class DbstaticpageComponent implements OnInit {
  DynamicPageContent = [];
  CurrentContent: any;
  constructor(private AdminService: AdminService, private setting: AppSettingsService, private _DomSanitizer: DomSanitizer) {
    this.ConsumerStaticpage();
  }

  ngOnInit() {
  }
  ConsumerStaticpage() {
    var pagecode = localStorage.getItem('PageContent')
    this.AdminService.GetDynamicPageContent(this.setting.getBaseUrl() + 'StaticPages/GetDynamicPageContent?pagecode=' + pagecode).subscribe(response => {

      if (response.data.DynamicPagesContentModel != null)
        this.CurrentContent = this._DomSanitizer.bypassSecurityTrustHtml(response.data.DynamicPagesContentModel.PageContent)
      else
        this.CurrentContent = "No data to display!"
      //localStorage.setItem('PageContent', "")
    })
  }
}
