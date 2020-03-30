import { Component, OnInit, ViewChild } from '@angular/core';
import { DialogContentExample } from '../Dialog/Dialog.Component';
import { MatDialog } from '@angular/material';
import { Router, ActivatedRoute } from '@angular/router';
import { AdminService } from '../../Services/AdminService';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent implements OnInit {
  @ViewChild('TemplateTermsOfUse') diagTermsOfUse: DialogContentExample;
  @ViewChild('TemplateWebsitePolicy') diagWesitePolicy: DialogContentExample;
  @ViewChild('GoodStuff') diagGoodStuff: DialogContentExample;
  pagecontentid: string = null;
  pageid: string = null;
  constructor(private router: Router ,private adminService: AdminService, private spinnerService: Ng4LoadingSpinnerService)
  {

  }
  ngOnInit() {
  }
  TermsOfUse() {
    this.diagTermsOfUse.openDialog();
  }
  WebsitePolicy() {
    this.diagWesitePolicy.openDialog();
  }
  GoodStuffAboutUs(){
    this.diagGoodStuff.openDialog();
  }
  closeTermsOfUse(){
    this.diagTermsOfUse.onNoClick();
  }
  closeWebsitePolicy(){
    this.diagWesitePolicy.onNoClick();
  }
  OpenStaticPage(PageContent)
{debugger
  // localStorage.setItem('PageContent',PageContent);
  // let url: string = "ConsumerStaticpage/" + PageContent;
  // this.router.navigateByUrl(url);
  this.spinnerService.show();
  this.pageid = this.getPageContentId(PageContent);
  //localStorage.setItem('PageContent', PageContent);
  localStorage.setItem('PageContent', this.pageid);
  let url: string = "ConsumerStaticpage/" + PageContent;
  this.router.navigateByUrl(url);
  this.adminService.componentMethodCallSource.next({Pagename: PageContent});
  //window.location.reload();
}
getPageContentId(PageContent) {
  this.pagecontentid = null;
  switch (PageContent) {
    
    case 'Terms-of-Use':
    this.pagecontentid = '4';
    break;
    case 'Website-Policy':
    this.pagecontentid = '5';
    break;
    case 'Good-Stuff-About-Us':
    this.pagecontentid = '6';
    break;
    case 'HIPAA':
    this.pagecontentid = '7';
    break;
    default: 0;
  }
  return this.pagecontentid;
}
}
export class DialogContentExampleDialog { }

