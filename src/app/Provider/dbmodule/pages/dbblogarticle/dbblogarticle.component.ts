import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormControl, FormsModule, FormGroupDirective } from '@angular/forms';
import { AddBlogModel, ProviderBlogShareModel } from '../../../../Models/Provider/ProviderModel';
import { ProviderService } from '../../../../Services/Provider.Service';
import { AppSettingsService } from '../../../../Services/App-settings.Service';
import { BlogsResult } from '../../../../Models/ConsumerModel';
import { Router, ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { CropperSettings, Bounds } from 'ng2-img-cropper';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { smallDialogComponent } from '../../../../components/Dialog/small-dialog/small-dialog.component';
// import {  LargeDialogComponent} from '../../../../components/Dialog/large-dialog/large-dialog.component';
import { DialogContentExample } from '../../../../components/Dialog/Dialog.Component';
import { ShareblogformComponent } from '../../../../components/shareblogform/shareblogform.component'
import { ImageCropperComponent } from 'ngx-image-cropper';

import { ConsumerService } from '../../../../Services/ConsumerService';
@Component({
  selector: 'app-dbblogarticle',
  templateUrl: './dbblogarticle.component.html',
  styleUrls: ['./dbblogarticle.component.scss']
})
export class DbblogarticleComponent implements OnInit {
  @ViewChild('DeletePopUp') diagLoginDelete: smallDialogComponent;
  AddBlogShow: boolean;
  imageFlag: boolean = true;
  imageURL: string;
  data1: any;
  addblog: AddBlogModel = {};
  BlogDataForm: FormGroup;
  fileToUpload: File = null;
  BlogList: BlogsResult[];
  BlogListResult = [];
  BlogInformation: any = {};
  cropperSettings1: CropperSettings;
  aspectRatio: number;
  actualImage: any;
  deletedid: any;
  BlogId: any;
  currentImage: any;
  IsActive: boolean;
  ProviderId = localStorage.getItem("providerUserId");
  ShareBlogEmail: any;
  public href: string = "";
  public link: string = "";
  img: any;
  //variables for sharing data for Blog
  // shareBlogform: FormGroup;
  // ShareBlogData: ProviderBlogShareModel={};

  // @ViewChild('TemplateShare') diagForgetPass: LargeDialogComponent;
  @ViewChild('TemplateShare') diagForgetPass: ShareblogformComponent;
  @ViewChild('fileInput') myFileInput: ElementRef;
  @ViewChild('ImageCropperComponent') ImageCropperComponent: ImageCropperComponent
  imageChangedEvent: any = '';
  croppedImage: any = '';
  cropperReady = false;
  options =
    {
      placeholder: "Edit Me",
      key: 'oE4B3D1C2G2B1rA1C7A6D6E1D4F4E1C10A6euiyzqqtigqeuD-8hxA-21cdbB-9H5lC-7G-7==',
      imageUploadURL: this.setting.getBaseUrl() + 'ManageTags/FroalaImageUpload',
      videoUploadURL: this.setting.getBaseUrl() + 'ManageTags/FroalaVideoUpload',
      fileUploadURL: this.setting.getBaseUrl() + 'MUS/FroalaFileUpload',
      paragraphMultipleStyles: false,
      pastePlain: true,
      requestWithCORS: false,
      
      toolbarButtons: ['fullscreen',
        'bold',
        'italic',
        'underline',
        '|',
        'fontFamily',
        'fontSize',
        'color',
        'inlineStyle',
        'paragraphStyle',
        'lineHeight',
        '|',
        'align',
        'formatOL',
        'formatUL',
        'outdent',
        'indent',
        'quote',
        '-',
        'insertLink',
        'insertImage',
        'insertVideo',
        'embedly',
        'insertTable',
        '|',
        'fontAwesome',
        'specialCharacters',
        'insertHR',
        'selectAll',
        'clearFormatting',
        '|',
        'print',
        'spellChecker',
        'help',
        'html',
        '|',
        'undo',
        'redo'],

      fontFamily: {
        'Arial,Helvetica,sans-serif': 'Arial',
        'Georgia,serif': 'Georgia',
        'Impact,Charcoal,sans-serif': 'Impact',
        'Tahoma,Geneva,sans-serif': 'Tahoma',
        "'Times New Roman',Times,serif": 'Times New Roman',
        'Verdana,Geneva,sans-serif': 'Verdana',
        "Roboto,sans-serif": 'Roboto',
        "Oswald,sans-serif": 'Oswald',
        "Montserrat,sans-serif": 'Montserrat',
        "Proxima Nova Rg": 'Proxima Nova',
        "'Open Sans Condensed',sans-serif": 'Open Sans Condensed'
      },
      inlineStyles: {
        'Style 1': 'font-weight: normal; font-style: italic;',
        'Style 2': 'font-weight: normal; font-style: italic; color: #2daae1;',
        'Style 3': 'font-weight: bold;',
        'Style 4': 'text-transform: uppercase;',
        'Style 5': 'text-transform: uppercase; color: #2daae1; font-weight: bold; letter-spacing: 0.3px;',
        'Style 6': 'font-weight: bold; font-style: italic; letter-spacing: 0.3px;',
        'Style 7': 'padding: 5px 10px; background: #f2f2f2; border: 1px solid #ddd; border-radius: 5px;',
      },
      paragraphStyles: {
        style1: 'Normal',
        style2: 'No Spacing',
        style3: 'Paragraph 1',
        style4: 'Paragraph 2',
        style11: 'Paragraph 3',
        style5: 'Title',
        style6: 'Subtitle',
        style7: 'Quote',
        style8: 'Intense Quote',
        style9: 'List Paragraph',
        style10: 'Code'
      },
      lineHeights: {
        Default: '',
        Single: '1',
        '1.10': '1.10',
        '1.15': '1.15',
        '1.20': '1.20',
        '1.25': '1.25',
        '1.30': '1.30',
        '1.35': '1.35',
        '1.40': '1.40',
        '1.45': '1.45',
        '1.50': '1.50',
        '1.75': '1.75',
        Double: '2'
      }
    }

  constructor(private fb: FormBuilder, private ProviderService: ProviderService, private setting: AppSettingsService, private router: Router, private toastr: ToastrService,
    private ConsumerService: ConsumerService, private spinnerService: Ng4LoadingSpinnerService) {
    this.initialize();
    this.AddBlogShow = false;
    this.getblogs();
    // this.aspectRatio = 16 / 9;
    this.aspectRatio = 5 / 3;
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
    this.croppedImage = "";
    //this.data1 = {};
    //this.initialize();
    // this.shareBlogform = this.fb.group({
    //         'FirstName' : [null, Validators.compose([Validators.required, Validators.maxLength(20)])],
    //         'LastName' : [null, Validators.compose([Validators.required, Validators.maxLength(20)])],
    //        'ShareBlogEmail' : [null, Validators.compose([Validators.required, Validators.maxLength(100),Validators.pattern("[^ @]*@[^ @]*")])],
    //        'SenderName' : [null, Validators.compose([Validators.required, Validators.maxLength(50)])],
    //        'IsRobot' : [true],
    //        'Message':[null, Validators.compose([Validators.required, Validators.maxLength(500)])],
    //    });
  }

  ngOnInit() {
  }



  fileChangeEvent(event: any): void {
    //this.imageChangedEvent =null;
    if (this.actualImage) {

      this.imageChangedEvent = event;
    } else {
      this.imageChangedEvent = event;
      this.actualImage = event.srcElement.files[0];
    }

  }
  imageCropped(image: string) {
    this.img = image;

    this.croppedImage = image;
    this.currentImage = "";
  }
  imageLoaded() {
    this.cropperReady = true;
  }
  imageLoadFailed() {
    console.log('Load failed');
  }
  // ratio(r1, r2) {
  //   debugger;
  //   //this.cropperReady=true;
  //   //this.imageChangedEvent = event;
  //   this.aspectRatio = r1 / r2;


  //   // this.myFileInput.nativeElement.files[0]=this.actualImage;
  //   // this.imageLoaded();
  //   // this.imageCropped(this.croppedImage);
  //   //this.aspectRatio=4/3;
  // }

  Share(id) {

    //  this.initialize();
    this.href = window.location.href;
    localStorage.setItem("BlogId", id);
    this.link = this.href + "/" + id;

    //  this.shareBlogform.setValue({
    //    FirstName:null,LastName:null,ShareBlogEmail:null,SenderName:null,IsRobot:true,Message:null
    //   });
    //this.router.navigate([]);

    this.diagForgetPass.openDialog(id);

  }

  SendEmail() {
    this.spinnerService.show();

    this.BlogId = localStorage.getItem("BlogId");
    this.ConsumerService.SendBlogEmail(this.setting.getBaseUrl() + 'ConsumerHome/BlogShareSendEmail?Email=' + this.ShareBlogEmail + '&BlogId=' + this.BlogId
    ).subscribe(data => {

      if (data.StatusCode == 200) {
        this.spinnerService.hide();
        //this.link=this.href+"/"+this.BlogId
        this.toastr.success("Email Sent");
        this.diagForgetPass.onNoClick();
      }
      // if (data.StatusCode == 500) {
      //   //this.spinnerService.hide();
      //   //this.toastr.error("Something went wrong.");
      // }
      // if (data.Message == "Email address is not registered.") {
      //   //this.spinnerService.hide();
      //   //this.showEmailErrorMessage = true;
      // }
      else {
        this.toastr.error("Error occured");
        this.spinnerService.hide();
      }
    })
  }

  Close() {
    this.diagForgetPass.onNoClick();
  }

  ToggleAdd() {
    this.BlogDataForm.reset();
    this.imageChangedEvent = null;
    this.currentImage = "";
    this.croppedImage = "";
    if (this.AddBlogShow == true)
      this.AddBlogShow = false;
    else
      this.AddBlogShow = true;

  }

  onImageSelectUpdate(files: FileList) {
    this.fileToUpload = files.item(0);
    var myReader: FileReader = new FileReader();
    myReader.readAsDataURL(this.fileToUpload);
    myReader.onloadend = (e) => {
      this.imageURL = myReader.result;
    }
  }

  AddBlogData(model) {
    this.addblog.Description = model.BlogText;
    this.addblog.Image = this.croppedImage;
    this.addblog.Title = model.Title;
    if (this.BlogId != "")
      this.addblog.Id = this.BlogId;
    this.addblog.ProviderUsersId = localStorage.getItem('providerUserId');
    this.ProviderService.AddBlog(this.setting.getBaseUrl() + 'Blog/AddBlog', this.addblog).subscribe(
      data => {
        this.spinnerService.show();
        if (data.StatusCode == 200) //Success
        {
          this.spinnerService.hide();
          this.BlogListResult = [];
          this.getblogs();
          if (this.BlogId != "")
            this.toastr.success("Edited Request sent to Admin Successfully!!");
          else
            this.toastr.success("Blog Request Sent to Admin!!!");
          this.BlogId = "";
          this.AddBlogShow = false;
          this.croppedImage = "";
          //this.currentImage="";

        }

        else {
          this.spinnerService.hide();
          this.toastr.error("Error!!!");
        }
      },
      error => {
      }
    );
  }
  FullBlog(id) {
    localStorage.setItem("BlogId", id);
    this.router.navigate(['/dbmodule/dbblogfulldetail']);
  }
  EditBlog(id) {
    //  this.imageChangedEvent = null;
    //  this.croppedImage = "";
    this.cancel();
    this.ProviderService.EditBlog(this.setting.getBaseUrl() + 'Blog/EditBlog', id).subscribe(
      data => {
        if (data.StatusCode == 200) //Success
        {
          this.BlogInformation = data.data.EditBlogData;
          this.BlogDataForm = this.fb.group({
            BlogText: [this.BlogInformation.Description],//, Validators.required],
            Title: [this.BlogInformation.Title]//, Validators.required]
          });
          this.currentImage = this.setting.getImageUrl() + "/" + this.BlogInformation.Image;
          // this.data1.image=this.setting.getImageUrl() +"/"+this.BlogInformation.Image;
          this.AddBlogShow = true;
          scrollTo(0, 0);
          this.BlogId = this.BlogInformation.Id;
          //  this.toastr.success("Blog Request Send to Admin!!!");
        }

        else {
          //this.toastr.error("Error!!!");
        }
      },
      error => {
      }
    );
  }
  DeleteBlog(id) {
    this.deletedid = id;
    this.diagLoginDelete.openDialog();
  }
  cancel() {
    this.BlogDataForm.reset();
    this.imageChangedEvent = null;
    this.AddBlogShow = false;
    this.croppedImage = "";
    this.currentImage = "";
  }
  getblogs() {
    this.spinnerService.show();
    this.ProviderService.ProviderGetBlog(this.setting.getBaseUrl() + 'Blog/GetBlog', this.ProviderId).subscribe(response => {
      response.data.BlogData.forEach(element => {
        this.BlogList = response.data.BlogData;
        this.BlogListResult.push(
          {
            Name: element.Name,
            degreename: element.degreename,
            PostedDate: element.PostedDate,
            Title: element.Title,
            Description: element.Description,
            ImagePath: this.setting.getImageUrl() + "/" + element.ImagePath,
            Id: element.Id,
            providerImage: this.setting.getImageUrl() + "/" + element.providerImage,
            IsActive: element.IsActive == false ? false : true,
            IsInActive: element.IsActive == true ? false : true,
            ProviderUrl: this.setting.webUrl() + "providerinfo" + "/" + element.URL,
            emptyImage: element.ImagePath == null ? true : false
          })
      });
      this.spinnerService.hide();
    });
  }
  Yes() {
    this.ProviderService.DeleteBlog(this.setting.getBaseUrl() + 'Blog/DeleteBlog', this.deletedid).subscribe(
      data => {
        if (data.StatusCode == 200) //Success
        {
          this.diagLoginDelete.onNoClick();
          this.BlogListResult = [];
          this.getblogs();
          this.toastr.success("Blog Deleted Successfully!!!");
        }

        else {
          this.toastr.error("Error!!!");
        }
      },
      error => {
      }
    );
  }
  No() {
    this.diagLoginDelete.onNoClick();
  }
  initialize() {

    this.BlogDataForm = this.fb.group({
      BlogText: ['', Validators.required],
      Title: ['', Validators.required],
    });
  }

  // // a_share Blog form


  // onShareBlog(data, formDirective : FormGroupDirective){
  //  
  //     this.spinnerService.show(); 
  //     this.ShareBlogData=data;
  //     this.ShareBlogData.BlogId=localStorage.getItem("BlogId");
  //     this.ShareBlogData.ProviderUserId=localStorage.getItem("providerUserId");

  //      this.ProviderService.ShareBlogWithUserData(this.setting.getBaseUrl() + 'ConsumerHome/ShareBlogWithUserData',this.ShareBlogData).subscribe(
  //     data => {
  //       formDirective.resetForm();
  //       this.shareBlogform.reset();
  //       this.spinnerService.show();
  //       if (data.StatusCode== 200 ) { 
  //         this.toastr.success("Blog Shared Successfully!");
  //         this.diagForgetPass.onNoClick();
  //         this.spinnerService.hide();
  //       }else {
  //         this.spinnerService.hide();
  //         this.toastr.error("Error!!!");
  //       }},
  //     error => {
  //     });

  // }

  // ClosePopup(){
  //   this.shareBlogform.reset();
  //   this.diagLoginDelete.onNoClick();
  // }



}
