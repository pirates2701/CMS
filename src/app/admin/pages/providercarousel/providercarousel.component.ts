import { Component, OnInit, ViewChild } from '@angular/core';
import { CropperSettings, Bounds } from 'ng2-img-cropper';
import { AddNewCarsouelModel } from '../../../Models/AdminModel';
import { Validators, FormGroup, FormBuilder } from '@angular/forms';
import { AdminService } from '../../../Services/AdminService';
import { AppSettingsService } from '../../../Services/App-settings.Service';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { ToastrService } from 'ngx-toastr';
import { NgxCarousel } from 'ngx-carousel';
import { smallDialogComponent } from '../../../components/Dialog/small-dialog/small-dialog.component';
import { DomSanitizer } from '@angular/platform-browser';
@Component({
  selector: 'app-providercarousel',
  templateUrl: './providercarousel.component.html',
  styleUrls: ['./providercarousel.component.scss']
})
export class ProvidercarouselComponent implements OnInit {
  @ViewChild('DeletePopUp') diagLoginDelete: smallDialogComponent;
  cropperSettings1: CropperSettings;
  data1: any;
  fileToUpload: File = null;
  imageURL: string;
  addNewCarsouel: any = {};
  ProviderCarouselForm: FormGroup;
  AdminUserId = localStorage.getItem("LoginUserId");
  CarouselList = [];
  public carouselTileOne: NgxCarousel;
  CarouselInformation: any = {};
  deleteId: any;
  croppedWidth: number;
  croppedHeight: number;
  currentAdminImage: any;
  addcarosuel = true;
  updatecarosuel = false;
  CarouselId: any = "";
  ProviderLength: any = true;
  AddCarouselShow: boolean;
  detail: any;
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
    this.currentAdminImage = "";
  }
  imageLoaded() {
    this.cropperReady = true;
  }
  imageLoadFailed() {
    console.log('Load failed');
  }
  constructor(private AdminService: AdminService, private setting: AppSettingsService, private toastr: ToastrService, private spinnerService: Ng4LoadingSpinnerService, private fb: FormBuilder, private _DomSanitizer: DomSanitizer) {
    this.spinnerService.show();
    this.initialize();
    this.GetCarsouel();
    this.AddCarouselShow = false;
    this.cropperSettings1 = new CropperSettings();
    // this.cropperSettings1.width = 200;
    // this.cropperSettings1.height = 200;

    // this.cropperSettings1.croppedWidth = 200;
    // this.cropperSettings1.croppedHeight = 200;

    this.cropperSettings1.canvasWidth = 500;
    this.cropperSettings1.canvasHeight = 300;

    // this.cropperSettings1.minWidth = 10;
    // this.cropperSettings1.minHeight = 10;

    this.cropperSettings1.rounded = false;
    //this.cropperSettings1.keepAspect = false;

    this.cropperSettings1.cropperDrawSettings.strokeColor = 'rgba(255,255,255,1)';
    this.cropperSettings1.cropperDrawSettings.strokeWidth = 2;

    this.croppedImage = "";
  }

  ngOnInit() {

    this.carouselTileOne = {
      grid: { xs: 1, sm: 2, md: 3, lg: 3, all: 0 },
      speed: 1500,
      interval: 450000,
      point: {
        visible: true,
        pointStyles: `
          .ngxcarouselPoint {
            list-style-type: none;
            text-align: center;
            padding: 12px;
            margin: 0;
            white-space: nowrap;
            overflow: auto;
            box-sizing: border-box;
          }
          .ngxcarouselPoint li {
            display: inline-block;
            border-radius: 50%;
            background: #6b6b6b;
            padding: 5px;
            margin: 0 3px;
            transition: .4s;
          }
          .ngxcarouselPoint li.active {
              border: 2px solid rgba(0, 0, 0, 0.55);
              transform: scale(1.2);
              background: transparent;
            }
        `
      },
      load: 1,
      loop: true,
      touch: true,
      easing: 'ease',
      animation: 'lazy'
    };


  }
  onImageSelectUpdate(files: FileList) {
    this.fileToUpload = files.item(0);
    var myReader: FileReader = new FileReader();
    myReader.readAsDataURL(this.fileToUpload);
    myReader.onloadend = (e) => {
      this.imageURL = myReader.result;
    }
  }
  AddProviderCarouselData(model) {
    this.addNewCarsouel.Title = model.Title;
    this.addNewCarsouel.PhotoPath = this.croppedImage;
    this.addNewCarsouel.Details = model.Content;
    this.addNewCarsouel.CreatedById = this.AdminUserId;
    if (this.CarouselId != "")
      this.addNewCarsouel.Id = this.CarouselId;
    this.AdminService.SaveProviderCarousel(this.setting.getBaseUrl() + 'StaticPages/SaveProviderCarousel', this.addNewCarsouel).subscribe(
      data => {
        this.spinnerService.show();
        if (data.StatusCode == 200) //Success
        {
          this.croppedImage = "";
          this.ProviderCarouselForm.reset();
          this.CarouselList = [];
          this.GetCarsouel();
          this.spinnerService.hide();
          //this.currentAdminImage="";
          this.AddCarouselShow = false;
          if (this.CarouselId != "")
            this.toastr.success("Carosuel Updated  Successfully!!!");
          else
            this.toastr.success("New Carousel Added Successfully!!!");
          this.CarouselId = "";
          this.addcarosuel = true;
          this.updatecarosuel = false;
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

    this.ProviderCarouselForm = this.fb.group({
      Title: ['', Validators.required],
      Content: ['', Validators.required],
    });

  }
  GetCarsouel() {
    this.AdminService.GetProviderCarousel(this.setting.getBaseUrl() + 'StaticPages/GetProviderCarousel').subscribe(response => {

      if (!response.data.ProviderCarouselModel) {
        this.ProviderLength = false;
      }
      response.data.ProviderCarouselModel.forEach(element => {

        //this.detail=this._DomSanitizer.bypassSecurityTrustHtml(response.data.ProviderCarouselModel.Details)
        this.CarouselList.push(
          {
            Title: element.Title,
            Id: element.Id,
            Details: element.Details,
            //Details:this.detail,
            //Details:this._DomSanitizer.bypassSecurityTrustHtml(element.Details),
            PhotoPath: this.setting.getImageUrl() + "/" + element.PhotoPath,
          }

        )
      });
      this.spinnerService.hide();
    });

  }
  EditCarsouel(id) {
    this.Clear();
    this.AdminService.EditCarsouel(this.setting.getBaseUrl() + 'StaticPages/EditProviderCarousel?CarouselId=' + id).subscribe(
      data => {
        if (data.StatusCode == 200) //Success
        {

          this.CarouselInformation = data.data.ProviderCarouselById;
          this.ProviderCarouselForm = this.fb.group({
            Title: [this.CarouselInformation.Title],//, Validators.required],
            Content: [this.CarouselInformation.Details]//, Validators.required]
          });
          this.currentAdminImage = this.setting.getImageUrl() + "/" + this.CarouselInformation.PhotoPath;
          scroll(0, 0);
          this.addcarosuel = false;
          this.updatecarosuel = true;
          this.AddCarouselShow = true;
          this.CarouselId = this.CarouselInformation.Id;

        }

        else {

        }
      },
      error => {
      }
    );
  }
  DeleteCarsouel(id) {
    this.deleteId = id;
    this.diagLoginDelete.openDialog();
  }
  Yes() {
    this.AdminService.DeleteCarsouel(this.setting.getBaseUrl() + 'StaticPages/DeleteCarousel?CarouselId=' + this.deleteId).subscribe(
      data => {
        if (data.StatusCode == 200) //Success
        {
          this.diagLoginDelete.onNoClick();
          this.CarouselList = [];
          this.GetCarsouel();
          this.toastr.success("Carousel Deleted Successfully!!!");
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
  Clear() {
    this.ProviderCarouselForm.reset();
    //this.currentAdminImage={};
    this.croppedImage = "";
    this.AddCarouselShow = false;
    this.imageChangedEvent = null;
  }
  //image crop
  // cropped(bounds: Bounds) {
  //   this.croppedHeight = bounds.bottom - bounds.top;
  //   this.croppedWidth = bounds.right - bounds.left;
  //   this.currentAdminImage="";
  // }
  ToggleAdd() {

    this.ProviderCarouselForm.reset();
    this.croppedImage = "";
    this.imageChangedEvent = null;
    if (this.AddCarouselShow == true)
      this.AddCarouselShow = false;
    else
      this.AddCarouselShow = true;
    scroll(0, 0);

  }
}
