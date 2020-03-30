import { Component, OnInit } from '@angular/core';
import { MusServiceService } from '../../services/mus-service.service';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { AppSettingsService } from '../../../Services/App-settings.Service';
import { DomSanitizer } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-seemorevideos',
  templateUrl: './seemorevideos.component.html',
  styleUrls: ['./seemorevideos.component.scss']
})
export class SeemorevideosComponent implements OnInit {

  musVideoPath: any;
  constructor(private musService: MusServiceService,
    private router: Router,
    private spinnerService: Ng4LoadingSpinnerService,
    private appSettingService: AppSettingsService,
    private _DomSanitizer: DomSanitizer,
    private toastr: ToastrService) { }

  ngOnInit() {
    this.spinnerService.show();
    this.GetMUSImageVideo();
  }

  GetMUSImageVideo() {
    this.musVideoPath = null;
    this.musService.GetMUSImageVideo(this.appSettingService.getBaseUrl() + 'MUS/GetMUSImageVideo?musSiteId=' + localStorage.getItem('musSiteId')).subscribe(response => {
      if (response.responseData.video != null && response.responseData.video != "") {
        this.musVideoPath = this._DomSanitizer.bypassSecurityTrustHtml(response.responseData.video);
      }
      this.spinnerService.hide();
    }, err => {
      this.toastr.error('Something went wrong');
      this.spinnerService.hide();
    });
  }

  onBackClick() {
    this.router.navigate(['/mus-module/viewpage']);
  }

}
