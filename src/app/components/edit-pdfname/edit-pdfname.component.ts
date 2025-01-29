import { Component, OnInit, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material';
import { UpdateMembershipAgreementsPdfName, UpdatePdfModel } from '../../Models/Provider/ProviderModel';
import { ProviderService } from '../../Services/Provider.Service';
import { AppSettingsService } from '../../Services/App-settings.Service';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-edit-pdfname',
  templateUrl: './edit-pdfname.component.html',
  styleUrls: ['./edit-pdfname.component.scss']
})
export class EditPdfnameComponent implements OnInit {
  editPdfNameForm: FormGroup;
  updatePdfModel: UpdatePdfModel = {};
  updateMembershipAgreementsPdfName: UpdateMembershipAgreementsPdfName = {};
  pdfRowId: string;
  Pdfname: string;
  isMemberShipAgreements = false;
  placeholderName = 'Edit PDF Name';
  constructor(private providerService: ProviderService, private fb: FormBuilder, public dialogRef: MatDialogRef<EditPdfnameComponent>, @Inject(MAT_DIALOG_DATA) public data: any, private setting: AppSettingsService, private spinnerService: Ng4LoadingSpinnerService, private toasterService: ToastrService) {
    this.pdfRowId = data.pdfdetails.PdfId;
    this.Pdfname = data.pdfdetails.PdfName.replace(/\.[^/.]+$/, "");
    this.editPdfNameForm = this.fb.group({
      editpdfname: [this.Pdfname, Validators.required],
    });
    this.isMemberShipAgreements = data.isMemberShipAgreements;
  }

  ngOnInit() {
  }

  clickOnUpdate() {
    debugger
    if (!this.isMemberShipAgreements) {
      this.updatePdfModel = {};
      this.updatePdfModel.PdfId = this.pdfRowId;
      this.updatePdfModel.Name = this.editPdfNameForm.value.editpdfname + '.pdf';
      this.updatePdfModel.ProviderUserId = localStorage.getItem("LoginUserId");
      this.spinnerService.show();
      this.providerService.UpdatePdfName(this.setting.getBaseUrl() + 'UpdatePdfName', this.updatePdfModel).subscribe(response => {
        if (response.StatusCode == 200) {
          this.toasterService.success('Pdf Name updated successfully');
          this.dialogRef.close('success');
        }
        else {
          this.spinnerService.hide();
          this.toasterService.error('Something went wrong');
        }
      });
    } else {
      this.UpdateMembershipAgreementsPdfName();
    }
  }

  UpdateMembershipAgreementsPdfName() {
    this.updateMembershipAgreementsPdfName = {};
    this.updateMembershipAgreementsPdfName.ID = this.pdfRowId;
    this.updateMembershipAgreementsPdfName.Name = this.editPdfNameForm.value.editpdfname + '.pdf';
    this.updateMembershipAgreementsPdfName.ModifiedById = localStorage.getItem("LoginUserId");
    this.spinnerService.show();
    this.providerService.UpdateMembershipAgreementsPdfName(this.setting.getBaseUrl() + 'StaticPages/UpdateMembershipAgreementsPdfName', this.updateMembershipAgreementsPdfName).subscribe(response => {
      if (response.StatusCode == 200) {
        this.toasterService.success('Pdf Name updated successfully');
        this.dialogRef.close('success');
      }
      else {
        this.spinnerService.hide();
        this.toasterService.error('Something went wrong');
      }
    });
  }

  closePopup() {
    this.dialogRef.close();
  }
}
