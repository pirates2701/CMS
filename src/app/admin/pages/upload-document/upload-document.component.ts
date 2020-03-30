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
      //fontFamilyDefaultSelection: 'Font',
      //fontFamilySelection: true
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
