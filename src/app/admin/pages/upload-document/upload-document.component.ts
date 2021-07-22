import { Component, OnInit } from '@angular/core';
import { Validators, FormGroup, FormBuilder } from '@angular/forms';
import { AdminService } from '../../../Services/AdminService';
import { AppSettingsService } from '../../../Services/App-settings.Service';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { ToastrService } from 'ngx-toastr';
@Component({
  selector: 'app-upload-document',
  templateUrl: './upload-document.component.html',
  styleUrls: ['./upload-document.component.scss']
})
export class UploadDocumentComponent implements OnInit {
  PageContent:string;
  PageName:string;
  PageList=[];
  AdminUserId = localStorage.getItem("LoginUserId");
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
        '|',
        'fontFamily',
        'fontSize',
        'textColor',
        'backgroundColor',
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
        style10: 'Code',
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

  constructor( private fb: FormBuilder,private AdminService: AdminService, private setting: AppSettingsService,private spinnerService: Ng4LoadingSpinnerService,private toastr: ToastrService) {
    this.initialize();

   }

  ngOnInit() {
  }

  
  initialize() {

  }
 
  save()
  {
    var obj=
    {
      PageContent:this.PageContent,
      PageCode:this.PageName,
      CreatedById:this.AdminUserId
    }
    this.AdminService.SaveDynamicPageContent(this.setting.getBaseUrl() + "StaticPages/SaveDynamicPageContent", obj).subscribe(
          data => {
            if (data.StatusCode == 200) //Success
            {
              this.spinnerService.hide();
              this.toastr.success("Page Content  Added successfully");
              this.PageContent="";
              this.PageName="";
            }
  
            else {
              this.toastr.error("Something went wrong!!!");
            }
          },
          error => {
          }
        );
      }
      Getdata()
      {this.spinnerService.show();
        debugger;
        this.AdminService.GetDynamicPageContent(this.setting.getBaseUrl() + 'StaticPages/GetDynamicPageContent?pagecode='+this.PageName).subscribe(response => {
           
                  if(response.data.DynamicPagesContentModel!=null)
                    this.PageContent=response.data.DynamicPagesContentModel.PageContent
                    else
                    this.PageContent="";
              
                    this.spinnerService.hide();
            })
      }
      Clear()
      {
        this.PageContent='';
        this.PageName='';
      }

}
