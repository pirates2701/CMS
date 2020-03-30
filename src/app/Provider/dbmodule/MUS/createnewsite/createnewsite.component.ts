import { Component, OnInit, Inject } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { CreateNewSiteModel, editNewSiteModel } from '../viewModel/musmodel';
import { ProviderService } from '../../../../Services/Provider.Service';
import { AppSettingsService } from '../../../../Services/App-settings.Service';
import { ToastrService } from 'ngx-toastr';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';

@Component({
  selector: 'app-createnewsite',
  templateUrl: './createnewsite.component.html',
  styleUrls: ['./createnewsite.component.scss']
})
export class CreatenewsiteComponent implements OnInit {

  createNewSiteModel: CreateNewSiteModel
  editNewSiteModel: editNewSiteModel;
  createNewSiteForm: FormGroup;
  rForm: FormGroup;
  siteId: string;
  constructor(private fb: FormBuilder, private providerService: ProviderService, private appSettingService: AppSettingsService, private toaster: ToastrService, public dialogRef: MatDialogRef<CreatenewsiteComponent>, @Inject(MAT_DIALOG_DATA) public data: any, private spinnerService: Ng4LoadingSpinnerService) {
    if (data.siteDetails != undefined) {
      this.createNewSiteForm = this.fb.group({
        'domainName': [data.siteDetails.DomainName, Validators.required],
        //'siteName': [data.siteDetails.SiteName, Validators.required]
      });
      this.siteId = data.siteDetails.Id;
    }
    else {
      this.createNewSiteForm = this.fb.group({
        'domainName': [null, Validators.required],
        //'siteName': [null, Validators.required]
      });
    }
    this.initialize();
  }

  ngOnInit() {

  }

  initialize() {
    this.createNewSiteModel = {
      SiteName: null,
      DomainName: null,
      CreatedById: null,
      ModifiedById: null
    }

    this.editNewSiteModel = {
      Id: null,
      SiteName: null,
      DomainName: null,
      ModifiedById: null
    }
  }

  clickOnSave() {
    if (this.createNewSiteForm.status == 'VALID') {
      this.spinnerService.show();
      //this.createNewSiteModel.SiteName = this.createNewSiteForm.value.siteName;
      this.createNewSiteModel.DomainName = this.createNewSiteForm.value.domainName;
      this.createNewSiteModel.CreatedById = localStorage.getItem("LoginUserId");
      this.createNewSiteModel.ProviderUsersId = localStorage.getItem("providerUserId");

      this.providerService.CreateNewSite(this.appSettingService.getBaseUrl() + 'CreateNewSite', this.createNewSiteModel).subscribe(response => {
        if (response.StatusCode == 200) {
          this.toaster.success('New Site Created successfully');
          this.dialogRef.close('success');
        }
        else if (response.StatusCode == 201) {
          this.toaster.warning('Domain Name already exist.');
          this.spinnerService.hide();
        }
        else {
          this.toaster.error('Something went wrong');
          this.spinnerService.hide();
        }
      });
    }
  }

  clickOnUpdate() {
    if (this.createNewSiteForm.status == 'VALID') {
      this.spinnerService.show();
      //this.editNewSiteModel.SiteName = this.createNewSiteForm.value.siteName;
      this.editNewSiteModel.DomainName = this.createNewSiteForm.value.domainName;
      this.editNewSiteModel.ModifiedById = localStorage.getItem("LoginUserId");
      this.editNewSiteModel.Id = this.siteId;
      this.providerService.editNewSite(this.appSettingService.getBaseUrl() + 'UpdateNewSite', this.editNewSiteModel).subscribe(response => {
        if (response.StatusCode == 200) {
          this.toaster.success('Site details updated successfully');
          this.dialogRef.close('success');
        }
        else if (response.StatusCode == 201) {
          this.toaster.warning('Domain Name already exist.');
          this.spinnerService.hide();
        }
        else {
          this.toaster.error('Something went wrong');
          this.spinnerService.hide();
        }
      });
    }
  }

  closePopup() {
    this.dialogRef.close();
  }
  
}
