import { Component, OnInit,ViewChild } from '@angular/core';
import { AppSettingsService } from '../../../Services/App-settings.Service';
import { AdminService } from '../../../Services/AdminService';
import { MasterTags } from '../../../Enum/Enums';
import { ToastrService } from 'ngx-toastr';
import { Router, ActivatedRoute } from '@angular/router';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { smallDialogComponent } from '../../../components/Dialog/small-dialog/small-dialog.component';
@Component({
  selector: 'app-managetags',
  templateUrl: './managetags.component.html',
  styleUrls: ['./managetags.component.scss']
})
export class ManagetagsComponent implements OnInit {
  @ViewChild('DeletePopUp') diagLoginDelete: smallDialogComponent;
  Insurance = [];
  Age = [];
  Skills = [];
  Urgency = [];
  CashOnly = [];
  Scheduling = [];
  CommonProblems = [];
  UncommonProblems = [];
  SocialProblems = [];
  AddTagInput:any;
  AddTagInputCommonProblems:any;
  AddTagInputLessProblem:any;
  AddTagInputSocialProblem:any;
  AddTagInputInsurance:any;
  AddTagInputSkill:any;
  AddTagInputPopulation:any;
  AddTagInputCash:any;
  AddTagInputScheduling:any;
  AddTagInputUrgency:any;
  AddTagInputlanguage:any;
  AddTagInputTypeOfService:any;
  AddTagInputProvider:any;
  AddTagInputTreatment:any;
  AddTagInputCards:any;
  AddTags:any={};
  addtagshow=true;
  updatetagshow=false;
  language=[];
  TypeOfService=[];
  LicensedAs=[];
  Speciality=[];
  Cards=[];
  TagId:any;
 AdminUserId = localStorage.getItem("LoginUserId");
  constructor(private AdminService: AdminService,private appSettingService: AppSettingsService,private toastr: ToastrService,private router: Router,private spinnerService: Ng4LoadingSpinnerService) { 
   this.gettags();
   
  
  }
gettags()
{
  this.spinnerService.show();
  this.AdminService.TagsData(this.appSettingService.getBaseUrl() + 'ManageTags/GetTagsData').subscribe(response => {
      
    response.data.MasterData.forEach(element => {
   
      if (element.TypeCode == MasterTags.Age) {
        this.Age.push(element);
      }
      if (element.TypeCode == MasterTags.Insurance) {
        this.Insurance.push(element);
      }
      if (element.TypeCode == MasterTags.Skills) {
        this.Skills.push(element);
      }
      if (element.TypeCode == MasterTags.Urgency) {
        this.Urgency.push(element);
      }
      if (element.TypeCode == MasterTags.CashOnly) {
        this.CashOnly.push(element);
      }
      if (element.TypeCode == MasterTags.Scheduling) {
        this.Scheduling.push(element);
      }
      if (element.TypeCode == MasterTags.CommonProblems) {
        this.CommonProblems.push(element);
      }
      if (element.TypeCode == MasterTags.UncommonProblems) {
        this.UncommonProblems.push(element);
      }
      if (element.TypeCode == MasterTags.SocialProblems) {
        this.SocialProblems.push(element);
      }
      if(element.TypeCode == MasterTags.Language){
        this.language.push(element);
      }
      if(element.TypeCode == MasterTags.TypeOfService){
        this.TypeOfService.push(element);
      }
      if(element.TypeCode==MasterTags.LicensedAs){
        this.LicensedAs.push(element);
      }
      if(element.TypeCode==MasterTags.Speciality){
        this.Speciality.push(element);
      }
      if(element.TypeCode==MasterTags.Cards){
        this.Cards.push(element);
      }
    })
    this.spinnerService.hide();
  });
 
}
  ngOnInit() {
  }
  AddTag(TypeCode,TypeName)
  {
    if(this.AddTagInputCommonProblems!=undefined && this.AddTagInputCommonProblems!=""){
      this.saveTagValue(TypeCode,TypeName,this.AddTagInputCommonProblems);
    }else if(this.AddTagInputLessProblem!=undefined && this.AddTagInputLessProblem!=""){
      this.saveTagValue(TypeCode,TypeName,this.AddTagInputLessProblem);
    }else if(this.AddTagInputSocialProblem!=undefined && this.AddTagInputSocialProblem!=""){
      this.saveTagValue(TypeCode,TypeName,this.AddTagInputSocialProblem);
    }else if(this.AddTagInputInsurance!=undefined && this.AddTagInputInsurance!=""){
      this.saveTagValue(TypeCode,TypeName,this.AddTagInputInsurance);
    }else if(this.AddTagInputSkill!=undefined && this.AddTagInputSkill!=""){
      this.saveTagValue(TypeCode,TypeName,this.AddTagInputSkill);
    }else if(this.AddTagInputPopulation!=undefined && this.AddTagInputPopulation!=""){
      this.saveTagValue(TypeCode,TypeName,this.AddTagInputPopulation);
    }else if(this.AddTagInputCash!=undefined && this.AddTagInputCash!=""){
      this.saveTagValue(TypeCode,TypeName,this.AddTagInputCash);
    }else if(this.AddTagInputScheduling!=undefined && this.AddTagInputScheduling!=""){
      this.saveTagValue(TypeCode,TypeName,this.AddTagInputScheduling);
    }else if(this.AddTagInputUrgency!=undefined && this.AddTagInputUrgency!=""){
      this.saveTagValue(TypeCode,TypeName,this.AddTagInputUrgency);
    }else if(this.AddTagInputlanguage!=undefined && this.AddTagInputlanguage!=""){
      this.saveTagValue(TypeCode,TypeName,this.AddTagInputlanguage);
    }else if(this.AddTagInputTypeOfService!=undefined && this.AddTagInputTypeOfService!=""){
      this.saveTagValue(TypeCode,TypeName,this.AddTagInputTypeOfService);
    }else if(this.AddTagInputProvider!=undefined && this.AddTagInputProvider!=""){
      this.saveTagValue(TypeCode,TypeName,this.AddTagInputProvider);
    }else if(this.AddTagInputTreatment!=undefined && this.AddTagInputTreatment!=""){
      this.saveTagValue(TypeCode,TypeName,this.AddTagInputTreatment);
    }
    else if(this.AddTagInputCards!=undefined && this.AddTagInputCards!="")
    {
      this.saveTagValue(TypeCode,TypeName,this.AddTagInputCards);
    }
    else{

    }
    // if(this.AddTagInput!=undefined && this.AddTagInput!="")
    // {

      // this.AddTags.TypeCode=TypeCode;
      // this.AddTags.TypeName=TypeName;
      // this.AddTags.MasterName=this.AddTagInput;
      // this.AddTags.CreatedById=this.AdminUserId;
      // this.spinnerService.show();
      //  this.AdminService.AddTags(this.appSettingService.getBaseUrl() + 'ManageTags/AddNewTag',this.AddTags).subscribe(response => {
       
      //     if (response.StatusCode== 200 ) //Success
      //     {
      //       this.Age=[];
      //       this.Insurance=[];
      //       this.Skills=[];
      //       this.Urgency=[];
      //       this.CashOnly = [];
      //       this.Scheduling = [];
      //       this.CommonProblems = [];
      //       this.UncommonProblems = [];
      //       this.SocialProblems = [];
      //       this.language=[];
      //       this.TypeOfService=[];
      //       this.LicensedAs=[];
      //       this.Speciality=[];
      //       this.gettags();
      //       this.AddTagInput='';
      //       this.spinnerService.hide();
            
      //        this.toastr.success("Added Successfully!!!");
            
      //     }
    
      //     else {
      //       this.spinnerService.hide();
      //       this.toastr.error("Error!!!");
      //     }
      //   },
      //   error => {
      //   }
      // );
    // }
    // else
    // {

    // }
   }

   saveTagValue(TypeCode,TypeName,AddTagInputs){
    this.AddTags.TypeCode=TypeCode;
    this.AddTags.TypeName=TypeName;
    this.AddTags.MasterName=AddTagInputs;
    this.AddTags.CreatedById=this.AdminUserId;
    this.spinnerService.show();
     this.AdminService.AddTags(this.appSettingService.getBaseUrl() + 'ManageTags/AddNewTag',this.AddTags).subscribe(response => {
     
        if (response.StatusCode== 200 ) //Success
        {
          this.Age=[];
          this.Insurance=[];
          this.Skills=[];
          this.Urgency=[];
          this.CashOnly = [];
          this.Scheduling = [];
          this.CommonProblems = [];
          this.UncommonProblems = [];
          this.SocialProblems = [];
          this.language=[];
          this.TypeOfService=[];
          this.LicensedAs=[];
          this.Speciality=[];
          this.Cards=[];
          this.gettags();
          this.AddTagInput='';
          this.removeValue();
          this.spinnerService.hide();
          
           this.toastr.success("Added Successfully!!!");
          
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
   removeValue(){
    this.AddTagInputCommonProblems='';
    this.AddTagInputLessProblem='';
    this.AddTagInputSocialProblem='';
    this.AddTagInputInsurance='';
    this.AddTagInputSkill='';
    this.AddTagInputPopulation='';
    this.AddTagInputCash='';
    this.AddTagInputScheduling='';
    this.AddTagInputUrgency='';
    this.AddTagInputlanguage='';
    this.AddTagInputTypeOfService='';
    this.AddTagInputProvider='';
    this.AddTagInputTreatment='';
    this.AddTagInputCards='';
   }

  EditTags(MasterCode,MasterName,TypeNames)
  {    
    switch(TypeNames)
    {
      case "CommonProblems":
      this.AddTagInputCommonProblems=MasterName;
      break;
      case "UncommonProblems":
      this.AddTagInputLessProblem=MasterName;
      break;
      case "SocialProblems":
      this.AddTagInputSocialProblem=MasterName;
      break;
      case "Insurance":
      this.AddTagInputInsurance=MasterName;
      break;
      case "Skills & Methods":
      this.AddTagInputSkill=MasterName;
      break;
      case "Age":
      this.AddTagInputPopulation=MasterName;
      break;
      case "CashOnly":
      this.AddTagInputCash=MasterName;
      break;
      case "Scheduling":
      this.AddTagInputScheduling=MasterName;
      break;  
      case "Urgency":
      this.AddTagInputUrgency=MasterName;
      break;
      case "Language":
      this.AddTagInputlanguage=MasterName;
      break;
      case "TypeOfService":
      this.AddTagInputTypeOfService=MasterName;
      break;
      case "LicensedAs":
      this.AddTagInputProvider=MasterName;
      break;
      case "Speciality":
      this.AddTagInputTreatment=MasterName;
      break;  
      case "Cards":
      this.AddTagInputCards=MasterName;
    }
    // this.AddTagInput=MasterName;
    this.addtagshow=false;
    this.updatetagshow=true;
    localStorage.setItem('TemporaryMasterCode',MasterCode);
  }

  UpdateTag()
  {
    if(this.AddTagInputCommonProblems!=undefined && this.AddTagInputCommonProblems!=""){
      this.AddTags.MasterName=this.AddTagInputCommonProblems
    }else if(this.AddTagInputLessProblem!=undefined && this.AddTagInputLessProblem!=""){
      this.AddTags.MasterName=this.AddTagInputLessProblem
    }else if(this.AddTagInputSocialProblem!=undefined && this.AddTagInputSocialProblem!=""){
      this.AddTags.MasterName=this.AddTagInputSocialProblem
    }else if(this.AddTagInputInsurance!=undefined && this.AddTagInputInsurance!=""){
      this.AddTags.MasterName=this.AddTagInputInsurance
    }else if(this.AddTagInputSkill!=undefined && this.AddTagInputSkill!=""){
      this.AddTags.MasterName=this.AddTagInputSkill
    }else if(this.AddTagInputPopulation!=undefined && this.AddTagInputPopulation!=""){
      this.AddTags.MasterName=this.AddTagInputPopulation
    }else if(this.AddTagInputCash!=undefined && this.AddTagInputCash!=""){
      this.AddTags.MasterName=this.AddTagInputCash
    }else if(this.AddTagInputScheduling!=undefined && this.AddTagInputScheduling!=""){
      this.AddTags.MasterName=this.AddTagInputScheduling
    }else if(this.AddTagInputUrgency!=undefined && this.AddTagInputUrgency!=""){
      this.AddTags.MasterName=this.AddTagInputUrgency
    }else if(this.AddTagInputlanguage!=undefined && this.AddTagInputlanguage!=""){
      this.AddTags.MasterName=this.AddTagInputlanguage
    }else if(this.AddTagInputTypeOfService!=undefined && this.AddTagInputTypeOfService!=""){
      this.AddTags.MasterName=this.AddTagInputTypeOfService
    }else if(this.AddTagInputProvider!=undefined && this.AddTagInputProvider!=""){
      this.AddTags.MasterName=this.AddTagInputProvider
    }else if(this.AddTagInputTreatment!=undefined && this.AddTagInputTreatment!=""){
      this.AddTags.MasterName=this.AddTagInputTreatment
    }
    else if(this.AddTagInputCards!=undefined && this.AddTagInputCards!="")
    {
      this.AddTags.MasterName=this.AddTagInputCards
    }
    // this.AddTags.MasterName=this.AddTagInput;
    this.AddTags.MasterCode=localStorage.getItem('TemporaryMasterCode');
    this.AddTags.CreatedById=this.AdminUserId;
    this.spinnerService.show();
     this.AdminService.EditTags(this.appSettingService.getBaseUrl() + 'ManageTags/EditTag',this.AddTags).subscribe(response => {

        if (response.StatusCode== 200 ) //Success
        {
          this.Insurance = [];
          this.Age = [];
          this.Skills = [];
          this.Urgency = [];
          this.CashOnly = [];
          this.Scheduling = [];
          this.CommonProblems = [];
          this.UncommonProblems = [];
          this.SocialProblems = [];
          this.language=[];
          this.TypeOfService=[];
          this.LicensedAs=[];
          this.Speciality=[];
          this.Cards=[];
          this.gettags();
          localStorage.setItem('TemporaryMasterCode','');
          this.AddTagInput='';
          this.addtagshow=true;
          this.updatetagshow=false;
          this.removeValue();
          this.spinnerService.hide();
           this.toastr.success("Updated Successfully!!!");
          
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

  DeleteTags(Id) {
    this.TagId = Id;
    this.diagLoginDelete.openDialog();
  }
  Yes() {
     
    this.spinnerService.show();
    this.AdminService.DeleteTags(this.appSettingService.getBaseUrl() + 'ManageTags/DeleteTag?Id='+this.TagId).subscribe(response => {
      
      if (response.StatusCode== 200 ) //Success
      {
        this.Insurance = [];
        this.Age = [];
        this.Skills = [];
        this.Urgency = [];
        this.CashOnly = [];
        this.Scheduling = [];
        this.CommonProblems = [];
        this.UncommonProblems = [];
        this.SocialProblems = [];
        this.language=[];
        this.TypeOfService=[];
        this.LicensedAs=[];
        this.Speciality=[];
        this.Cards=[];
     this.gettags();
        this.spinnerService.hide();
        this.diagLoginDelete.onNoClick();
        this.toastr.success("deleted Successfully!!!");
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
  No() {
    this.diagLoginDelete.onNoClick();
  }
}