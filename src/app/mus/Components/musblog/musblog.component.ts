import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { smallDialogComponent } from '../../../components/Dialog/small-dialog/small-dialog.component';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ImageCropperComponent } from 'ng2-img-cropper';
import { ShareblogformComponent } from '../../../components/shareblogform/shareblogform.component';
import { AppSettingsService } from '../../../Services/App-settings.Service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ConsumerService } from '../../../Services/ConsumerService';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { MusServiceService } from '../../services/mus-service.service';
import { AddMusBlogModel, MusBlogsModel } from '../../ViewModel/musblog';

@Component({
  selector: 'app-musblog',
  templateUrl: './musblog.component.html',
  styleUrls: ['./musblog.component.scss']
})
export class MusblogComponent implements OnInit {

  @ViewChild('DeletePopUp') diagLoginDelete: smallDialogComponent;
  AddBlogShow: boolean;
  imageURL: string;
  addmusblog: AddMusBlogModel = {};
  BlogDataForm: FormGroup;
  fileToUpload: File = null;
  BlogListResult = [];
  actualImage: any;
  BlogId: any;
  currentImage: any;
  IsActive: boolean;
  ProviderId = localStorage.getItem("providerUserId");
  ShareBlogEmail: any;
  public href: string = "";
  public link: string = "";
  img: any;
  musblogModel: MusBlogsModel = {};
  @ViewChild('TemplateShare') diagForgetPass: ShareblogformComponent;
  @ViewChild('fileInput') myFileInput: ElementRef;
  @ViewChild('ImageCropperComponent') ImageCropperComponent: ImageCropperComponent
  imageChangedEvent: any = '';
  croppedImage: any = '';
  cropperReady = false;
  options =
    {
      placeholder: "Edit Me",
      key: 'CA4D5E4D3F1B2tA6B4B3A1C7D1C1E1D4C3oB-22gspwwnsyoD-16oynrwmjhtD6jef==',
      imageUploadURL: this.setting.getBaseUrl() + 'ManageTags/FroalaImageUpload',
      videoUploadURL: this.setting.getBaseUrl() + 'ManageTags/FroalaVideoUpload',
      fileUploadURL: this.setting.getBaseUrl() + 'MUS/FroalaFileUpload',
      toolbarButtons: ['fullscreen',
        'bold',
        'italic',
        'underline',
        'strikeThrough',
        //'subscript',
        //'superscript',
        '|',
        'fontFamily',
        'fontSize',
        'color',
        'inlineClass',
        'inlineStyle',
        'paragraphStyle',
        'lineHeight',
        '|',
        'paragraphFormat',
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
        'insertFile',
        'insertTable',
        '|',
        //'emoticons',
        'fontAwesome',
        'specialCharacters',
        'insertHR',
        'selectAll',
        'clearFormatting',
        '|',
        'print',
        'getPDF',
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
        "'Open Sans Condensed',sans-serif": 'Open Sans Condensed'
      },
      imageInsertButtons:
      ['imageBack', '|', 'imageUpload', 'imageByURL']
      //fontFamilyDefaultSelection: 'Font',
      //fontFamilySelection: true
    }

  constructor(private fb: FormBuilder,
    private musService: MusServiceService,
    private setting: AppSettingsService,
    private router: Router,
    private toastr: ToastrService,
    private ConsumerService: ConsumerService,
    private spinnerService: Ng4LoadingSpinnerService) {
    this.spinnerService.show();
    this.initialize();
    this.AddBlogShow = false;
    this.GetMusBlog();
    this.croppedImage = "";
  }

  ngOnInit() {
    this.musService.componentMethodCallSource.next({ color: 'none' });
  }

  initialize() {
    this.BlogDataForm = this.fb.group({
      BlogText: ['', Validators.required],
      Title: ['', Validators.required],
    });
  }

  GetMusBlog() {
    this.musblogModel.ProviderId = localStorage.getItem('providerUserId');
    this.musblogModel.MUSSiteId = localStorage.getItem('musSiteId');
    this.musService.GetMusBlog(this.setting.getBaseUrl() + 'MUS/GetMUSBlog', this.musblogModel).subscribe(response => {
      if (response.responseData.length > 0) {
        response.responseData.forEach(element => {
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
              emptyImage:element.ImagePath==null?true:false
            })
        });
      }
      this.spinnerService.hide();
    }, error => {
      this.toastr.error('Something went wrong');
      this.spinnerService.hide();
    });
  }

  fileChangeEvent(event: any): void {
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
  }

  Share(id) {
    this.href = window.location.href;
    localStorage.setItem("BlogId", id);
    this.link = this.href + "/" + id;
    this.diagForgetPass.openDialog(id);
  }

  SendEmail() {
    this.spinnerService.show();
    this.BlogId = localStorage.getItem("BlogId");
    this.ConsumerService.SendBlogEmail(this.setting.getBaseUrl() + 'ConsumerHome/BlogShareSendEmail?Email=' + this.ShareBlogEmail + '&BlogId=' + this.BlogId).subscribe(data => {
      if (data.StatusCode == 200) {
        this.spinnerService.hide();
        this.toastr.success("Email Sent");
        this.diagForgetPass.onNoClick();
      }
      else {
        this.toastr.error("Error occured");
        this.spinnerService.hide();
      }
    }, error => {
      this.toastr.error('Something went wrong');
      this.spinnerService.hide();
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
    }
  }

  AddBlogData(model) {
    debugger
    this.addmusblog.Description = model.BlogText;
    this.addmusblog.Image = this.croppedImage;
    this.addmusblog.Title = model.Title;
    if (this.BlogId != "")
      this.addmusblog.Id = this.BlogId;
    this.addmusblog.ProviderUsersId = localStorage.getItem('providerUserId');
    this.addmusblog.MusSiteId = localStorage.getItem('musSiteId');
    this.addmusblog.CreatedById = localStorage.getItem("LoginUserId");
    this.spinnerService.show();
    this.musService.AddMusBlog(this.setting.getBaseUrl() + 'MUS/AddMusBlog', this.addmusblog).subscribe(data => {
      if (data.StatusCode == 200) {
        this.BlogListResult = [];
        this.GetMusBlog();
        if (this.BlogId != "")
          this.toastr.success("Blog updated Successfully!!");
        else
          this.toastr.success("Blog created Successfully!!!");
        this.BlogId = "";
        this.AddBlogShow = false;
        this.croppedImage = "";
      }
      else {
        this.spinnerService.hide();
        this.toastr.error("Error Something went wrong!!!");
      }
    }, error => {
      this.toastr.error('Something went wrong');
      this.spinnerService.hide();
    });
  }

  FullBlog(id) {
    localStorage.setItem("MusBlogId", id);
    this.router.navigate(['/mus-module/readmoreblog']);
  }

  EditBlog(blogdetails) {
    this.cancel();
    this.AddBlogShow = true;
    this.BlogDataForm = this.fb.group({
      BlogText: [blogdetails.Description, Validators.required],
      Title: [blogdetails.Title, Validators.required]
    });
    this.currentImage = blogdetails.ImagePath;
    this.AddBlogShow = true;
    scrollTo(0, 0);
    this.BlogId = blogdetails.Id;
  }

  DeleteBlog(id) {
    this.BlogId = id;
    this.diagLoginDelete.openDialog();
  }

  cancel() {
    this.BlogDataForm.reset();
    this.imageChangedEvent = null;
    this.AddBlogShow = false;
    this.croppedImage = "";
    this.currentImage = "";
    this.BlogId = "";
  }

  Yes() {
    this.spinnerService.show();
    this.musService.DeleteMUSBlog(this.setting.getBaseUrl() + 'MUS/DeleteMUSBlog', this.BlogId).subscribe(data => {
      if (data.StatusCode == 200) {
        this.diagLoginDelete.onNoClick();
        this.BlogListResult = [];
        this.GetMusBlog();
        this.toastr.success("Blog Deleted Successfully!!!");
      }
      else {
        this.toastr.error("Error Something went wrong!!!");
        this.spinnerService.hide();
      }
    }, error => {
      this.toastr.error('Something went wrong');
      this.spinnerService.hide();
    });
  }

  No() {
    this.diagLoginDelete.onNoClick();
  }

}
