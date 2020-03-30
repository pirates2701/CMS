import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MusServiceService } from '../../services/mus-service.service';
import { AppSettingsService } from '../../../Services/App-settings.Service';
import { ContentsModel, MUSModelForTitle } from '../../ViewModel/uploadPhotoVideo';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-readmorecontent',
  templateUrl: './readmorecontent.component.html',
  styleUrls: ['./readmorecontent.component.scss']
})
export class ReadmorecontentComponent implements OnInit {

  contentId: string;
  contentdetailsModel: ContentsModel = {};
  TitleURLModel: MUSModelForTitle;
  title: string;
  contentText = '';
  LMargin: string;
  RMargin: string;
  constructor(private route: ActivatedRoute,
    private router: Router,
    private musService: MusServiceService,
    private spinnerService: Ng4LoadingSpinnerService,
    private appSettingService: AppSettingsService,
    private toastr: ToastrService) {
    this.route.params.subscribe(params => {
      //this.contentId = "00000000-0000-0000-0000-000000000000";
     this.contentId = params['Id'];
     this.title =this.route.snapshot.params.Title;
    });
  }

  ngOnInit() {
    if (localStorage.getItem('isContent') === 'true') {
      this.GetMUSContentsById();
      // if (this.contentId != undefined && this.contentId != null) {
      //   this.GetMUSContentsById();
      // }

    } else {
      this.GetHeaderContentDetail();
    }
  }

  GetMUSContentsById() {
  
    this.spinnerService.show();
    this.musService.GetMUSContentsById(this.appSettingService.getBaseUrl() + 'MUS/GetMUSContentsById?contentId=' + this.contentId + '&title=' + this.title).subscribe(response => {
      if (response.responseData != null) {
        if (response.responseData.length > 1) {
          response.responseData = response.responseData.filter(x=> x.DomainName == window.location.hostname);
          if(response.responseData.length>0)
          {
            this.title = response.responseData[0].Title;
            this.contentText = response.responseData[0].ContentText;
            this.LMargin = response.responseData[0].LeftMargin;
            this.RMargin = response.responseData[0].RightMargin;
          }
        }
        else {
          this.title = response.responseData[0].Title;
          this.contentText = response.responseData[0].ContentText;
          this.LMargin = response.responseData[0].LeftMargin;
          this.RMargin = response.responseData[0].RightMargin;
        }
        this.spinnerService.hide();
      }
      else {
        this.spinnerService.hide();
        this.router.navigate(['/mus-module/viewpage']);
      }
    }, err => {
      this.toastr.error('Something went wrong');
      this.spinnerService.hide();
    });
  }

  

  GetHeaderContentDetail() {
    this.musService.GetHeaderContentDetail(this.appSettingService.getBaseUrl() + 'MUS/GetHeaderContentDetail?MusSiteId=' + localStorage.getItem('musSiteId')).subscribe(response => {
      this.title = null;
      this.contentText = response.responseData.HeaderContentText;
      this.spinnerService.hide();
    }, err => {
      this.toastr.error('Something went wrong');
      this.spinnerService.hide();
    });
  }

  onBackClick() {
    if (localStorage.getItem('isViewPage') === 'true') {
      localStorage.removeItem('isViewPage');
      this.router.navigate(['/mus-module/viewpage']);
    }
    else {
      this.router.navigate(['/mus-module/basic-content']);
    }
  }

}
