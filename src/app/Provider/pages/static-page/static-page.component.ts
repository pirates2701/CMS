import { Component, OnInit } from '@angular/core';
import { AdminService } from '../../../Services/AdminService';
import { AppSettingsService } from '../../../Services/App-settings.Service';
import { MasterPages } from '../../../Enum/Enums';
import { forEach } from '@angular/router/src/utils/collection';
import { DomSanitizer } from '@angular/platform-browser';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { Router, ActivatedRoute } from '@angular/router';
@Component({
  selector: 'app-static-page',
  templateUrl: './static-page.component.html',
  styleUrls: ['./static-page.component.scss']
})
export class StaticPageComponent implements OnInit {
  DynamicPageContent = [];
  CurrentContent: any;
  URL: string;
  obs:boolean=false;
  constructor(private AdminService: AdminService, private setting: AppSettingsService, private _DomSanitizer: DomSanitizer, private spinnerService: Ng4LoadingSpinnerService, private route: ActivatedRoute, private router: Router) {
    this.AdminService.componentMethodCalled$.subscribe(result => {
      debugger
      this.URL = result.Pagename;
      this.obs=true;
      this.ConsumerStaticpage();
    });
    this.ConsumerStaticpage();
  }

  ngOnInit() {
  }
  ConsumerStaticpage() {
    debugger
    this.spinnerService.show();
    this.route.queryParams.subscribe(params => {
      // this.ProviderModelForGettingInfo.Id = "00000000-0000-0000-0000-000000000000";
      debugger
      if(this.obs!=true)
      {
        this.URL = this.route.snapshot.params.PageContent;
      }
    });
    var pagecode = localStorage.getItem('PageContent')
    this.CurrentContent = null;
    //   this.AdminService.GetDynamicPageContent(this.setting.getBaseUrl() + 'StaticPages/GetDynamicPageContent?pagecode='+pagecode).subscribe(response => {

    //       if(response.data.DynamicPagesContentModel!=null)
    //         this.CurrentContent=this._DomSanitizer.bypassSecurityTrustHtml(response.data.DynamicPagesContentModel.PageContent)
    //       else
    //       this.CurrentContent="No data to display!"
    //      setTimeout(() => {
    //       this.spinnerService.hide();
    //     }, 5000);
    // })
    this.AdminService.GetDynamicPageContentByUrl(this.setting.getBaseUrl() + 'StaticPages/GetDynamicPageContentByUrl?pagecode=' + this.URL).subscribe(response => {
      this.CurrentContent="";
      if (response.data.DynamicPagesContentModel != null) {
        if (response.data.DynamicPagesContentModel.PageContent != "") {
          this.CurrentContent = this._DomSanitizer.bypassSecurityTrustHtml(response.data.DynamicPagesContentModel.PageContent)
        }
        else {
          this.CurrentContent = "No data to display!"
        }
      }
      else {
        this.CurrentContent = "No data to display!"
      }
      // setTimeout(() => {
      //   this.spinnerService.hide();
      // }, 5000);
      this.spinnerService.hide();
    })

  }
}
