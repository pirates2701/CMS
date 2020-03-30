import { Component, OnInit, ViewChild } from '@angular/core';
import { ProviderService } from '../../../../Services/Provider.Service';
import { ToastrService } from 'ngx-toastr';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { ConsumerService } from '../../../../Services/ConsumerService';
import { AppSettingsService } from '../../../../Services/App-settings.Service';
import { AuthenticationService } from '../../../../Services/Authentication.Service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ProviderInformation, ProviderTag, ProviderNewInformation, insuranceModel } from '../../../../Models/Provider/ProviderModel';
import { MasterTags } from '../../../../Enum/Enums';
import { THIS_EXPR } from '@angular/compiler/src/output/output_ast';
declare var jquery: any;
// tslint:disable-next-line:no-any
declare var $: any;
@Component({
  selector: 'app-db-insurance',
  templateUrl: './db-insurance.component.html',
  styleUrls: ['./db-insurance.component.scss']
})
export class DbInsuranceComponent implements OnInit {
  insuranceForm: FormGroup;
  InsuranceListCurrentProviderCode = [];
  Insurance = [];
  InsuranceListCurrentProvider = [];
  providerModel: ProviderNewInformation;
  __PushAllTagsInObject: ProviderTag[];
  providerTag: ProviderTag;
  providerUserId = localStorage.getItem("providerUserId");
  @ViewChild('mySelect') mySelect;
  //dropdownList = [];
  //selectedItems = [];
  dropdownSettings = {};

  insuranceAllList: insuranceModel[];
  insuranceSelectedItemList: insuranceModel[];

  createEducExpForm() {
    this.insuranceForm = this.formBuilder.group({
      //insurance: this.formBuilder.control(this.InsuranceListCurrentProviderCode, Validators.required),
      insurance: this.formBuilder.control(this.insuranceSelectedItemList)
    });
  }
  initialize() {
    this.insuranceForm = this.formBuilder.group({
      //insurance: this.formBuilder.control(''),
      insurance: this.formBuilder.control('')
    });
    this.providerTag = {
      MasterCode: null,
      TypeCode: null
    }
    this.providerModel = {
      FirstName: null,
      MiddleName: null,
      LastName: null,
      LicensedAs: null,
      LicenseNumber: null,
      Gender: null,
      Email: null,
      NPI: null,
      EIN: null,
      TaxId: null,
      WebsiteLink: null,
      About: null,
      PhotoPath: null,
      VideoPath: null,
      Password: null,
      ProviderLocation: null,
      ProviderEducationDetails: null,
      ProviderExperience: null,
      // MasterEducationQualificationCategory: null,
      ProviderTag: null,
      //  StateId: null,
      ManageHoursDaysViewModel: null,
      DeleteManageHoursDaysViewModel: null,
      DeleteProviderTag: null,
      CreatedById: null
    };

  }
  constructor(private providerService: ProviderService, private toasterService: ToastrService, private spinnerService: Ng4LoadingSpinnerService, private consumerService: ConsumerService, private appSettingService: AppSettingsService, private authenticationService: AuthenticationService, private formBuilder: FormBuilder) {
    this.initialize();
    this.spinnerService.show();
    this.dropdownSettings = {
      singleSelection: false,
      idField: 'item_id',
      textField: 'item_text',
      selectAllText: 'Select All',
      unSelectAllText: 'UnSelect All',
      itemsShowLimit: 15,
      allowSearchFilter: false
    };
    
    this.providerService.GetProviderDetails(this.appSettingService.getBaseUrl() + 'GetCurrentLoginProviderDetails?providerUserId=' + this.providerUserId).subscribe(response => {
      response.data.CurrentLoginProviderViewModel.forEach(element => {
        if (element.TypeCode == MasterTags.Insurance) {
          this.InsuranceListCurrentProvider.push(element);
        }
      });
      this.insuranceSelectedItemList = [];
      this.InsuranceListCurrentProvider.forEach(element => {
        this.InsuranceListCurrentProviderCode.push(element.MasterCode);
        this.insuranceSelectedItemList.push({
          item_id: element.MasterCode,
          item_text: element.MasterName
        })
      });
    });
    this.consumerService.MasterTagList(this.appSettingService.getBaseUrl() + 'GetMasterTagForProvSignup').subscribe(response => {
      this.insuranceAllList = [];
      response.data.MasterData.forEach(element => {
        if (element.TypeCode == MasterTags.Insurance) {
          this.Insurance.push(element);
          this.insuranceAllList.push({
            item_id: element.MasterCode,
            item_text: element.MasterName
          });
        }
      });
      this.spinnerService.hide();
    });
    this.createEducExpForm();
  }
  // ngDoCheck() {  
  //   //this.mySelect.close();
  // }

  ngOnInit() {
    //   $('body').click(function(e) {
    //     debugger;
    //     var target = $(e.target), article;

    //     if(target.is('#news_gallery li .over')) {
    //        article = $('#news-article .news-article');
    //     } else if (target.is('#work_gallery li .over')) {
    //        article = $('#work-article .work-article');
    //     } else if (target.is('#search-item li')) {
    //        article = $('#search-item .search-article');
    //     }

    // });​

    //     $('mat-form-field').click(function(){
    //     $('.cdk-overlay-container').children('div').eq(0).remove();
    //     $($('.cdk-overlay-container').children('div')).css('pointer-events','none');
    //   })

    // $('body').click(function(){
    // if($('.cdk-overlay-container').children('div').length > 1){
    //   $('.cdk-overlay-container').children('div').children('div').remove();
    // }
    // })

    // $('#dropdronInsurence').on('click',function(){
    // debugger;
    //   $('#cdk-overlay-0 .ng-trigger').on('mouseleave',function(){
    //      $('.cdk-overlay-backdrop').css('width','0px').css('height','0px');
    //     $('.cdk-overlay-backdrop').click();
    //   }
    // )
    //    }
    //)

  }


  updateInsurance() {

    // $('.cdk-overlay-backdrop').click();
    debugger;
    this.spinnerService.show();
    if (this.insuranceForm.status == 'VALID') {
      this.__PushAllTagsInObject = [];
      this.insuranceForm.value.insurance.forEach(element => {
        this.__PushAllTagsInObject.push({
          //  TypeCode: element.TypeCode,
          MasterCode: element.item_id
        });
      });
    }
    this.providerModel.ProviderTag = this.__PushAllTagsInObject;
    this.providerModel.ProviderUserId = this.providerUserId;
    this.providerModel.CreatedById = localStorage.getItem("LoginUserId");
    this.providerService.PostProviderInfo(this.appSettingService.getBaseUrl() + 'SaveCurrentLoginUserInsurance', this.providerModel).subscribe(response => {

      if (response.Message = "Success") {
        this.spinnerService.hide();
        this.toasterService.success('Update successfully');
      }
      else {
        this.toasterService.error('Something went wrong');
        this.spinnerService.hide();
      }

    });
  }
}
