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
      key: 'oE4B3D1C2G2B1rA1C7A6D6E1D4F4E1C10A6euiyzqqtigqeuD-8hxA-21cdbB-9H5lC-7G-7==',
      imageUploadURL: this.appSettingService.getBaseUrl() + 'ManageTags/FroalaImageUpload',
      videoUploadURL: this.appSettingService.getBaseUrl() + 'ManageTags/FroalaVideoUpload',
      fileUploadURL: this.appSettingService.getBaseUrl() + 'MUS/FroalaFileUpload',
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
