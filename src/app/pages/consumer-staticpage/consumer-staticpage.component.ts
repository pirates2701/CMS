import { Component, OnInit } from '@angular/core';
import { AdminService } from '../../Services/AdminService';
import { AppSettingsService } from '../../Services/App-settings.Service';
import { DomSanitizer } from '@angular/platform-browser';
import { Router, ActivatedRoute } from '@angular/router';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
@Component({
  selector: 'app-consumer-staticpage',
  templateUrl: './consumer-staticpage.component.html',
  styleUrls: ['./consumer-staticpage.component.scss']
})
export class ConsumerStaticpageComponent implements OnInit {
DynamicPageContent=[];
CurrentContent:any;
URL: string;
obs:boolean=false;
  constructor(private AdminService: AdminService, private setting: AppSettingsService,private _DomSanitizer: DomSanitizer, private route: ActivatedRoute, private router: Router,private spinnerService: Ng4LoadingSpinnerService) { 
    debugger
    this.AdminService.componentMethodCalled$.subscribe(result => {
      debugger      
      this.URL = result.Pagename;
      this.obs=true;
      this.ConsumerStaticpage();
    });
    this.ConsumerStaticpage();
  }

  ngOnInit() {
    debugger
  }
  ConsumerStaticpage()
  {
    this.route.queryParams.subscribe(params => {
      // this.ProviderModelForGettingInfo.Id = "00000000-0000-0000-0000-000000000000";
      debugger
      if(this.obs!=true)
      {
        this.URL = this.route.snapshot.params.PageContent;
      }
    });
    var pagecode=localStorage.getItem('PageContent')
    if(pagecode==null){
      this.route.queryParams.subscribe(params => {
        pagecode = this.route.snapshot.params.PageContent;
      });
    }
    this.CurrentContent = null;
  //   this.AdminService.GetDynamicPageContent(this.setting.getBaseUrl() + 'StaticPages/GetDynamicPageContent?pagecode='+pagecode).subscribe(response => {
 
  //       if(response.data.DynamicPagesContentModel!=null)
  //       {
  //         this.CurrentContent=this._DomSanitizer.bypassSecurityTrustHtml(response.data.DynamicPagesContentModel.PageContent)

        
  //       }
  //       else
  //       this.CurrentContent="No data to display!"

  //       setTimeout(() => {
  //         this.spinnerService.hide();
  //       }, 5000);
        
  // })
      this.AdminService.GetDynamicPageContentByUrl(this.setting.getBaseUrl() + 'StaticPages/GetDynamicPageContentByUrl?pagecode='+this.URL).subscribe(response => {
        this.spinnerService.show();
        this.CurrentContent="";
        if(response.data.DynamicPagesContentModel!=null)
        {
          if(response.data.DynamicPagesContentModel.PageContent!="")
          {
          this.CurrentContent=this._DomSanitizer.bypassSecurityTrustHtml(response.data.DynamicPagesContentModel.PageContent)
          }
          else
          {
            this.CurrentContent="No data to display!"
          }
        
        }
        else
        this.CurrentContent="No data to display!"

        // setTimeout(() => {
        //   this.spinnerService.hide();
        // }, 5000);
        this.spinnerService.hide();  
  })
  
  }
}
