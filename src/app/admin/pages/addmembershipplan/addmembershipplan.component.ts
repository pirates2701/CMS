import { Component, OnInit, ViewChild } from '@angular/core';
import { Validators, FormBuilder, FormGroup } from '@angular/forms';
import { AdminService } from '../../../Services/AdminService';
import { AppSettingsService } from '../../../Services/App-settings.Service';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { ToastrService } from 'ngx-toastr';
import { Router, ActivatedRoute } from '@angular/router';
import { AddMembershipPlan, MasterPlanIncludes } from '../../../Models/AdminModel';
import { smallDialogComponent } from '../../../components/Dialog/small-dialog/small-dialog.component';

@Component({
  selector: 'app-addmembershipplan',
  templateUrl: './addmembershipplan.component.html',
  styleUrls: ['./addmembershipplan.component.scss']
})
export class AddmembershipplanComponent implements OnInit {

  @ViewChild('OpenAddChk') diagLogin: smallDialogComponent;
  @ViewChild('OpenEditChk') diagLoginEdit: smallDialogComponent;
  @ViewChild('DeletePopUp') diagLoginDelete: smallDialogComponent;
  @ViewChild("ValidateChk") ValidateChkDiag: smallDialogComponent;
  AddMembershipPlanForm: FormGroup;
  AddMembershipPlan: AddMembershipPlan;
  PlanList = [];
  TypeChangeCheckbox = [];
  Includes: MasterPlanIncludes[];
  AddMasterPlan = "";
  EditMasterPlan: any;
  EditId: any;
  DeleteId: any;
  AddTags: any = {};
  addtagshow = true;
  updatetagshow = false;
  AdminUserId = localStorage.getItem("LoginUserId");
  EditPlanId: any;
  PlanInformation: any = {};
  PlanIncludesIds = [];
  AddButton = true;
  UpdateButton = false;
  SelectedPlanChkList = [];
  DeletedPlanChk = [];
  DeletedPlanChkModel: MasterPlanIncludes[];


  constructor(private fb: FormBuilder, private appSettingService: AppSettingsService, private AdminService: AdminService, private setting: AppSettingsService, private spinnerService: Ng4LoadingSpinnerService, private toastr: ToastrService, private router: Router) {

    this.initialize();


    this.EditPlanId = localStorage.getItem('EditPlanId');
    if (this.EditPlanId != "") {
      this.AddButton = false;
      this.UpdateButton = true;
      this.spinnerService.show();
      this.AdminService.EditMembershipPlan(this.setting.getBaseUrl() + 'MembershipPlans/EditPlan?Id=' + this.EditPlanId).subscribe(response => {
        if (response.StatusCode == 200) {

          this.spinnerService.hide();
          if (response.data.MembershipPlansbyId.PlanIncludesId != null) {

            // this.AddMembershipPlan.PlanType=model.PlanType
            // this.AddMembershipPlan.PlanSpanOfTime=model.PlanDuration
            // this.AddMembershipPlan.PlanPrize=model.PlanPrize
            // this.AddMembershipPlan.PlanDescription=model.PlanDescription
            // this.AddMembershipPlan.MasterPlanIncludes=this.Includes
            this.PlanIncludesIds = response.data.MembershipPlansbyId.PlanIncludesId.split(","),
              this.AdminService.PlanList(this.setting.getBaseUrl() + 'MembershipPlans/GetPlan').subscribe(response => {
                response.data.PlanIncludedContentModel.forEach(element => {

                  var checked = this.PlanIncludesIds.findIndex(x => x.toUpperCase() == element.Id.toUpperCase());
                  this.PlanList.push({
                    Id: element.Id,
                    Content: element.Content,
                    Status: checked != -1 ? "Checked" : "Unchecked"

                  });
                });
              })

          }

          this.PlanInformation = response.data.MembershipPlansbyId;
          this.CreateMembershipPlanForm();
          //this.toastr.success("Plan updated Successfully");
        }


      })
    }
    else {
      this.AdminService.PlanList(this.setting.getBaseUrl() + 'MembershipPlans/GetPlan').subscribe(response => {
        response.data.PlanIncludedContentModel.forEach(element => {
          this.PlanList.push({
            Id: element.Id,
            Content: element.Content,
            Status: "Unchecked"

          });

        });
      })


    }
    // this.AdminService.AddMembershipPlan(this.setting.getBaseUrl() + 'MembershipPlans/Add').subscribe(response => {
    //   response.data.AddMembershipPlanModel.forEach(element => {
    //     this.AddMembershipPlan.push(element);
    //   });;
    // })

  }

  initialize() {

    this.AddMembershipPlanForm = this.fb.group({
      PlanType: ['', Validators.required],
      PlanDuration: ['1', Validators.required],
      PlanPrize: ['', Validators.required],
      PlanDescription: ['', Validators.required],
      // Email: ['', [Validators.required, Validators.email]],
      // Address: ['', Validators.required],
      // City: ['', Validators.required],
      // State: this.fb.control('', Validators.required),
      // Zip: ['', Validators.required],
      // Phone: ['', Validators.required],
      // Fax: [''],
      // imageAdmin: [''],
      // enterPassword: ['', Validators.required],
      // confirmPassword: ['', Validators.required],
    });

  }

  ngOnInit() {
  }
  getmasterplanlist() {

    this.EditPlanId = localStorage.getItem('EditPlanId');
    if (this.EditPlanId != "") {

      this.AdminService.EditMembershipPlan(this.setting.getBaseUrl() + 'MembershipPlans/EditPlan?Id=' + this.EditPlanId).subscribe(response => {
        if (response.StatusCode == 200) {

          this.spinnerService.hide();
          if (response.data.MembershipPlansbyId.PlanIncludesId != null) {

            // this.AddMembershipPlan.PlanType=model.PlanType
            // this.AddMembershipPlan.PlanSpanOfTime=model.PlanDuration
            // this.AddMembershipPlan.PlanPrize=model.PlanPrize
            // this.AddMembershipPlan.PlanDescription=model.PlanDescription
            // this.AddMembershipPlan.MasterPlanIncludes=this.Includes
            this.PlanIncludesIds = response.data.MembershipPlansbyId.PlanIncludesId.split(","),
              this.AdminService.PlanList(this.setting.getBaseUrl() + 'MembershipPlans/GetPlan').subscribe(response => {
                response.data.PlanIncludedContentModel.forEach(element => {

                  var checked = this.PlanIncludesIds.findIndex(x => x.toUpperCase() == element.Id.toUpperCase());
                  this.PlanList.push({
                    Id: element.Id,
                    Content: element.Content,
                    Status: checked != -1 ? "Checked" : "Unchecked"

                  });
                });
              })

          }

          // this.PlanInformation=response.data.MembershipPlansbyId;
          // this.CreateMembershipPlanForm();
          //this.toastr.success("Plan updated Successfully");
        }


      })
    }
    else {
      this.AdminService.PlanList(this.setting.getBaseUrl() + 'MembershipPlans/GetPlan').subscribe(response => {
        response.data.PlanIncludedContentModel.forEach(element => {
          this.PlanList.push({
            Id: element.Id,
            Content: element.Content,
            Status: "Unchecked"

          });

        });
      })


    }












    // this.AdminService.PlanList(this.setting.getBaseUrl() + 'MembershipPlans/GetPlan').subscribe(response => {
    //   response.data.PlanIncludedContentModel.forEach(element => {
    //     this.PlanList.push(element);
    //   });
    // })
  }

  OpenAddPlanDialog() {
    // this.showLoginErrorMessage = false;
    this.diagLogin.openDialog();
  }
  OpenEditPlanDialog(Id, Content) {

    this.diagLoginEdit.openDialog();
    this.EditId = Id;
    //localStorage.setItem('TemporaryId',Id);
    this.EditMasterPlan = Content;
  }
  OpenDeletePlanDialog(Id) {
    this.DeleteId = Id;
    this.diagLoginDelete.openDialog();
  }

  Yes() {
    //this.AddTags.Id=this.DeleteId;
    //this.AddTags.CreatedById=this.AdminUserId;
    this.AdminService.DeletePlan(this.setting.getBaseUrl() + 'MembershipPlans/DeletePlanIncludes?Id=' + this.DeleteId).subscribe(response => {
      if (response.StatusCode == 200) {
        this.diagLoginDelete.onNoClick();
        this.PlanList = [];
        this.getmasterplanlist();
        this.toastr.success("Plan Deleted Successfully");
      }
      else
        this.toastr.error("Something went wrong");
    })
  }
  No() {
    this.diagLoginDelete.onNoClick();
  }
  CloseValidateChk() {
    this.spinnerService.show();
    this.ValidateChkDiag.onNoClick();
    //this.router.navigate(['/providerhome']);
    this.spinnerService.hide();
  }
  AddCommonProblemChk() {
    debugger
    if (this.AddMasterPlan != "") {
      this.AddTags.Content = this.AddMasterPlan;
      this.AddTags.CreatedById = this.AdminUserId;
      this.spinnerService.show();
      this.AdminService.AddPlanContent(this.appSettingService.getBaseUrl() + 'MembershipPlans/AddPlanContent', this.AddTags).subscribe(
        Response => {
          if (Response.StatusCode == 200) {
            this.spinnerService.hide();
            this.PlanList = [];
            this.AddMasterPlan = "";
            this.getmasterplanlist();
            this.diagLogin.onNoClick();

            this.toastr.success("Plan added Successfully");
          }
          else if (Response.StatusCode == 203) {
            this.toastr.error("Plan Option Already Exist");
          }
          else {
            this.spinnerService.hide();
            this.toastr.error("Something went wrong!!!");
          }

        });
    }
    this.spinnerService.hide();
  }
  UpdatePlanChk() {

    this.AddTags.Id = this.EditId;
    //this.AddTags.Id=localStorage.getItem('TemporaryId');
    this.AddTags.Content = this.EditMasterPlan;
    this.AddTags.CreatedById = this.AdminUserId;
    this.spinnerService.show();
    this.AdminService.EditPlan(this.appSettingService.getBaseUrl() + 'MembershipPlans/AddPlanContent', this.AddTags).subscribe(response => {
      if (response.StatusCode == 200) {
        this.spinnerService.hide();
        this.PlanList = [];
        this.getmasterplanlist();
        this.diagLogin.onNoClick();
        this.toastr.success("Plan updated Successfully");
      }
      else if (response.StatusCode == 203) {
        this.toastr.error("Plan Option Already Exist");
      }
      else {
        this.spinnerService.hide();
        this.toastr.error("Something went wrong!!!");
      }
    });
    this.spinnerService.hide();
  }

  // OnToggleType(event) {
  //   if (event.checked == true) {
  //     this.TypeChangeCheckbox.push(event.source.value);
  //   }
  //   else {
  //     if (this.TypeChangeCheckbox.includes(event.source.value)) {
  //       let index = this.TypeChangeCheckbox.indexOf(event.source.value);
  //       this.TypeChangeCheckbox.splice(index, 1);
  //     }
  //   }
  // }
  OnToggleType(event) {
    if (event.checked == true) {
      this.SelectedPlanChkList.push(event.source.value);
      if (this.DeletedPlanChk.includes(event.source.value)) {
        let index = this.DeletedPlanChk.indexOf(event.source.value);
        this.DeletedPlanChk.splice(index, 1);

      }
    }
    else {
      this.DeletedPlanChk.push(event.source.value);
      if (this.SelectedPlanChkList.includes(event.source.value)) {
        let index = this.SelectedPlanChkList.indexOf(event.source.value);
        this.SelectedPlanChkList.splice(index, 1);
      }
    }
  }

  AddMembershipPlanFormSubmit(model) {
    this.spinnerService.show();
    var obj: any = {};
    this.initalizeModel();
    this.Includes = [];
    // this.AdminService.AddMembershipPlan(this.setting.getBaseUrl() + 'MembershipPlans/Add').subscribe(response => {
    //   response.data.AddMembershipPlanModel.forEach(element => {
    //     this.AddMembershipPlan.push(element);
    //   });;
    // })

    if (this.AddMembershipPlanForm.valid == true) {
      if (this.SelectedPlanChkList.length != 0) {
        this.SelectedPlanChkList.forEach(element => {
          this.Includes.push({
            // TypeCode=element.TypeCode,
            PlanIncludedContentId: element
          })
        })

        this.AddMembershipPlan.PlanType = model.PlanType
        this.AddMembershipPlan.PlanSpanOfTime = model.PlanDuration
        this.AddMembershipPlan.PlanPrize = model.PlanPrize
        this.AddMembershipPlan.PlanDescription = model.PlanDescription
        this.AddMembershipPlan.MasterPlanIncludes = this.Includes

        this.AdminService.AddMembershipPlan(this.setting.getBaseUrl() + 'MembershipPlans/Add', this.AddMembershipPlan).subscribe(
          data => {
            if (data.StatusCode == 200) {
              this.spinnerService.hide();
              this.toastr.success("Membership plan added Successfully");
              this.AddMembershipPlanForm.reset();
              //this.data1={};
              this.router.navigate(['admin/adminmembershipplan']);
            }
            else {
              this.spinnerService.hide();
              this.toastr.error("Something went wrong!!!");
            }
          },
          error => {
          }
        );
      }

      else {
        this.ValidateChkDiag.openDialog();
      }

    }
  }

  CreateMembershipPlanForm() {
    this.AddMembershipPlanForm = this.fb.group({
      PlanType: [this.PlanInformation.PlanType, Validators.required],
      PlanDuration: [this.PlanInformation.PlanSpanOfTime, ''],
      PlanPrize: [this.PlanInformation.PlanPrize, Validators.required],
      PlanDescription: [this.PlanInformation.PlanDescription, Validators.required],
      //MasterPlanIncludes:[this.PlanInformation.PlanIncludesIds,'']
    })
  }

  initalizeModel() {
    this.AddMembershipPlan = {
      Id: null,
      PlanType: null,
      PlanDescription: null,
      PlanPrize: null,
      PlanSpanOfTime: null,
    };
  }

  UpdatePlan(model) {
    this.initalizeModel();
    this.Includes = [];
    this.DeletedPlanChkModel = [];
    this.spinnerService.show();
    this.SelectedPlanChkList.forEach(element => {
      this.Includes.push({
        // TypeCode=element.TypeCode,
        PlanIncludedContentId: element
      })
    })
    this.DeletedPlanChk.forEach(element => {
      this.DeletedPlanChkModel.push({
        // TypeCode=element.TypeCode,
        PlanIncludedContentId: element
      })
    })
    this.AddMembershipPlan.Id = this.EditPlanId
    this.AddMembershipPlan.PlanType = model.PlanType
    this.AddMembershipPlan.PlanSpanOfTime = model.PlanDuration
    this.AddMembershipPlan.PlanPrize = model.PlanPrize
    this.AddMembershipPlan.PlanDescription = model.PlanDescription
    this.AddMembershipPlan.MasterPlanIncludes = this.Includes
    this.AddMembershipPlan.DeletePlanIncludes = this.DeletedPlanChkModel
    this.AdminService.AddMembershipPlan(this.setting.getBaseUrl() + 'MembershipPlans/Add', this.AddMembershipPlan).subscribe(
      data => {
        if (data.StatusCode == 200) {
          this.spinnerService.hide();
          this.toastr.success("Membership plan updated Successfully");
          this.router.navigate(['admin/adminmembershipplan']);
        }
        else {
          this.spinnerService.hide();
          this.toastr.error("Something went wrong!!!");
        }

      });
  }

}

