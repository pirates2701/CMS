import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AppSettingsService } from '../../../Services/App-settings.Service';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { ToastrService } from 'ngx-toastr';
import { ContentsModel } from '../../../mus/ViewModel/uploadPhotoVideo';
import { AdminService } from '../../../Services/AdminService';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-admin-full-announcements',
  templateUrl: './admin-full-announcements.component.html',
  styleUrls: ['./admin-full-announcements.component.scss']
})
export class AdminFullAnnouncementsComponent implements OnInit {

  contentId: string;
  contentdetailsModel: ContentsModel = {};
  title: string;
  contentText :any= '';
  //headerContentText: string;
  constructor(private route: ActivatedRoute,
    private router: Router,
    private adminService: AdminService,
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
    this.adminService.EditAnnouncement(this.appSettingService.getBaseUrl() + 'AdminBlogs/GetAnnouncementById?announcementId=' + localStorage.getItem('AnnouncementsID')).subscribe(response => {
      this.title = response.data.AnnouncementModel.Title;
      this.contentText = this._DomSanitizer.bypassSecurityTrustHtml(response.data.AnnouncementModel.Content);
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
      this.router.navigate(['/admin/adminannoucements']);
    // }
    // else {
    //   this.router.navigate(['/mus-module/basic-content']);
    // }
  }

}
