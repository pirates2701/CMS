import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { HeaderContentModel } from '../../ViewModel/uploadPhotoVideo';
import { MusServiceService } from '../../services/mus-service.service';
import { AppSettingsService } from '../../../Services/App-settings.Service';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-headercontent',
  templateUrl: './headercontent.component.html',
  styleUrls: ['./headercontent.component.scss']
})
export class HeadercontentComponent implements OnInit {

  headerContentForm: FormGroup;
  headerContentModel: HeaderContentModel = {};
  headerContentText: string;
  isDisplay: true;

  options =
    {
      placeholder: "Edit Me",
      key: 'CA4D5E4D3F1B2tA6B4B3A1C7D1C1E1D4C3oB-22gspwwnsyoD-16oynrwmjhtD6jef==',
      imageUploadURL: this.appSettingService.getBaseUrl() + 'ManageTags/FroalaImageUpload',
      videoUploadURL: this.appSettingService.getBaseUrl() + 'ManageTags/FroalaVideoUpload',
      fileUploadURL: this.appSettingService.getBaseUrl() + 'MUS/FroalaFileUpload',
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
      
    }

  constructor(private fb: FormBuilder,
    private toastr: ToastrService,
    private spinnerService: Ng4LoadingSpinnerService,
    private appSettingService: AppSettingsService,
    private musService: MusServiceService) {
    this.initialize();
  }

  ngOnInit() {
    this.spinnerService.show();
    this.GetHeaderContentDetail();
    this.musService.componentMethodCallSource.next({ color: 'none' });
  }

  initialize() {
    this.headerContentForm = this.fb.group({
      //headerContentText: [this.headerContentText, Validators.required],
      headerContentText: [this.headerContentText],
      isDisplay: [false]      
    });
  }

  GetHeaderContentDetail() {
   
    this.musService.GetHeaderContentDetail(this.appSettingService.getBaseUrl() + 'MUS/GetHeaderContentDetail?MusSiteId=' + localStorage.getItem('musSiteId')).subscribe(response => {
      this.headerContentText = response.responseData.HeaderContentText;
      this.isDisplay = response.responseData.IsContentDisplay;
      this.initialize();
      this.spinnerService.hide();
    }, err => {
      this.toastr.error('Something went wrong');
      this.spinnerService.hide();
    });
  }

  AddHeaderContent() {
    if (this.headerContentForm.valid) {
      this.spinnerService.show();
      this.headerContentModel.MusSiteId = localStorage.getItem('musSiteId');
      this.headerContentModel.HeaderContentText = this.headerContentForm.value.headerContentText;
      this.headerContentModel.IsContentDisplay = this.isDisplay;
      // if(this.headerContentModel.HeaderContentText === null && this.isDisplay === true )
      // {
      //   this.headerContentModel.HeaderContentText = this.headerContentForm.value.headerContentText;
      //   this.headerContentModel.IsContentDisplay = this.isDisplay;
      // }
      this.musService.AddHeaderContent(this.appSettingService.getBaseUrl() + 'MUS/AddHeaderContent', this.headerContentModel).subscribe(response => {
        this.toastr.success('Header Content saved successfully!');
        this.spinnerService.hide();
      }, err => {
        this.toastr.error('Something went wrong');
        this.spinnerService.hide();
      });
    }
    // else {
    //   this.toastr.warning('Please fill the required field.');
    // }
  }
}
