import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { AdminService } from '../../../Services/AdminService';
@Component({
  selector: 'app-profooter',
  templateUrl: './profooter.component.html',
  styleUrls: ['./profooter.component.scss']
})
export class ProfooterComponent implements OnInit {
  pagecontentid: string = null;
  pageid: string = null;
  constructor(private router: Router,private adminService: AdminService, private spinnerService: Ng4LoadingSpinnerService) { }

  ngOnInit() {
  }
  // OpenStaticPage(PageContent)
  // {
  //   localStorage.setItem('PageContent',PageContent);
  //   this.router.navigate(['/StaticPage']);
  //   window.location.reload();
  // }
  OpenStaticPage(PageContent)
  {
    debugger
    // localStorage.setItem('PageContent',PageContent);
    // let url: string = "ConsumerStaticpage/" + PageContent;
    // this.router.navigateByUrl(url);
    this.spinnerService.show();
  this.pageid = this.getPageContentId(PageContent);
  //localStorage.setItem('PageContent', PageContent);
  localStorage.setItem('PageContent', this.pageid);
  let url: string = "StaticPage/" + PageContent;
  this.router.navigateByUrl(url);
  this.adminService.componentMethodCallSource.next({Pagename: PageContent});
  }
  getPageContentId(PageContent) {
    this.pagecontentid = null;
    switch (PageContent) {
      
      case 'Mission':
      this.pagecontentid = '15';
      break;
      case 'What-are-we':
      this.pagecontentid = '16';
      break;
      case 'Training-CE':
      this.pagecontentid = '17';
      break;
      case 'Board-meetings':
      this.pagecontentid = '18';
      break;
      case 'Board-members':
      this.pagecontentid = '19';
      break;
      default: 0;
    }
    return this.pagecontentid;
  }
  
}
