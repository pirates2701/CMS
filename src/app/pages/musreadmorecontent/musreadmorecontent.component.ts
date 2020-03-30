import { Component, OnInit } from '@angular/core';
import { ContentsModel } from '../../mus/ViewModel/uploadPhotoVideo';
import { ActivatedRoute, Router } from '@angular/router';
import { MusServiceService } from '../../mus/services/mus-service.service';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { AppSettingsService } from '../../Services/App-settings.Service';
import { ToastrService } from 'ngx-toastr';
import { WindowService } from 'ngx-wow';

@Component({
  selector: 'app-musreadmorecontent',
  templateUrl: './musreadmorecontent.component.html',
  styleUrls: ['./musreadmorecontent.component.scss']
})
export class MusreadmorecontentComponent implements OnInit {

  contentId: string;
  contentdetailsModel: ContentsModel = {};
  title: string;
  contentText = '';
  LMargin: string;
  RMargin: string;
  //headerContentText: string;
  showContent = false;
  backgroundColor: string;
  constructor(private route: ActivatedRoute, private toastr: ToastrService,
    private router: Router, private musService: MusServiceService, private spinnerService: Ng4LoadingSpinnerService, private appSettingService: AppSettingsService) {
    // this.route.params.subscribe(params => {
    // });
    this.route.params.subscribe(params => {
    //   this.contentId = "00000000-0000-0000-0000-000000000000";
    //  this.title = this.route.snapshot.params.Id;
    this.contentId = params['Id'];
    this.title =this.route.snapshot.params.Title;
   });
  
}

  ngOnInit() {
    this.GetMUSContentsById();
    this.backgroundColor =  localStorage.getItem('backgroundColor');
  }

  GetMUSContentsById() {
    this.spinnerService.show();
      this.musService.GetMUSContentsById(this.appSettingService.getBaseUrl() + 'MUS/GetMUSContentsById?contentId='+ this.contentId + '&title=' + this.title).subscribe(response => {
        if (response.responseData != null) {
          this.showContent = true;
          if (response.responseData.length > 1) {
            response.responseData = response.responseData.filter(x=> x.DomainName == window.location.hostname);
            if(response.responseData.length > 0)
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
        else{
          this.spinnerService.hide();
          this.router.navigate(['/']);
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
      this.spinnerService.hide();
    });
  }

  onBackClick() {
    // this.router.navigate(['/mushome']);
    this.router.navigate(['/']);
  }

}
