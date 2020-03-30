import { Component, OnInit } from '@angular/core';
import { MusServiceService } from '../../services/mus-service.service';
import { ToastrService } from 'ngx-toastr';
import { AppSettingsService } from '../../../Services/App-settings.Service';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { SelectedColorModel } from '../../ViewModel/uploadPhotoVideo';

@Component({
  selector: 'app-pagebackgroundcolor',
  templateUrl: './pagebackgroundcolor.component.html',
  styleUrls: ['./pagebackgroundcolor.component.scss']
})
export class PagebackgroundcolorComponent implements OnInit {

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

  selectedColorModel: SelectedColorModel = {};

  constructor(private spinnerService: Ng4LoadingSpinnerService,
    private musService: MusServiceService,
    private toastr: ToastrService,
    private appSettingService: AppSettingsService) { }

  ngOnInit() {
    this.spinnerService.show();
    this.GetSelectedColor();
    this.musService.componentMethodCallSource.next({ color: 'none' });
  }

  GetSelectedColor() {
    this.musService.GetSelectedColor(this.appSettingService.getBaseUrl() + 'MUS/GetSelectedColor?musSiteId=' + localStorage.getItem('musSiteId')).subscribe(response => {
      this.changeColor = response.responseData.SelectedColor;
      this.spinnerService.hide();
    }, err => {
      this.toastr.error('Something went wrong');
      this.spinnerService.hide();
    });
  }

  SaveSelectedColor() {
    this.spinnerService.show();
    this.selectedColorModel = {};
    this.selectedColorModel.SelectedColor = this.changeColor;
    this.selectedColorModel.SiteId = localStorage.getItem('musSiteId');
    this.musService.SaveSelectedColor(this.appSettingService.getBaseUrl() + 'MUS/SaveSelectedColor', this.selectedColorModel).subscribe(response => {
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

}
