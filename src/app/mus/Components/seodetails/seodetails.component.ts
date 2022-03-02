import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { AppSettingsService } from '../../../Services/App-settings.Service';
import { MusServiceService } from '../../services/mus-service.service';
import { SEODetailModel } from '../../ViewModel/uploadPhotoVideo';

@Component({
  selector: 'app-seodetails',
  templateUrl: './seodetails.component.html',
  styleUrls: ['./seodetails.component.scss']
})
export class SeodetailsComponent implements OnInit {

  seoForm: FormGroup;
  seoDetailModel: SEODetailModel = {};
  constructor(private fb: FormBuilder,
    private toastr: ToastrService,
    private appSettingService: AppSettingsService,
    private musService: MusServiceService) { 
      this.initialize();
    }

  ngOnInit() {
    this.GetSEODetail();
  }

  initialize() {
    this.seoForm = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required]
    });
  }

  GetSEODetail() {
    this.musService.GetSEODetail(this.appSettingService.getBaseUrl() + 'MUS/GetSEODetail?MusSiteId=' + localStorage.getItem('musSiteId')).subscribe(response => {
      this.seoForm = this.fb.group({
        title: [response.responseData.Title, Validators.required],
        description: [response.responseData.Description, Validators.required]
      });
      //this.spinnerService.hide();
    }, err => {
      this.toastr.error('Something went wrong');
      //this.spinnerService.hide();
    });
  }

  UpdateSEODetail() {
    if (this.seoForm.valid) {
     // this.spinnerService.show();
      this.seoDetailModel.MusSiteId = localStorage.getItem('musSiteId');
      this.seoDetailModel.Title = this.seoForm.value.title;
      this.seoDetailModel.Description = this.seoForm.value.description;
      this.musService.AddHeaderContent(this.appSettingService.getBaseUrl() + 'MUS/UpdateSEODetail', this.seoDetailModel).subscribe(response => {
        this.toastr.success('SEO detail saved successfully!');
        //this.spinnerService.hide();
      }, err => {
        this.toastr.error('Something went wrong');
        //this.spinnerService.hide();
      });
    }
    // else {
    //   this.toastr.warning('Please fill the required field.');
    // }
  }

}
