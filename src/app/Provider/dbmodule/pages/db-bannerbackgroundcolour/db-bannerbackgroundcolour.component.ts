import { Component, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { AppSettingsService } from '../../../../Services/App-settings.Service';
import { ProviderService } from '../../../../Services/Provider.Service';
import { BannerColorModel } from '../../../../Models/Provider/ProviderModel';
@Component({
  selector: 'app-db-bannerbackgroundcolour',
  templateUrl: './db-bannerbackgroundcolour.component.html',
  styleUrls: ['./db-bannerbackgroundcolour.component.scss']
})
export class DbBannerbackgroundcolourComponent implements OnInit {
  selectedColor: string;
  changeColor: string;
  colors: string[] = [
    '#FF6633',
    '#FFB399',
    '#FF33FF',
    '#FFFF99',
    '#00B3E6',
    '#E6B333',
    '#3366E6',
    '#999966',
    '#99FF99',
    '#B34D4D',
    '#80B300',
    '#809900',
    '#E6B3B3',
    '#6680B3',
    '#66991A',
    '#FF99E6',
    '#CCFF1A',
    '#FF1A66',
    '#E6331A',
    '#33FFCC',
    '#66994D',
    '#B366CC',
    '#4D8000',
    '#B33300',
    '#CC80CC',
    '#66664D',
    '#991AFF',
    '#E666FF',
    '#4DB3FF',
    '#1AB399',
    '#E666B3',
    '#33991A',
    '#CC9999',
    '#B3B31A',
    '#00E680',
    '#4D8066',
    '#809980',
    '#E6FF80',
    '#1AFF33',
    '#999933',
    '#FF3380',
    '#CCCC00',
    '#66E64D',
    '#4D80CC',
    '#9900B3',
    '#E64D66',
    '#4DB380',
    '#FF4D4D',
    '#99E6E6',
    '#6666FF',
  ];

  selectedColorModel: BannerColorModel = {};

  providerId = localStorage.getItem("providerUserId");
  constructor(private spinnerService: Ng4LoadingSpinnerService,
    private toastr: ToastrService,
    private appSettingService: AppSettingsService,
    private providerService: ProviderService) { }

  ngOnInit() {
    //this.spinnerService.show();
    this.GetSelectedColor();
    this.providerService.componentMethodCallSource.next({ color: 'none' });
  }
  GetSelectedColor() {
    //this.changeColor = '#6666FF';
    debugger;
    this.providerService.GetBannerColour(this.appSettingService.getBaseUrl() + 'GetBannerColour?providerUserId=' + this.providerId).subscribe(response => {
      this.changeColor = response.responseData[0].BannerColour;
      this.spinnerService.hide();
    }, err => {
      this.toastr.error('Something went wrong');
      this.spinnerService.hide();
    });
  }

  SaveSelectedColor() {
    debugger
    //this.spinnerService.show();
    this.selectedColorModel = {};
    this.selectedColorModel.SelectedColor = this.changeColor;
    this.selectedColorModel.UserId = this.providerId;
    this.providerService.SaveBannerColour(this.appSettingService.getBaseUrl() + 'SaveBannerColour',this.selectedColorModel).subscribe(response => {
      if (response.StatusCode == 200) {
        this.spinnerService.hide();
        this.toastr.success('Selected color added successfully!');
      }
      else {
        this.spinnerService.hide();
        this.toastr.error('Something went wrong!');
      }
    }, err => {
      this.toastr.error('Something went wrong!');
      this.spinnerService.hide();
    });
  }
  ResetSelectedColor()
  {
    debugger;
    this.changeColor=null;
  }
}
