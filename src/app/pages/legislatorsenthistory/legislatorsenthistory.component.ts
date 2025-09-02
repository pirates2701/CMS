import { Component, Inject, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { APIService } from '../../Services/APIService';
import { AppSettingsService } from '../../Services/App-settings.Service';
import { ToastrService } from 'ngx-toastr';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { LegislatorSentHistoryModel } from '../../Models/ConsumerModel';
import { MasterTags } from '../../Enum/Enums';
import { smallDialogComponent } from '../../components/Dialog/small-dialog/small-dialog.component';
import { DOCUMENT } from '@angular/common';

@Component({
  selector: 'app-legislatorsenthistory',
  templateUrl: './legislatorsenthistory.component.html',
  styleUrls: ['./legislatorsenthistory.component.scss']
})
export class LegislatorsenthistoryComponent implements OnInit {

  @ViewChild('SuccessPopUp') dialogSuccess: smallDialogComponent;
  legislators: any[];
  // legislators: any[] = [
  //   { value: '1', viewValue: 'Josh - josh12@gmail.com' },
  //   { value: '2', viewValue: 'Sandra - sandra99@gmail.com' },
  //   { value: '3', viewValue: 'Kevin - kevin44@gmail.com' },
  // ];
  public mask = ['(', /[1-9]/, /\d/, /\d/, ')', ' ', /\d/, /\d/, /\d/, '-', /\d/, /\d/, /\d/, /\d/]
  legislatorFormGroup: FormGroup;
  articleList: any = [];
  legislatorSentHistoryModel: LegislatorSentHistoryModel = {};
  SentArticleIDs: string;
  LicensedAs = [];
  licenseNumberPlacehloder = 'License Number';
  isLicenseNumberRequired = false;
  emailRegex = /^(\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3}))$/;

  constructor(private _formBuilder: FormBuilder,
    private apiService: APIService,
    private setting: AppSettingsService,
    private toastr: ToastrService,
    @Inject(DOCUMENT) private document: Document,
    private spinnerService: Ng4LoadingSpinnerService) {
    this.GetLegislatorsFormData();
  }

  ngOnInit() {
    this.initilizeForm();
  }

  scrollToTop(): void {
    // scroll to the top of the body
    return this.document.body.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
      inline: 'start'
    });
  }

  initilizeForm() {
    this.legislatorFormGroup = this._formBuilder.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      licencedAs: ['', Validators.required],
      licencedNumber: ['', Validators.required],
      phonenumber: ['', Validators.required],
      emailaddress: ['', [Validators.required, Validators.email]],
      message: ['', Validators.required],
      selectedLegislatorID: ['', Validators.required],
      subject: ['', Validators.required],
      additionalEmail: ['', Validators.compose([Validators.pattern(this.emailRegex)])],
      selectedArticle: ['']
    });
  }

  GetLegislatorsFormData() {
    this.spinnerService.show();
    this.apiService.getData(this.setting.getBaseUrl() + 'Legislators/GetLegislatorsFormData', null)
      .subscribe(response => {
        debugger
        this.articleList = [];
        this.articleList = response.body.data.LegislatorsFormDataResponse.Articles;
        this.legislators = response.body.data.LegislatorsFormDataResponse.Legislators;
        console.log('this.articleList', this.articleList)
        this.spinnerService.hide();
      }, err => {
        this.toastr.error('Something went wrong');
        this.spinnerService.hide();
      });

    this.apiService.getData(this.setting.getBaseUrl() + 'GetMasterTagForProvSignup', null)
      .subscribe(response => {
        debugger
        this.LicensedAs = response.body.data.MasterData.filter(x => x.TypeCode == MasterTags.LicensedAs).sort((a, b) => a.OrderOnUI - b.OrderOnUI);
      }, err => {
        this.toastr.error('Something went wrong');
        this.spinnerService.hide();
      });
  }

  addRemoveValidation(masterName) {
    let result: boolean = masterName.value.MasterName.includes("Associate");
    if (result) {
      this.isLicenseNumberRequired = false;
      this.licenseNumberPlacehloder = 'Associate License Number';
      this.legislatorFormGroup.controls["licencedNumber"].setErrors(null);
      this.legislatorFormGroup.controls["licencedNumber"].clearValidators();
      this.legislatorFormGroup.controls["licencedNumber"].updateValueAndValidity();
    } else {
      this.isLicenseNumberRequired = true;
      this.licenseNumberPlacehloder = 'License Number';
      this.legislatorFormGroup.controls["licencedNumber"].setValidators(Validators.required);
      this.legislatorFormGroup.controls["licencedNumber"].updateValueAndValidity();
    }
  }

  validateArticleLength(ArticleID) {
    if (this.articleList.filter(x => x.IsChecked).length > 3) {
      this.articleList.filter(x => x.ArticleID == ArticleID)[0].IsChecked = false;
      // $("#selectedArticle2").prop("checked", false);
      this.toastr.warning('Maximum 3 articles allowed');
    }
  }

  saveData() {
    debugger
    if (this.legislatorFormGroup.valid) {
      this.spinnerService.show();
      this.SentArticleIDs = '';
      // this.articleList.filter(x => x.IsChecked).forEach(element => {
      //   if (this.SentArticleIDs == '') {
      //     this.SentArticleIDs = element.ArticleID
      //   } else {
      //     this.SentArticleIDs = this.SentArticleIDs + ',' + element.ArticleID
      //   }
      // });

      if (this.articleList.filter(x => x.IsChecked).length > 3) {
        this.toastr.warning('Maximum 3 articles allowed.');
        this.spinnerService.hide();
        return;
      }
      debugger

      //this.legislatorSentHistoryModel.SelectedLegislatorEmail = this.legislators.filter(x => x.LegislatorID == this.legislatorFormGroup.value.selectedLegislatorID)[0].Email;
      this.legislatorSentHistoryModel.SenderFirstName = this.legislatorFormGroup.value.firstName;
      this.legislatorSentHistoryModel.SenderLastName = this.legislatorFormGroup.value.lastName;
      this.legislatorSentHistoryModel.LicenseType = this.legislatorFormGroup.value.licencedAs.MasterCode;
      this.legislatorSentHistoryModel.LicenseTypeText = this.legislatorFormGroup.value.licencedAs.MasterName;
      this.legislatorSentHistoryModel.LicenseNumber = this.legislatorFormGroup.value.licencedNumber;
      this.legislatorSentHistoryModel.SenderPhoneNumber = this.legislatorFormGroup.value.phonenumber;
      this.legislatorSentHistoryModel.SenderEmailAddress = this.legislatorFormGroup.value.emailaddress;
      this.legislatorSentHistoryModel.SelectedLegislatorID = this.legislatorFormGroup.value.selectedLegislatorID;
      this.legislatorSentHistoryModel.SentCustomMessage = this.legislatorFormGroup.value.message;
      this.legislatorSentHistoryModel.Subject = this.legislatorFormGroup.value.subject;
      this.legislatorSentHistoryModel.AdditionalEmail = this.legislatorFormGroup.value.additionalEmail;
      this.legislatorSentHistoryModel.IsLicenseNumberRequired = this.isLicenseNumberRequired;
      this.legislatorSentHistoryModel.AMHAArticles = this.articleList.filter(x => x.IsChecked);
      this.apiService.postData(this.setting.getBaseUrl() + 'Legislators/AddLegislatorSentHistory', this.legislatorSentHistoryModel, null).subscribe(response => {
        debugger
        if (response.body.StatusCode == 200) {
          //this.toastr.success(response.body.Message);
          this.dialogSuccess.openDialog('150PX', '350PX', true);
          this.spinnerService.hide();
          this.scrollToTop();
          // this.initilizeForm();
          // this.GetLegislatorsFormData();
        }
        else {
          this.toastr.error('Something went wrong');
          this.spinnerService.hide();
        }
      });
    }
    else {
      this.toastr.error('Please fill in the required fields');
    }
    
  }

  Ok() {
    this.dialogSuccess.onNoClick();
    window.location.reload();
  }

}
