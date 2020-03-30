import { Component, OnInit } from '@angular/core';
import { MusServiceService } from '../../services/mus-service.service';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { AppSettingsService } from '../../../Services/App-settings.Service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-mushelp',
  templateUrl: './mushelp.component.html',
  styleUrls: ['./mushelp.component.scss']
})
export class MushelpComponent implements OnInit {

  helptext = '';
  constructor(private musService: MusServiceService,
    private spinnerService: Ng4LoadingSpinnerService,
    private appSettingService: AppSettingsService,
    private toastr: ToastrService) { }

  ngOnInit() {
    this.spinnerService.show();
    this.GetHeaderContentDetail();
    this.musService.componentMethodCallSource.next({ color: 'none' });
  }

  GetHeaderContentDetail() {
    this.musService.GetMusHelpDetails(this.appSettingService.getBaseUrl() + 'MUS/GetMusHelpDetails').subscribe(response => {
      this.helptext = response.responseData.HelpText;
      this.spinnerService.hide();
    }, err => {
      this.toastr.error('Something went wrong');
      this.spinnerService.hide();
    });
  }

}
