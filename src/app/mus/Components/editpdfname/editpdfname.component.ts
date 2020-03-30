import { Component, OnInit, Inject } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material';
import { MusServiceService } from '../../services/mus-service.service';
import { UpdatePdfModel } from '../../ViewModel/uploadPdf';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { AppSettingsService } from '../../../Services/App-settings.Service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-editpdfname',
  templateUrl: './editpdfname.component.html',
  styleUrls: ['./editpdfname.component.scss']
})
export class EditpdfnameComponent implements OnInit {

  editPdfNameForm: FormGroup;
  pdfRowId: string;
  updatePdfModel: UpdatePdfModel = {};
  Pdfname: string;
  constructor(private musService: MusServiceService, 
    private spinnerService: Ng4LoadingSpinnerService, 
    private toasterService: ToastrService, 
    private setting: AppSettingsService, 
    private fb: FormBuilder, 
    public dialogRef: MatDialogRef<EditpdfnameComponent>, @Inject(MAT_DIALOG_DATA) public data: any) {
    this.pdfRowId = data.pdfdetails.PdfId;
    this.Pdfname = data.pdfdetails.PdfName.replace(/\.[^/.]+$/, "");
    this.editPdfNameForm = this.fb.group({
      editpdfname: [this.Pdfname, Validators.required],
    });
  }

  ngOnInit() {
  }

  closePopup() {
    this.dialogRef.close();
  }

  clickOnUpdate() {
    this.updatePdfModel = {};
    this.updatePdfModel.PdfId = this.pdfRowId;
    this.updatePdfModel.Name = this.editPdfNameForm.value.editpdfname + '.pdf';
    this.updatePdfModel.ProviderUserId = localStorage.getItem("LoginUserId");
    this.spinnerService.show();
    this.musService.UpdateMusPdfName(this.setting.getBaseUrl() + 'MUS/UpdateMusPdfName', this.updatePdfModel).subscribe(response => {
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

}
