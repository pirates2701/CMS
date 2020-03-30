import { Component, OnInit } from '@angular/core';
import { MusServiceService } from '../../mus/services/mus-service.service';
import { Router, ActivatedRoute } from '@angular/router';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { AppSettingsService } from '../../Services/App-settings.Service';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-musreadmorevideos',
  templateUrl: './musreadmorevideos.component.html',
  styleUrls: ['./musreadmorevideos.component.scss']
})
export class MusreadmorevideosComponent implements OnInit {

  musSiteId: string;
  musVideoPath: any;
  showContent = false;
  backgroundColor: string;
  constructor(private route: ActivatedRoute, private musService: MusServiceService, private router: Router, private spinnerService: Ng4LoadingSpinnerService, private appSettingService: AppSettingsService, private _DomSanitizer: DomSanitizer) {
    this.route.params.subscribe(params => {
      this.musSiteId = params['SiteId'];
    });
  }

  ngOnInit() {
    this.spinnerService.show();
    this.GetMUSImageVideo();
    this.backgroundColor =  localStorage.getItem('backgroundColor');
  }

  GetMUSImageVideo() {
    this.musVideoPath = null;
    this.musService.GetMUSImageVideo(this.appSettingService.getBaseUrl() + 'MUS/GetMUSImageVideo?musSiteId=' + this.musSiteId).subscribe(response => {
      this.showContent = true;
      if (response.responseData.video != null && response.responseData.video != "") {
        this.musVideoPath = this._DomSanitizer.bypassSecurityTrustHtml(response.responseData.video);
      }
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
