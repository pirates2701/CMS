import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AppSettingsService } from '../../../../Services/App-settings.Service';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { ToastrService } from 'ngx-toastr';
import { DomSanitizer } from '@angular/platform-browser';
import { ProviderService } from '../../../../Services/Provider.Service';

@Component({
  selector: 'app-provider-full-announcements',
  templateUrl: './provider-full-announcements.component.html',
  styleUrls: ['./provider-full-announcements.component.scss']
})
export class ProviderFullAnnouncementsComponent implements OnInit {

  contentId: string;
  title: string;
  contentText :any= '';
  callbackUrl:string;
  IsAddLink:boolean=false;
  //headerContentText: string;
  constructor(private route: ActivatedRoute,
    private router: Router,
    private providerService: ProviderService,
    private spinnerService: Ng4LoadingSpinnerService,
    private appSettingService: AppSettingsService, 
    private _DomSanitizer: DomSanitizer,
    private toastr : ToastrService) {
    this.route.params.subscribe(params => {
      this.contentId = params['Id'];
    });
  }

  ngOnInit() {
    // if (localStorage.getItem('isContent') === 'true') {
    //   this.GetMUSContentsById();
    // } else {
    //   this.GetHeaderContentDetail();
    // }
    this.GetAnnouncementsById();
  }

  GetAnnouncementsById() {
    debugger;
    this.spinnerService.show();
    this.providerService.GetProviderAnnouncementById(this.appSettingService.getBaseUrl() + 'GetProviderAnnouncementById?announcementId=' + localStorage.getItem('AnnouncementsID')).subscribe(response => {
      this.title = response.data.AnnouncementModel.Title;
      this.contentText = this._DomSanitizer.bypassSecurityTrustHtml(response.data.AnnouncementModel.Content);
      this.callbackUrl=this.appSettingService.getBaseUrl() + 'Account/ShareContractsAndHipaaAssurancesLink?userid='+localStorage.getItem('providerUserId')+ '&announcementid=' + localStorage.getItem('AnnouncementsID');
      this.IsAddLink=response.data.AnnouncementModel.IsAddLink;
      this.spinnerService.hide();
    }, err => {
      this.toastr.error('Something went wrong');
      this.spinnerService.hide();
    });
  }

  // GetHeaderContentDetail() {
  //   this.musService.GetHeaderContentDetail(this.appSettingService.getBaseUrl() + 'MUS/GetHeaderContentDetail?MusSiteId=' + localStorage.getItem('musSiteId')).subscribe(response => {
  //     this.title = null;
  //     this.contentText = response.responseData.HeaderContentText;
  //     this.spinnerService.hide();
  //   }, err => {
  //     this.toastr.error('Something went wrong');
  //     this.spinnerService.hide();
  //   });
  // }

  onBackClick() {
    //if (localStorage.getItem('isViewPage') === 'true') {
      localStorage.removeItem('AnnouncementsID');
      this.router.navigate(['/dbmodule/dbannouncement']);
    // }
    // else {
    //   this.router.navigate(['/mus-module/basic-content']);
    // }
  }
  Confirm()
  {
    window.open(this.callbackUrl,'_blank');
  }
}
