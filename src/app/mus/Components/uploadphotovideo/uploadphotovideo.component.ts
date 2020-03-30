import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder } from '@angular/forms';
import { AppSettingsService } from '../../../Services/App-settings.Service';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { ToastrService } from 'ngx-toastr';
import { DomSanitizer } from '@angular/platform-browser';
import { MUSImageVideoModel } from '../../ViewModel/uploadPhotoVideo';
import { MusServiceService } from '../../services/mus-service.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-uploadphotovideo',
  templateUrl: './uploadphotovideo.component.html',
  styleUrls: ['./uploadphotovideo.component.scss']
})
export class UploadphotovideoComponent implements OnInit {

  providerUserId = localStorage.getItem("providerUserId");
  name: string;
  croppedWidth: number;
  croppedHeight: number;
  Image: string;
  currentMUSImage: any;
  imageChangedEvent: any = '';
  croppedImage: any = '';
  cropperReady = false;
  videoForm: FormGroup;
  base64textVideo: string;
  MUSVideoImageModel: MUSImageVideoModel = {};
  videoType: string;
  musVideoPath: any;
  Valid: boolean = false;
  ValidImage: boolean = true;
  ValidVideo: boolean = true;
  DbVideoFroala: any;
  previousImage: string;
  isDisplay = true;
  options =
    {
      placeholder: "Edit Me",
      key: 'CA4D5E4D3F1B2tA6B4B3A1C7D1C1E1D4C3oB-22gspwwnsyoD-16oynrwmjhtD6jef==',
      videoUploadURL: this.setting.getBaseUrl() + 'ManageTags/FroalaVideoUpload',
      imageUploadURL: this.setting.getBaseUrl() + 'ManageTags/FroalaImageUpload',
      toolbarButtons: ['fullscreen',
        'insertVideo',
      ]
    }

  constructor(private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private setting: AppSettingsService,
    private musService: MusServiceService,
    private spinnerService: Ng4LoadingSpinnerService,
    private toastr: ToastrService,
    private appSettingService: AppSettingsService,
    private _DomSanitizer: DomSanitizer) {
    this.initialize();
  }

  ngOnInit() {
    this.spinnerService.show();
    this.GetMUSImageVideo();
    this.musService.componentMethodCallSource.next({ color: 'none' });
  }

  initialize() {
    this.videoForm = this.fb.group({
      DbVideoFroala: ['',],
    });
  }

  fileChangeEvent(event: any): void {
    if (event.target.value.toUpperCase().indexOf("JPG") > 0 || event.target.value.toUpperCase().indexOf("JPEG") > 0 || event.target.value.toUpperCase().indexOf("PNG") > 0) {
      this.imageChangedEvent = event;
      if (this.ValidVideo == true)
        this.Valid = true;
      this.ValidImage = true;
      let file = event.target.files[0];
    }
    else {
      this.Valid = false;
      this.ValidImage = false;
      this.toastr.error('Please select an image!');
    }
  }

  imageCropped(image: string) {
    this.currentMUSImage = image;
  }

  imageLoaded() {
    this.cropperReady = true;
  }

  CreateVideoForm() {
    if (this.musVideoPath !== null) {
      this.videoForm = this.fb.group({
        DbVideoFroala: [this.musVideoPath.changingThisBreaksApplicationSecurity, ''],
      });
    }
    else {
      this.videoForm = this.fb.group({
        DbVideoFroala: [null, ''],
      });
    }
  }

  GetMUSImageVideo() {
    this.musVideoPath = null;
    this.currentMUSImage = null;
    this.imageChangedEvent = null;
    this.musService.GetMUSImageVideo(this.appSettingService.getBaseUrl() + 'MUS/GetMUSImageVideo?musSiteId=' + localStorage.getItem('musSiteId')).subscribe(response => {
      this.previousImage = response.responseData.image;
      this.isDisplay = response.responseData.IsVideoDisplay;
      this.currentMUSImage = this.appSettingService.getImageUrl() + "/" + response.responseData.image;
      if (response.responseData.video != null && response.responseData.video != "") {
        this.musVideoPath = this._DomSanitizer.bypassSecurityTrustHtml(response.responseData.video);
      }
      this.CreateVideoForm()
      this.spinnerService.hide();
    }, err => {
      this.toastr.error('Something went wrong');
      this.spinnerService.hide();
    });
  }

  CancelMUSImageVideo(){
    this.router.navigate(['/mus-module/viewpage']);
  }

  SaveMUSImageVideo() {
    debugger
    this.spinnerService.show();
    this.cropperReady = false;
    this.MUSVideoImageModel = {};
    this.MUSVideoImageModel.image = this.currentMUSImage != undefined && this.currentMUSImage.indexOf("base64") > 0 ? this.currentMUSImage : null;
    this.MUSVideoImageModel.video = this.videoForm.value.DbVideoFroala;
   
    if (this.MUSVideoImageModel.image === null && this.MUSVideoImageModel.video === null) {
      this.toastr.warning('Please select Image/Video.')
      this.spinnerService.hide();
      return;
    }
    debugger;
    //  let videoflag = this.MUSVideoImageModel.video.search('http');
    //  if (videoflag === -1) {
    //     this.MUSVideoImageModel.video = null;
    //     this.initialize();
    // }
      this.MUSVideoImageModel.IsVideoDisplay = this.isDisplay;
   
    this.MUSVideoImageModel.providerUserId = this.providerUserId;
    this.MUSVideoImageModel.MUSSiteId = localStorage.getItem('musSiteId');
    this.MUSVideoImageModel.previousImage = this.previousImage;
    this.musService.SaveMUSImageVideo(this.appSettingService.getBaseUrl() + 'MUS/SaveMUSImageVideo', this.MUSVideoImageModel).subscribe(response => {
      if (response.StatusCode == 200) {
        this.initialize();
        this.GetMUSImageVideo();
        this.spinnerService.hide();
        this.toastr.success('Image/Video added successfully');
      }
      else {
        this.spinnerService.hide();
        this.toastr.error('Something went wrong');
      }
    }, err => {
      this.toastr.error('Something went wrong');
      this.spinnerService.hide();
    });
    let videoflag = this.MUSVideoImageModel.video.search('http');
    if (videoflag === -1) {
       this.MUSVideoImageModel.video = null;
       this.initialize();
   }
  }

}
