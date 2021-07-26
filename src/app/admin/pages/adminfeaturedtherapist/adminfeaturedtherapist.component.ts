import { Component, OnInit, ViewChild } from '@angular/core';
import { AppSettingsService } from '../../../Services/App-settings.Service';
import { AdminService } from '../../../Services/AdminService';
import { CropperSettings, Bounds } from 'ng2-img-cropper';
import { Validators, FormGroup, FormBuilder } from '@angular/forms';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { ToastrService } from 'ngx-toastr';
import { smallDialogComponent } from '../../../components/Dialog/small-dialog/small-dialog.component';
@Component({
  selector: 'app-adminfeaturedtherapist',
  templateUrl: './adminfeaturedtherapist.component.html',
  styleUrls: ['./adminfeaturedtherapist.component.scss']
})
export class AdminfeaturedtherapistComponent implements OnInit {
  @ViewChild('DeletePopUp') diagLoginDelete: smallDialogComponent;
  @ViewChild('activatePopup') diagActiveDeActive: smallDialogComponent;
  ProviderListResult = [];
  cropperSettings1: CropperSettings;
  data1: any;
  fileToUpload: File = null;
  imageURL: string;
  FeatureTherapistForm: FormGroup;
  addNewTherapist: any = {};
  AdminUserId = localStorage.getItem("LoginUserId");
  TherapistList = [];
  croppedWidth: number;
  croppedHeight: number;
  AddTherapistShow: boolean;
  TherapistInformation: any = {};
  currentImage: any;
  addtherapist = true;
  updatetherapist = false;
  TherapistId: any = "";
  deleteId: any;
  PageLength: any = true;
  imageChangedEvent: any = '';
  croppedImage: any = '';
  cropperReady = false;
  activeDeActive: string;
  activeDeActiveModel: any = {};
  therapistId: any;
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
  constructor(private AdminService: AdminService, private setting: AppSettingsService, private fb: FormBuilder, private toastr: ToastrService, private spinnerService: Ng4LoadingSpinnerService) {
    this.spinnerService.show();
    this.GetProviderList();
    this.initialize();
    this.GetTherapist();
    this.AddTherapistShow = false;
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

    this.croppedImage = {};
  }

  ngOnInit() {
  }
  GetProviderList() {
    this.AdminService.ProviderList(this.setting.getBaseUrl() + 'ManageUser/GetProviderList').subscribe(response => {
      response.data.Providers.forEach(element => {

        this.ProviderListResult.push(
          {
            Id: element.ProviderUserId,
            Name: element.FirstName + ' ' + element.LastName,
            Email: element.Email,
            AdminImage: this.setting.getImageUrl() + "/" + element.PhotoPath,
          }
        )
      });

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
  initialize() {

    this.FeatureTherapistForm = this.fb.group({
      Provider: this.fb.control('', Validators.required),
      About: ['', Validators.required],
    });
  }
  Clear() {
    this.FeatureTherapistForm.reset();
    this.croppedImage = "";
    this.currentImage = "";
    this.imageChangedEvent = null;
    this.AddTherapistShow = false;
    this.TherapistId = "";
    this.addtherapist = true;
    this.updatetherapist = false;
  }
  AddFeatureTherapistData(model) {

    this.addNewTherapist.ProviderUsersId = model.Provider;
    this.addNewTherapist.About = model.About;
    this.addNewTherapist.Photo = this.croppedImage;
    this.addNewTherapist.CreatedById = this.AdminUserId
    if (this.TherapistId != "")
      this.addNewTherapist.Id = this.TherapistId;
    this.AdminService.SaveFeatureTherapist(this.setting.getBaseUrl() + 'StaticPages/SaveFeatureTherapist', this.addNewTherapist).subscribe(
      data => {
        this.spinnerService.show();
        if (data.StatusCode == 200) //Success
        {
          this.croppedImage = "";
          this.FeatureTherapistForm.reset();
          this.TherapistList = [];
          this.GetTherapist();
          this.spinnerService.hide();
          //this.currentImage="";
          this.AddTherapistShow = false;
          if (this.TherapistId != "")
            this.toastr.success("Therapist Updated Successfully!!!");
          else
            this.toastr.success("New Therapist Added Successfully!!!");
          this.TherapistId = "";
          //this.currentImage="";
          this.addtherapist = true;
          this.updatetherapist = false;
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
  GetTherapist() {
    this.AdminService.GetFeatureTherapist(this.setting.getBaseUrl() + 'StaticPages/GetFeatureTherapist').subscribe(response => {
      if (!response.data.FeatureTherapistModel) {
        this.PageLength = false;
      }
      this.croppedImage = "";
      this.TherapistList = [];
      response.data.FeatureTherapistModel.forEach(element => {

        this.TherapistList.push(
          {
            ProviderUsersId: element.ProviderUsersId,
            Id: element.Id,
            About: element.About,
            Photo: this.setting.getImageUrl() + "/" + element.Photo,
            Name: element.Name,
            IsActive: element.IsActive,
            ActiveDeAvtive: element.ActiveDeAvtive
          }

        )
      });
      this.spinnerService.hide();
    });

  }
  //image crop
  // cropped(bounds: Bounds) {

  //   this.croppedHeight = bounds.bottom - bounds.top;
  //   this.croppedWidth = bounds.right - bounds.left;
  //   this.currentImage="";

  // }
  EditTherapist(id) {
    this.Clear();
    this.AdminService.EditTherapist(this.setting.getBaseUrl() + 'StaticPages/EditFeatureTherapist?TherapistId=' + id).subscribe(
      data => {
        if (data.StatusCode == 200) //Success
        {

          this.TherapistInformation = data.data.FeatureTherapistById;
          this.FeatureTherapistForm = this.fb.group({
            Provider: this.fb.control(this.TherapistInformation.ProviderUsersId, Validators.required),
            About: [this.TherapistInformation.About, Validators.required],
          });
          this.currentImage = this.setting.getImageUrl() + "/" + this.TherapistInformation.Photo;
          scroll(0, 0);
          this.addtherapist = false;
          this.updatetherapist = true;
          this.TherapistId = this.TherapistInformation.Id;
          this.AddTherapistShow = true;
        }
        else {

        }
      },
      error => {
      }
    );
  }
  DeleteTherapist(id) {
    this.deleteId = id;
    this.diagLoginDelete.openDialog();
  }
  Yes() {
    this.AdminService.DeleteCarsouel(this.setting.getBaseUrl() + 'StaticPages/DeleteFeatureTherapist?TherapistId=' + this.deleteId).subscribe(
      data => {
        if (data.StatusCode == 200) //Success
        {
          this.diagLoginDelete.onNoClick();
          this.TherapistList = [];
          this.GetTherapist();
          this.toastr.success("Therapist Deleted Successfully!!!");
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
  ToggleAdd() {
    this.FeatureTherapistForm.reset();
    this.TherapistId = "";
    this.croppedImage = "";
    this.addtherapist = true;
    this.updatetherapist = false;
    this.currentImage = "";
    this.imageChangedEvent = null;
    if (this.AddTherapistShow == true)
      this.AddTherapistShow = false;
    else
      this.AddTherapistShow = true;
    scroll(0, 0);

  }

  openActivePopup(item) {
    this.therapistId = item.Id;
    this.activeDeActive = item.IsActive === true ? 'De-activate' : 'Active';
    this.diagActiveDeActive.openDialog();
  }

  ActiveDeActiveTherapist() {
    this.spinnerService.show();
    this.activeDeActiveModel.TherapistId = this.therapistId;
    this.activeDeActiveModel.UserId = localStorage.getItem("LoginUserId");
    this.AdminService.ActiveDeActiveContents(this.setting.getBaseUrl() + 'StaticPages/ActiveDeActiveTherapist', this.activeDeActiveModel).subscribe(data => {
      if (data.StatusCode == 200) {
        this.diagActiveDeActive.onNoClick();
        this.GetTherapist();
        this.toastr.success("Therapist " + this.activeDeActive + " Successfully!!!");
      }
      else {
        this.toastr.error("Error Something went wrong !!!");
        this.spinnerService.hide();
      }
    }, error => {
      this.toastr.error('Something went wrong!!!');
      this.spinnerService.hide();
    });
  }
}
