import { Component, OnInit,ViewChild } from '@angular/core';
// import { CropperSettings, Bounds } from 'ng2-img-cropper';
import { FormControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ProviderService } from '../../../../Services/Provider.Service';
import { AppSettingsService } from '../../../../Services/App-settings.Service';
import { ToastrService } from 'ngx-toastr';
import { ProviderImageModel,ProviderImageVideoModel } from '../../../../Models/Provider/ProviderModel';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
// import { ImageCropperModule } from 'ngx-image-cropper';
//import { EmbedVideoService } from 'ngx-embed-video';
import { DomSanitizer } from '@angular/platform-browser';
@Component({
  selector: 'app-db-photo-video',
  templateUrl: './db-photo-video.component.html',
  styleUrls: ['./db-photo-video.component.scss']
})
export class DbPhotoVideoComponent implements OnInit {

  providerUserId = localStorage.getItem("providerUserId");
  name: string;
  // data1: any;
  // cropperSettings1: CropperSettings;
  croppedWidth: number;
  croppedHeight: number;
  Image: string;
  providerImage: ProviderImageModel;
  providerInformation: any = {};
  currentProviderImage: any;
  imageChangedEvent: any = '';
  croppedImage: any = '';
  cropperReady = false;
  videoForm: FormGroup;
  //a_variable declaration for video upload
  base64textVideo:string;
  providerVideoImageModel:ProviderImageVideoModel;
  videoType:string;
  currentProviderVideo:any;
  Valid:boolean=false;
  ValidImage:boolean=true;
  ValidVideo:boolean=true;
  BrowserUrl:string;
  // hidden:boolean=true 
  CurrentProviderPdf:string;
  DbVideoFroala:any;
  options =
    {
      placeholder: "Edit Me",
      key: 'CA4D5E4D3F1B2tA6B4B3A1C7D1C1E1D4C3oB-22gspwwnsyoD-16oynrwmjhtD6jef==',
      imageUploadURL: this.setting.getBaseUrl() + 'ManageTags/FroalaImageUpload',
      videoUploadURL: this.setting.getBaseUrl() + 'ManageTags/FroalaVideoUpload',
      fileUploadURL: this.setting.getBaseUrl() + 'MUS/FroalaFileUpload',
       toolbarButtons: ['fullscreen',
      //   'bold',
      //   'italic',
      //   'underline',
      //   'strikeThrough',
      //   //'subscript',
      //   //'superscript',
      //   '|',
      //   'fontFamily',
      //   'fontSize',
      //   'color',
      //   'inlineClass',
      //   'inlineStyle',
      //   'paragraphStyle',
      //   'lineHeight',
      //   '|',
      //   'paragraphFormat',
      //   'align',
      //   'formatOL',
      //   'formatUL',
      //   'outdent',
      //   'indent',
      //   'quote',
      //   '-',
      //   'insertLink',
      //   'insertImage',
           'insertVideo',
      //   'embedly',
      //   'insertFile',
      //   'insertTable',
      //   '|',
      //   //'emoticons',
      //   'fontAwesome',
      //   'specialCharacters',
      //   'insertHR',
      //   'selectAll',
      //   'clearFormatting',
      //   '|',
      //   'print',
      //   'getPDF',
      //   'spellChecker',
      //   'help',
      //   'html',
      //   '|',
      //   'undo',
      //   'redo'],
      // fontFamily: {
      //   'Arial,Helvetica,sans-serif': 'Arial',
      //   'Georgia,serif': 'Georgia',
      //   'Impact,Charcoal,sans-serif': 'Impact',
      //   'Tahoma,Geneva,sans-serif': 'Tahoma',
      //   "'Times New Roman',Times,serif": 'Times New Roman',
      //   'Verdana,Geneva,sans-serif': 'Verdana',
      //   "Roboto,sans-serif": 'Roboto',
      //   "Oswald,sans-serif": 'Oswald',
      //   "Montserrat,sans-serif": 'Montserrat',
      //   "'Open Sans Condensed',sans-serif": 'Open Sans Condensed'
      // },
      // //fontFamilyDefaultSelection: 'Font',
      //fontFamilySelection: true
       ]}
  // iframe_html: any;
  // youtubeUrl = "https://www.youtube.com/watch?v=6MOq9DAyi-Y";
  fileChangeEvent(event: any): void {
    // if(event.target.value.toUpperCase().indexOf("jpg")>0 || event.target.value.indexOf("jpeg")>0 || event.target.value.indexOf("png")>0){
      if(event.target.value.toUpperCase().indexOf("JPG")>0 || event.target.value.toUpperCase().indexOf("JPEG")>0 || event.target.value.toUpperCase().indexOf("PNG")>0){
      this.imageChangedEvent = event;
      if(this.ValidVideo==true)
      this.Valid=true;
      this.ValidImage=true;
      // this.hidden = false;
      let file = event.target.files[0];
      this.CurrentProviderPdf=btoa(file);
    }
    else{
      this.Valid=false;
      this.ValidImage=false;
      // this.hidden = true;
      this.toasterService.error('Please select an image !');
    }
  }
  // fileChangeEventPdf(event: any): void {
  //    
  //   if(event.target.value.indexOf("pdf")>0){
  //     this.CurrentProviderPdf = event;
  //     if(event.target.files.length > 0) {
  //       let file = event.target.files[0];
  //       var reader = new FileReader();
  //       reader.onload =this._handleReaderPdfLoaded.bind(this);
  //       reader.readAsBinaryString(file);
  //      }
  //     if(this.ValidVideo==true)
  //     this.Valid=true;
  //     this.ValidImage=true;
  //     // this.hidden = false;
  //   }
  //   else{
  //     this.Valid=false;
  //     this.ValidImage=false;
  //     // this.hidden = true;
  //     this.toasterService.error('Please Select a Pdf File !');
  //   }
  // }
  imageCropped(image: string) {
      this.currentProviderImage = image;
      //this.currentProviderImage="";
  }
  imageLoaded() {
    this.cropperReady = true;
  }
  imageLoadFailed () {
    console.log('Load failed');
  }
  onFileChange(event) {
     
    if(event.target.files.length > 0) {
      let file = event.target.files[0];
      //this.form.get('avatar').setValue(file);
    }
  }
  constructor(private fb: FormBuilder,private setting: AppSettingsService,private providerService: ProviderService, private spinnerService: Ng4LoadingSpinnerService, private toasterService: ToastrService, private appSettingService: AppSettingsService,private _DomSanitizer: DomSanitizer) {
    // this.cropperSettings1 = new CropperSettings();
    // this.cropperSettings1.width = 200;
    // this.cropperSettings1.height = 200;

    // this.cropperSettings1.croppedWidth = 200;
    // this.cropperSettings1.croppedHeight = 200;

    // this.cropperSettings1.canvasWidth = 500;
    // this.cropperSettings1.canvasHeight = 300;

    // this.cropperSettings1.minWidth = 10;
    // this.cropperSettings1.minHeight = 10;

    // this.cropperSettings1.rounded = false;
    // this.cropperSettings1.keepAspect = false;

    // this.cropperSettings1.cropperDrawSettings.strokeColor = 'rgba(255,255,255,1)';
    // this.cropperSettings1.cropperDrawSettings.strokeWidth = 2;

    // this.data1 = {};
    //this.currentProviderImage={};
    this.initialize();
    //this.iframe_html = this.embedService.embed(this.youtubeUrl);
    this.spinnerService.show();

   
    
   
  
  }
  // cropped(bounds: Bounds) {
  //   this.croppedHeight = bounds.bottom - bounds.top;
  //   this.croppedWidth = bounds.right - bounds.left;
  // }
  initialize() {
    this.providerImage = {
      Image: null,
      ProviderUserId: null,
    }//,
    this.videoForm = this.fb.group({
      DbVideoFroala: ['', ],
    });
  }
  ngOnInit() {
       this.BrowserUrl =this.appSettingService.getImageUrl();
        this.GetProviderDetails();
  }
  CreateVideoForm()
  {
    debugger;
    if (this.currentProviderVideo!= null) {
      this.videoForm = this.fb.group({
        DbVideoFroala: [this.currentProviderVideo.changingThisBreaksApplicationSecurity, ''],
        // PlanType: [this.PlanInformation.PlanType, Validators.required],
      });
    }
    
    // this.videoForm.setValue({
    //   DbVideoFroala: this.currentProviderVideo.changingThisBreaksApplicationSecurity
    // });
  }
  GetProviderDetails(){
    this.currentProviderVideo=null;
    this.currentProviderImage=null;
    this.CurrentProviderPdf=null;
    this.providerService.GetProviderDetails(this.appSettingService.getBaseUrl() + 'GetCurrentLoginProviderDetails?providerUserId=' + this.providerUserId).subscribe(response => {
      this.providerInformation = response.data.CurrentLoginProviderViewModel[0];
   
      this.currentProviderImage = this.appSettingService.getImageUrl() + "/" + response.data.CurrentLoginProviderViewModel[0].PhotoPath;
      
      //a_ For getting the video if(exist)
      if( response.data.CurrentLoginProviderViewModel[0].VideoPath!=null && response.data.CurrentLoginProviderViewModel[0].VideoPath!=""){
      // this.currentProviderVideo = this.appSettingService.getImageUrl() + "/" + response.data.CurrentLoginProviderViewModel[0].VideoPath;
      this.currentProviderVideo = this._DomSanitizer.bypassSecurityTrustHtml(response.data.CurrentLoginProviderViewModel[0].VideoPath);
      }
      this.CreateVideoForm()
      this.spinnerService.hide();
   });
   
  }


  SaveProviderImageVideo() {
    debugger
     this.cropperReady=false;
     this.providerVideoImageModel={};
     this.providerVideoImageModel.Image =  this.currentProviderImage!=undefined && this.currentProviderImage.indexOf("base64")>0?this.currentProviderImage:null;
     this.providerService.savePhoto(this.providerVideoImageModel.Image);
     // this.providerVideoImageModel.Video=  this.base64textVideo!=undefined?this.videoType+";"+this.base64textVideo:null;
    //$("#imageheader").attr("src", this.currentProviderImage!=undefined && this.currentProviderImage.indexOf("base64")>0?this.currentProviderImage:null);
    this.providerVideoImageModel.Video=  this.videoForm.value.DbVideoFroala;
    // this.providerVideoImageModel.Pdf= this.CurrentProviderPdf!=undefined && this.CurrentProviderPdf.indexOf("base64")>0?this.CurrentProviderPdf:null;
    //this.providerVideoImageModel.Pdf= this.CurrentProviderPdf!=undefined ?"pdf"+";"+this.CurrentProviderPdf:null;
    this.providerVideoImageModel.ProviderUserId = this.providerUserId;
    // this.providerModel.CreatedById=localStorage.getItem("LoginUserId");
    // if (this.providerVideoImageModel.Image == undefined) {
    //   this.toasterService.warning('Please select image');
    // }
    // else {
      this.spinnerService.show();
      this.providerService.SaveImage(this.appSettingService.getBaseUrl() + 'SaveProviderImageVideo', this.providerVideoImageModel).subscribe(response => {
        if (response.StatusCode == 200) {
          this.initialize();
          this.GetProviderDetails();
          this.spinnerService.hide();
          this.toasterService.success('Updated successfully');
        }
        else {
          this.spinnerService.hide();
          this.toasterService.error('Something went wrong');
        }
      });
     
    // }
  }

  // a_video upload functionality

  handleVideoSelect(evt){
    debugger
    var files = evt.target.files;
    var file = files[0];
    if(file.name.indexOf("mp4")>0 || file.name.indexOf("mpg")>0||file.name.indexOf("flv")>0||file.name.indexOf("avi")>0||file.name.indexOf("mov")>0){
      this.videoType=file.type;
       if (files && file) {
        var reader = new FileReader();
        reader.onload =this._handleReaderLoaded.bind(this);
        reader.readAsBinaryString(file);
       }
      if(this.ValidImage==true)
          this.Valid=true;
          this.ValidVideo=true;
       }
    else{
       this.ValidVideo=false;
       this.Valid=false;
       this.toasterService.error("Please select a video !")
    }
  }

  _handleReaderPdfLoaded(readerEvt) {
     
    var binaryString = readerEvt.target.result;
    this.CurrentProviderPdf= btoa(binaryString);
  
   }

  _handleReaderLoaded(readerEvt) {
     var binaryString = readerEvt.target.result;
     this.base64textVideo= btoa(binaryString);
   
    }

}
