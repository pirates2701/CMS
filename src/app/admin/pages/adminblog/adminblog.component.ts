import { Component, OnInit, ViewChild } from '@angular/core';
import { Validators, FormGroup, FormBuilder } from '@angular/forms';
import { AddBlogModel } from '../../../Models/Provider/ProviderModel';
import { AdminService } from '../../../Services/AdminService';
import { AppSettingsService } from '../../../Services/App-settings.Service';
import { BlogsResult } from '../../../Models/ConsumerModel';
import { Router, ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { DialogContentExample } from '../../../components/Dialog/Dialog.Component';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { ConsumerService } from '../../../Services/ConsumerService';
import { ProviderService } from '../../../Services/Provider.Service';
import { CropperSettings, Bounds } from 'ng2-img-cropper';
import { ShareblogformComponent } from '../../../components/shareblogform/shareblogform.component'
declare var $;
@Component({
  selector: 'app-adminblog',
  templateUrl: './adminblog.component.html',
  styleUrls: ['./adminblog.component.scss']
})

export class AdminblogComponent implements OnInit {
  BlogListData: BlogsResult;
  BlogListResult = [];
  p: number;
  pagelength: any = true;
  BlogInformation: any = {};
  BlogDataForm: FormGroup;
  currentImage: any;
  AddBlogShow: boolean;
  BlogId: any;
  addblog: AddBlogModel = {};
  data1: any;
  cropperSettings1: CropperSettings;
  fileToUpload: File = null;
  imageURL: string;
  ShareBlogEmail: any;
  public href: string = "";
  public link: string = "";
  @ViewChild('TemplateShare') diagForgetPass: ShareblogformComponent;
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
  fileChangeEvent(event: any): void {
    this.imageChangedEvent = event;
  }
  imageCropped(image: string) {
    this.croppedImage = image;
    this.currentImage = "";
  }
  imageLoaded() {
    this.cropperReady = true;
  }
  imageLoadFailed() {
    console.log('Load failed');
  }
  constructor(private fb: FormBuilder, private AdminService: AdminService, private setting: AppSettingsService, private router: Router, private toastr: ToastrService, private ProviderService: ProviderService, private spinnerService: Ng4LoadingSpinnerService, private ConsumerService: ConsumerService) {
    this.AddBlogShow = false;
    this.initialize();
    this.spinnerService.show();
    this.getblogs();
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
    this.croppedImage = "";
  }

  ngOnInit() {

  }
  getblogs() {
    this.AdminService.GetActiveBlogs(this.setting.getBaseUrl() + 'AdminBlogs/GetActiveBlogs').subscribe(response => {
      if (!response.data.BlogData) {
        this.pagelength = false;
      }
      //this.pagelength=response.data.BlogData.length==0?false:true;
      response.data.BlogData.forEach(element => {
        this.BlogListData = response.data.BlogData;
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
            ProviderUrl: this.setting.webUrl() + "providerinfo" + "/" + element.URL,
            emptyImage: element.ImagePath == null ? true : false
          }

        )
      });
      this.spinnerService.hide();
    });
  }
  onImageSelectUpdate(files: FileList) {
    this.fileToUpload = files.item(0);
    var myReader: FileReader = new FileReader();
    myReader.readAsDataURL(this.fileToUpload);
    myReader.onloadend = (e) => {
      this.imageURL = myReader.result;
    }
  }
  FullBlog(id) {
    localStorage.setItem("BlogId", id);
    this.router.navigate(['/admin/AdminFullBlog']);
  }
  DeleteBlog(id) {
    this.AdminService.DeleteBlog(this.setting.getBaseUrl() + 'AdminBlogs/DeleteBlog?Id=' + id).subscribe(
      data => {
        if (data.StatusCode == 200) //Success
        {
          this.BlogListResult = [];
          this.AdminService.GetActiveBlogs(this.setting.getBaseUrl() + 'AdminBlogs/GetActiveBlogs').subscribe(response => {


            response.data.BlogData.forEach(element => {
              this.BlogListData = response.data.BlogData;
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
                }

              )
            });
          });
          this.toastr.success("Blog Deleted Successfully!!!");
          // window.location.reload();
        }

        else {
          this.toastr.error("Error!!!");
        }
      },
      error => {
      }
    );
  }
  // Share(id){
  //   this.href = window.location.href;
  //   localStorage.setItem("BlogId", id);
  //   this.link=this.href+"/"+id
  // //this.router.navigate([]);
  // this.diagForgetPass.openDialog();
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
  DeactivateBlog(id) {
    this.AdminService.DeactivateBlog(this.setting.getBaseUrl() + 'AdminBlogs/DeactivateBlog?Id=' + id).subscribe(
      data => {
        if (data.StatusCode == 200) //Success
        {
          this.BlogListResult = [];
          this.AdminService.GetActiveBlogs(this.setting.getBaseUrl() + 'AdminBlogs/GetActiveBlogs').subscribe(response => {


            response.data.BlogData.forEach(element => {
              this.BlogListData = response.data.BlogData;
              this.BlogListResult.push(
                {
                  Name: element.Name,
                  degreename: element.degreename,
                  PostedDate: element.PostedDate,
                  Title: element.Title,
                  Description: element.Description,
                  ImagePath: this.setting.getImageUrl() + "/" + element.ImagePath,
                  Id: element.Id,
                  providerImage: this.setting.getImageUrl() + "/" + element.providerImage
                }

              )
            });
          });
          this.toastr.success("Blog Deactivated Successfully!!!");

        }

        else {
          this.toastr.error("Error!!!");
        }
      },
      error => {
      }
    );
  }
  EditBlog(id) {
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
          this.croppedImage = "";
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
  AddBlogData(model) {

    this.addblog.Description = model.BlogText;
    this.addblog.Image = this.croppedImage;
    this.addblog.Title = model.Title;
    if (this.BlogId != "")
      this.addblog.Id = this.BlogId;
    //this.addblog.ProviderUsersId=localStorage.getItem('providerUserId');
    this.ProviderService.AddBlog(this.setting.getBaseUrl() + 'AdminBlogs/EditAdminBlog', this.addblog).subscribe(
      data => {
        this.spinnerService.show();
        if (data.StatusCode == 200) //Success
        {
          this.spinnerService.hide();
          this.croppedImage = "";
          this.currentImage = "";
          this.BlogListResult = [];
          this.getblogs();
          if (this.BlogId != "")
            this.toastr.success("Blog edit successfully!!");
          else
            this.toastr.success("Blog added successfully!!!");
          this.BlogId = "";
          this.AddBlogShow = false;
          //this.data1={};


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
  initialize() {

    this.BlogDataForm = this.fb.group({
      BlogText: ['', Validators.required],
      Title: ['', Validators.required],
    });
  }
  cancel() {
    this.BlogDataForm.reset();
    this.AddBlogShow = false;
    this.imageChangedEvent = null;
    this.croppedImage = "";
    this.currentImage = "";
  }
}
