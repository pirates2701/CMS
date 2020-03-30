import { Component, OnInit } from '@angular/core';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { ToastrService } from 'ngx-toastr';
import { AppSettingsService } from '../../../Services/App-settings.Service';
import { UploadHeaderImage } from '../../ViewModel/uploadPhotoVideo';
import { MusServiceService } from '../../services/mus-service.service';
import { FormGroup, FormBuilder } from '@angular/forms';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-uploadheaderimage',
  templateUrl: './uploadheaderimage.component.html',
  styleUrls: ['./uploadheaderimage.component.scss']
})
export class UploadheaderimageComponent implements OnInit {

  headerForm: FormGroup;
  isImgDisplay: true;
  providerUserId = localStorage.getItem("providerUserId");
  croppedImage: any = '';
  imageChangedEvent: any = '';
  imageObject: any = '';
  uploadHeaderImage: UploadHeaderImage = {};
  isCropperShow = true;
  isbuttonShow = false;
  musImagePath: any;
  heightfull: any;
  widthfull: any;
  // fullWidth: boolean;
  // fullHeight: boolean;
  options =
    {
      placeholder: "Edit Me",
      key: 'CA4D5E4D3F1B2tA6B4B3A1C7D1C1E1D4C3oB-22gspwwnsyoD-16oynrwmjhtD6jef==',
      videoUploadURL: this.appSettingService.getBaseUrl() + 'ManageTags/FroalaVideoUpload',
      imageUploadURL: this.appSettingService.getBaseUrl() + 'ManageTags/FroalaImageUpload',
      toolbarButtons: ['fullscreen',
        'insertImage',
      ],
      imageInsertButtons:
        ['imageBack', '|', 'imageUpload', 'imageByURL'],  
        imageDefaultWidth: 0,
        multiLine: false
        //imageResizeWithPercent: true     
    }

  constructor(private fb: FormBuilder,
    private _DomSanitizer: DomSanitizer,
    private spinnerService: Ng4LoadingSpinnerService,
    private musService: MusServiceService,
    private toastr: ToastrService,
    private appSettingService: AppSettingsService) { }

  ngOnInit() {
    this.initialize();
    this.spinnerService.show();
    this.GetHeaderImage();
    this.musService.componentMethodCallSource.next({ color: 'none' });
  }

  initialize() {
    this.headerForm = this.fb.group({
      DbImageFroala: ['',],
    });
  }

  CreateVideoForm() {
    if (this.musImagePath !== null) {
      this.headerForm = this.fb.group({
        DbImageFroala: [this.musImagePath.changingThisBreaksApplicationSecurity, ''],
      });
    }
    else {
      this.headerForm = this.fb.group({
        DbImageFroala: ['',],
      });
    }
  }

  GetHeaderImage() {
    this.musService.GetHeaderImage(this.appSettingService.getBaseUrl() + 'MUS/GetHeaderImage?musSiteId=' + localStorage.getItem('musSiteId')).subscribe(response => {
      debugger
      if (response.responseData.image != null && response.responseData.image != "") {
        this.musImagePath = this._DomSanitizer.bypassSecurityTrustHtml(response.responseData.image);

        this.CreateVideoForm();
        this.isImgDisplay = response.responseData.IsImageDisplay;
        // this.fullWidth = response.responseData.FullWidth;
        // this.fullHeight = response.responseData.FullHeight;
      }
      this.spinnerService.hide();
    }, err => {
      this.toastr.error('Something went wrong');
      this.spinnerService.hide();
    });
  }

  imageCropped(image: string) {
    this.croppedImage = image;
  }

  fileChangeEvent(event: any): void {
    if (event.target.files !== undefined) {
      this.isCropperShow = true;
      this.isbuttonShow = true;
      const fileExtension = event.target.files[0].name.split('.');
      const Extension = fileExtension[fileExtension.length - 1].toLowerCase();
      const arrayExtensions = ['jpg', 'jpeg', 'png'];
      if (arrayExtensions.lastIndexOf(Extension) === -1) {
      } else {
        this.imageChangedEvent = event;
        this.imageObject = event.target.files;
      }
    }
  }

  // setWidth(a) {
  //   if (a.checked) {
  //     this.fullWidth = true;
  //   } else {
  //     this.fullWidth = false;
  //   }
  // }

  // setHeight(e) {
  //   if (e.checked) {
  //     this.fullHeight = true;
  //   } else {
  //     this.fullHeight = false;
  //   }
  // }
  uploadImage() {
    debugger
    this.spinnerService.show();
    this.uploadHeaderImage = {};
    this.uploadHeaderImage.image = this.headerForm.value.DbImageFroala;
    this.uploadHeaderImage.providerUserId = this.providerUserId;
    this.uploadHeaderImage.MUSSiteId = localStorage.getItem('musSiteId');
    this.uploadHeaderImage.IsImageDisplay = this.isImgDisplay;
    //this.uploadHeaderImage.FullWidth = this.fullWidth;
    //this.uploadHeaderImage.FullHeight = this.fullHeight;
    this.musService.UploadHeaderImage(this.appSettingService.getBaseUrl() + 'MUS/UploadHeaderImage', this.uploadHeaderImage).subscribe(response => {
      this.isCropperShow = false;
      if (response.StatusCode == 200) {
        this.spinnerService.hide();
        this.toastr.success('Header Image added successfully');
      }
      else {
        this.spinnerService.hide();
        this.toastr.error('Something went wrong');
      }
    }, err => {
      this.toastr.error('Something went wrong');
      this.spinnerService.hide();
    });
  }
}
