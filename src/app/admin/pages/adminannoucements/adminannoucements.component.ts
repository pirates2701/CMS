import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AppSettingsService } from '../../../Services/App-settings.Service';
import { AdminService } from '../../../Services/AdminService';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { ToastrService } from 'ngx-toastr';
import { element } from 'protractor';
import { smallDialogComponent } from '../../../components/Dialog/small-dialog/small-dialog.component';
import { Router } from '@angular/router';
import { DomSanitizer } from '@angular/platform-browser';
import { AddAnnouncementModel } from '../../../Models/AdminModel';
@Component({
  selector: 'app-adminannoucements',
  templateUrl: './adminannoucements.component.html',
  styleUrls: ['./adminannoucements.component.scss']
})
export class AdminannoucementsComponent implements OnInit {
  annoucementForm: FormGroup;
  editForm: FormGroup;
  announcement: string;
  content: string;
  announcementList = [];
  announcementId: string;
  deleteAnnouncementId: string;
  editAnnouncementId: string;
  editTitle: string;
  editContent: string;
  ShowAdd = true;
  ShowUpdate = false;
  addAnnouncementModel: AddAnnouncementModel = {};
  @ViewChild('DeletePopUpAnnouncement') deleteAnn: smallDialogComponent;
  @ViewChild('EditPopUpAnnouncement') editAnn: smallDialogComponent;
  options =
    {
      placeholder: "Edit Me",
      key: 'oE4B3D1C2G2B1rA1C7A6D6E1D4F4E1C10A6euiyzqqtigqeuD-8hxA-21cdbB-9H5lC-7G-7==',
      imageUploadURL: this.appSettingService.getBaseUrl() + 'ManageTags/FroalaImageUpload',
      videoUploadURL: this.appSettingService.getBaseUrl() + 'ManageTags/FroalaVideoUpload',
      fileUploadURL: this.appSettingService.getBaseUrl() + 'MUS/FroalaFileUpload',
      paragraphMultipleStyles: false,
      pastePlain: true,
      requestWithCORS: false,
      
      //attribution: false,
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
  constructor(private fb: FormBuilder, private appSettingService: AppSettingsService, private adminService: AdminService, private spinnerService: Ng4LoadingSpinnerService, private toasterService: ToastrService, private router: Router, private _DomSanitizer: DomSanitizer) {
    this.intialize();
    this.spinnerService.show();
    this.Get();
  }
  intialize() {
    this.annoucementForm = this.fb.group({
      addAnnouncement: ['', Validators.required],
      about: ['', Validators.required]
    });
    this.editForm = this.fb.group({
      title: ['', Validators.required],
      content: ['', Validators.required]
    });
  }
  ngOnInit() {
  }
  Get() {
    this.adminService.GetAnnouncement(this.appSettingService.getBaseUrl() + 'AdminBlogs/GetAnnouncement').subscribe(response => {

      if (response.Boolean = true) {
        // this.announcementList = response.data.AnnouncementViewModel;
        response.data.AnnouncementViewModel.forEach(element => {
          this.announcementList.push({
            title: element.Title,
            content: this._DomSanitizer.bypassSecurityTrustHtml(element.Content),
            id: element.Id
          });
          this.spinnerService.hide();
        });

      }
      else {
        this.spinnerService.hide();
        this.toasterService.error('Something went wrong');
      }
    });
  }
  addAnnouncement(emailFlag, emailLinkFlag) {
    this.spinnerService.show();
    if (this.annoucementForm.status == "VALID") {
      // this.announcement = this.annoucementForm.value.addAnnouncement;
      // this.content = this.annoucementForm.value.about;
      this.addAnnouncementModel.announcement = this.annoucementForm.value.addAnnouncement;
      this.addAnnouncementModel.content = this.annoucementForm.value.about;
      this.addAnnouncementModel.emailFlag = emailFlag;
      this.addAnnouncementModel.emailLinkFlag = emailLinkFlag;
      this.addAnnouncementModel.currentDate = this.GetCurrentDate();
      // this.adminService.AddAnnouncement(this.appSettingService.getBaseUrl() + 'AdminBlogs/AddAnnouncement?announcement=' + this.announcement + '&content=' + this.content +'&emailFlag='+emailFlag).subscribe(response => {
      this.adminService.AddAnnouncement(this.appSettingService.getBaseUrl() + 'AdminBlogs/AddAnnouncement', this.addAnnouncementModel).subscribe(response => {
        if (response.Boolean = true) {
          this.spinnerService.hide();
          this.announcementList = [];
          this.Get();
          this.toasterService.success('Added successfully');
          this.annoucementForm.reset();
        }
        else {
          this.spinnerService.hide();
          this.toasterService.error('Something went wrong');
        }
      });
    }
    else {
      this.spinnerService.hide();
      this.toasterService.error('Please fill the required fields');
    }
  }
  deleteAnnouncement(event) {
    this.announcementId = event;
    this.deleteAnn.openDialog();
  }
  //   Clear()
  // {
  //   this.annoucementForm.reset();
  // }
  Yes() {

    this.deleteAnnouncementId = this.announcementId;
    this.adminService.DeleteAnnouncement(this.appSettingService.getBaseUrl() + 'AdminBlogs/DeleteAnnouncement?announcementId=' + this.deleteAnnouncementId).subscribe(response => {
      if (response.Boolean == true) {

        this.deleteAnn.onNoClick();
        this.announcementList = [];
        this.Get();
        this.toasterService.success("Deleted Successfully")
      }
      else
        this.toasterService.error("Something went wrong")
    });
  }
  No() {
    this.deleteAnn.onNoClick();
  }
  editAnnouncement(event) {
    window.scrollTo(0, 0);
    this.announcementId = event;
    this.adminService.EditAnnouncement(this.appSettingService.getBaseUrl() + 'AdminBlogs/GetAnnouncementById?announcementId=' + this.announcementId).subscribe(response => {
      if (response.Boolean == true) {
        this.ShowAdd = false;
        this.ShowUpdate = true;
        this.annoucementForm = this.fb.group({
          addAnnouncement: [response.data.AnnouncementModel.Title, Validators.required],
          about: [response.data.AnnouncementModel.Content, Validators.required]
        });
      }
      else
        this.toasterService.error("Something went wrong")
    });
  }
  updateAnnouncement() {
    this.spinnerService.show();
    if (this.annoucementForm.status == "VALID") {
      // this.editTitle =  this.annoucementForm.value.addAnnouncement;
      // this.editContent = this.annoucementForm.value.about;
      // this.editAnnouncementId = this.announcementId;
      this.addAnnouncementModel.announcementId = this.announcementId;
      this.addAnnouncementModel.announcement = this.annoucementForm.value.addAnnouncement;
      this.addAnnouncementModel.content = this.annoucementForm.value.about;
      // this.adminService.UpdateAnnouncement(this.appSettingService.getBaseUrl() + 'AdminBlogs/UpdateAnnouncement?announcementId=' + this.editAnnouncementId + '&title=' + this.editTitle + '&content=' + this.editContent).subscribe(response => {
      this.adminService.UpdateAnnouncement(this.appSettingService.getBaseUrl() + 'AdminBlogs/UpdateAnnouncement', this.addAnnouncementModel).subscribe(response => {
        if (response.Boolean == true) {
          this.ShowAdd = true;
          this.ShowUpdate = false;
          this.announcementList = [];
          this.Get();
          this.annoucementForm.reset();
          this.spinnerService.hide();
          this.toasterService.success("Updated Successfully")
        }
        else {
          this.spinnerService.hide();
          this.toasterService.error("Something went wrong")
        }
      });
    }
  }
  clear() {
    this.ShowAdd = true;
    this.ShowUpdate = false;
    this.annoucementForm.reset();
  }
  readmoreAnnouncements(id) {
    //localStorage.setItem('isViewPage', 'true');
    // if (id !== undefined) {
    //   localStorage.setItem('isContent', 'true');
    //   this.router.navigate(['/mus-module/readmorecontent/' + id]);
    // } else {
    localStorage.setItem('AnnouncementsID', id);
    this.router.navigate(['/admin/AdminFullAnnouncements']);
    // }
  }
  GetCurrentDate() {
    const monthNames = ["January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"
    ];

    var date = new Date();
    var dateString = (monthNames[date.getMonth()]) + " " + date.getDate() + "," + date.getFullYear();
    return dateString.toString();
  }
}
