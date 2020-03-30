import { Component, OnInit } from '@angular/core';
import { ProviderService } from '../../../../Services/Provider.Service';
import { ToastrService } from 'ngx-toastr';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { ConsumerService } from '../../../../Services/ConsumerService';
import { AppSettingsService } from '../../../../Services/App-settings.Service';
import { AuthenticationService } from '../../../../Services/Authentication.Service';
import { FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms';
import { MasterTags } from '../../../../Enum/Enums';
import { ProviderTag, ProviderInformation, insuranceModel } from '../../../../Models/Provider/ProviderModel';

@Component({
  selector: 'app-db-problem-skill-insurance',
  templateUrl: './db-problem-skill-insurance.component.html',
  styleUrls: ['./db-problem-skill-insurance.component.scss']
})
export class DbProblemSkillInsuranceComponent implements OnInit {
  Insurance = [];
  Problems = [];
  Speciality = [];
  Skills = [];
  UncommonProblems = [];
  CommonProblems = [];
  SocialProblems = [];
  ProblemListCurrentProvider = [];
  ProblemListCurrentProviderProblemCode = [];
  InsuranceListCurrentProvider = [];
  problemSkillsForm: FormGroup;
  providerUserId = localStorage.getItem("providerUserId");
  problemControl = new FormControl('', [Validators.required]);
  MasterTagResult = [];
  __PushAllTagsInObject: ProviderTag[];
  providerTag: ProviderTag;
  providerModel: ProviderInformation;
  selected: FormControl;
  SkillsListCurrentProvider = [];
  SkillsListCurrentProviderCode = [];
  CommonProblemListCurrentProviderCode = [];
  UncommonProblemListCurrentProviderCode = [];
  SocialProblemListCurrentProviderCode = [];
  //InsuranceListCurrentProviderCode = [];
  CommonProblemListCurrentProvider = [];
  UncommonProblemListCurrentProvider = [];
  SocialProblemListCurrentProvider = [];
  TypeOfServiceCurrentProvider = [];
  TypeOfServiceCurrentProviderCode = [];
  TypeOfService = [];
  CommonProblemAllList: insuranceModel[];
  CommonProblemSelectedItemList: insuranceModel[];
  UncommonProblemsAllList: insuranceModel[];
  UncommonProblemsSelectedItemList: insuranceModel[];
  SocialProblemsAllList: insuranceModel[];
  SocialProblemsSelectedItemList: insuranceModel[];
  skillAllList: insuranceModel[];
  skillSelectedItemList: insuranceModel[];
  TypeOfServiceAllList: insuranceModel[];
  TypeOfServiceSelectedItemList: insuranceModel[];
  dropdownSettings = {};
  TypeOfAgeCatg = [];
  CurrentLoginTypeOfAgeCatg = [];
  CurrentLoginTypeOfAgeCatgCode = [];
  CheckedAge = [];
  ScheduleChangeCheckbox = [];
  deletetags = [];
  addtags = [];
  __PushDeleteTagsInObject: ProviderTag[];
  __AllMasterCode: any = [];
  __AllTypeCode: any = [];
  createEducExpForm() {
    debugger;
    this.problemSkillsForm = this.formBuilder.group({
      // skill: this.formBuilder.control(this.SkillsListCurrentProviderCode),
      skill: this.formBuilder.control(this.skillSelectedItemList),
      //commonproblem: this.formBuilder.control(this.CommonProblemListCurrentProviderCode),
      commonproblem: this.formBuilder.control(this.CommonProblemSelectedItemList),
      // UncommonProblems: this.formBuilder.control(this.UncommonProblemListCurrentProviderCode),
      UncommonProblems: this.formBuilder.control(this.UncommonProblemsSelectedItemList),
      // SocialProblems: this.formBuilder.control(this.SocialProblemListCurrentProviderCode),
      SocialProblems: this.formBuilder.control(this.SocialProblemsSelectedItemList),
      // TypeOfService:this.formBuilder.control(this.TypeOfServiceCurrentProviderCode),
      TypeOfService: this.formBuilder.control(this.TypeOfServiceCurrentProviderCode),
      //insurance: this.formBuilder.control(this.InsuranceListCurrentProviderCode, Validators.required)
    });
  }
  initialize() {
    this.problemSkillsForm = this.formBuilder.group({
      skill: this.formBuilder.control(''),
      commonproblem: this.formBuilder.control(''),
      UncommonProblems: this.formBuilder.control(''),
      SocialProblems: this.formBuilder.control(''),
      TypeOfService: this.formBuilder.control('')
      //  insurance: this.formBuilder.control('')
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
      DeleteProviderTag: null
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

    this.GetMasterTagList();
    //   this.CheckedAge=[];
    //   this.TypeOfAgeCatg.forEach(item => {
    //    var checked = this.CurrentLoginTypeOfAgeCatg.findIndex(x => x.MasterCode == item.MasterCode);
    //    this.CheckedAge.push({
    //      MasterCode: item.MasterCode,
    //      MasterName: item.MasterName,
    //      TypeCode: item.TypeCode,
    //      TypeName: item.TypeName,
    //      Status: checked != -1 ? "Checked" : "Unchecked"
    //    })
    //  });
    this.createEducExpForm();
  }


  GetProviderDetails() {
    this.providerService.GetProviderDetails(this.appSettingService.getBaseUrl() + 'GetCurrentLoginProviderDetails?providerUserId=' + this.providerUserId).subscribe(response => {
      debugger;

      this.spinnerService.hide();
      response.data.CurrentLoginProviderViewModel.forEach(element => {
        // if (element.ProviderTypeCode == MasterTags.Problems) {
        //   this.ProblemListCurrentProvider.push(element);
        // }
        if (element.ProviderTypeCode == MasterTags.CommonProblems) {
          this.CommonProblemListCurrentProvider.push(element);
        }
        if (element.ProviderTypeCode == MasterTags.UncommonProblems) {
          this.UncommonProblemListCurrentProvider.push(element);
        }
        if (element.ProviderTypeCode == MasterTags.SocialProblems) {
          this.SocialProblemListCurrentProvider.push(element);
        }

        if (element.TypeCode == MasterTags.Skills) {
          this.SkillsListCurrentProvider.push(element);
        }
        if (element.TypeCode == MasterTags.TypeOfService) {
          this.TypeOfServiceCurrentProvider.push(element);
        }
        if (element.TypeCode == MasterTags.Age) {
          this.CurrentLoginTypeOfAgeCatg.push(element);
        }
      });
      // this.ProblemListCurrentProvider.forEach(element => {
      //   this.ProblemListCurrentProviderProblemCode.push(element.MasterCode);
      // });
      this.skillSelectedItemList = [];
      this.SkillsListCurrentProvider.forEach(element => {
        this.SkillsListCurrentProviderCode.push(element.MasterCode);
        this.skillSelectedItemList.push({
          item_id: element.MasterCode,
          item_text: element.MasterName
        })
      });
      this.CommonProblemSelectedItemList = [];
      this.CommonProblemListCurrentProvider.forEach(element => {
        this.CommonProblemListCurrentProviderCode.push(element.MasterCode);
        this.CommonProblemSelectedItemList.push({
          item_id: element.MasterCode,
          item_text: element.MasterName
        })
      });
      this.UncommonProblemsSelectedItemList = [];
      this.UncommonProblemListCurrentProvider.forEach(element => {
        this.UncommonProblemListCurrentProviderCode.push(element.MasterCode);
        this.UncommonProblemsSelectedItemList.push({
          item_id: element.MasterCode,
          item_text: element.MasterName
        })
      });
      this.SocialProblemsSelectedItemList = [];
      this.SocialProblemListCurrentProvider.forEach(element => {
        this.SocialProblemListCurrentProviderCode.push(element.MasterCode);
        this.SocialProblemsSelectedItemList.push({
          item_id: element.MasterCode,
          item_text: element.MasterName
        })
      });
      this.TypeOfServiceSelectedItemList = [];
      this.TypeOfServiceCurrentProvider.forEach(element => {
        this.TypeOfServiceCurrentProviderCode.push(element.MasterCode);
        this.TypeOfServiceSelectedItemList.push({
          item_id: element.MasterCode,
          item_text: element.MasterName
        })
      });
      this.CheckedAge = [];
      this.TypeOfAgeCatg.forEach(item => {
        var checked = this.CurrentLoginTypeOfAgeCatg.findIndex(x => x.MasterCode == item.MasterCode);
        this.CheckedAge.push({
          MasterCode: item.MasterCode,
          MasterName: item.MasterName,
          TypeCode: item.TypeCode,
          TypeName: item.TypeName,
          Status: checked != -1 ? "Checked" : "Unchecked"
        })
      });
      // this.InsuranceListCurrentProvider.forEach(element => {
      //   this.InsuranceListCurrentProviderCode.push(element.MasterCode);
      // });
    });
  }


  GetMasterTagList() {
    this.consumerService.MasterTagList(this.appSettingService.getBaseUrl() + 'GetMasterTagForProvSignup').subscribe(response => {
      debugger;
      this.CommonProblemAllList = [];
      this.UncommonProblemsAllList = [];
      this.SocialProblemsAllList = [];
      this.skillAllList = [];
      this.TypeOfServiceAllList = [];
      this.TypeOfAgeCatg = [];
      response.data.MasterData.forEach(element => {
        this.MasterTagResult.push({
          TypeCode: element.TypeCode,
          TypeName: element.TypeName,
          MasterName: element.MasterName,
          MasterCode: element.MasterCode
        })
        if (element.TypeCode == MasterTags.Speciality) {
          this.Speciality.push(element);
        }
        if (element.TypeCode == MasterTags.Skills) {
          this.Skills.push(element);
          this.skillAllList.push({
            item_id: element.MasterCode,
            item_text: element.MasterName
          });
        }
        if (element.TypeCode == MasterTags.UncommonProblems) {
          this.UncommonProblems.push(element);
          this.UncommonProblemsAllList.push({
            item_id: element.MasterCode,
            item_text: element.MasterName
          });
        }
        if (element.TypeCode == MasterTags.CommonProblems) {
          this.CommonProblems.push(element);
          this.CommonProblemAllList.push({
            item_id: element.MasterCode,
            item_text: element.MasterName
          });
        }
        if (element.TypeCode == MasterTags.SocialProblems) {
          this.SocialProblems.push(element);
          this.SocialProblemsAllList.push({
            item_id: element.MasterCode,
            item_text: element.MasterName
          });
        }
        if (element.TypeCode == MasterTags.TypeOfService) {
          this.TypeOfService.push(element);
          this.TypeOfServiceAllList.push({
            item_id: element.MasterCode,
            item_text: element.MasterName
          });
        }
        if (element.TypeCode == MasterTags.Age) {
          this.TypeOfAgeCatg.push(element);
        }
      });
      this.GetProviderDetails();
    });
  }
  OnToggleTag(event) {
    debugger;
    if (event.checked == true) {
      this.addtags.push(event.source.value);
      if (this.deletetags.includes(event.source.value)) {
        let index = this.deletetags.indexOf(event.source.value);
        this.deletetags.splice(index, 1);

      }
    }
    else {
      this.deletetags.push(event.source.value);
      if (this.addtags.includes(event.source.value)) {
        let index = this.addtags.indexOf(event.source.value);
        this.addtags.splice(index, 1);
      }
    }
  }
  ngOnInit() {
  }
  updatePrblmSkillIns() {
    debugger;
    this.spinnerService.show();
    if (this.problemSkillsForm.status == 'VALID') {
      this.__PushAllTagsInObject = [];
      this.__PushDeleteTagsInObject = [];
      this.providerModel.ProviderTag = [];
      this.problemSkillsForm.value.skill.forEach(element => {
        debugger;
        this.__PushAllTagsInObject.push({
          MasterCode: element.item_id
        });
      });
      this.problemSkillsForm.value.commonproblem.forEach(element => {

        this.__PushAllTagsInObject.push({
          MasterCode: element.item_id
        });
      });
      this.problemSkillsForm.value.UncommonProblems.forEach(element => {

        this.__PushAllTagsInObject.push({
          MasterCode: element.item_id
        });
      });
      this.problemSkillsForm.value.SocialProblems.forEach(element => {

        this.__PushAllTagsInObject.push({
          // TypeCode: element.TypeCode,
          MasterCode: element.item_id
        });
      });
      this.problemSkillsForm.value.TypeOfService.forEach(element => {
        debugger
        this.__PushAllTagsInObject.push({
          // TypeCode: element.TypeCode,
          MasterCode: element.item_id
        });
      });

      this.addtags.forEach(element => {
        this.__PushAllTagsInObject.push({
          TypeCode: element.TypeCode,
          MasterCode: element.MasterCode
        });
      });
      if (this.__PushAllTagsInObject != undefined) {
        this.__PushAllTagsInObject.forEach(element => {
          this.__AllMasterCode.push(element.MasterCode);
          this.__AllTypeCode.push(element.TypeCode);
        })
      }

   //delete tags
    this.deletetags.forEach(element => {
      this.__PushDeleteTagsInObject.push({
        TypeCode: element.TypeCode,
        MasterCode: element.MasterCode
      });
    });
    if (this.__PushDeleteTagsInObject != undefined) {
      this.__PushDeleteTagsInObject.forEach(element => {
        this.__AllMasterCode.push(element.MasterCode);
        this.__AllTypeCode.push(element.TypeCode);
      })
    }
      this.providerModel.ProviderTag = this.__PushAllTagsInObject;
      this.providerModel.ProviderUserId = this.providerUserId;
      this.providerModel.DeleteProviderTag = this.__PushDeleteTagsInObject;
      this.providerService.PostProviderInfo(this.appSettingService.getBaseUrl() + 'SaveCurrentLoginUserProblemSkill', this.providerModel).subscribe(response => {

        if (response.Message = "Success") {
          this.spinnerService.hide();
          this.toasterService.success('Update successfully');
        }
        else {
          this.spinnerService.show();
          this.toasterService.error('Something went wrong');
        }
      });
    }
  }
}
