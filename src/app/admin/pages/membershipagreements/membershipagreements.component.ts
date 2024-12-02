import { Component, OnInit, ViewChild } from '@angular/core';
import { smallDialogComponent } from '../../../components/Dialog/small-dialog/small-dialog.component';
import { deletePdf } from '../../../Models/Provider/ProviderModel';
import { MatDialog } from '@angular/material';
import { AppSettingsService } from '../../../Services/App-settings.Service';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { ToastrService } from 'ngx-toastr';
import { ProviderService } from '../../../Services/Provider.Service';
import { ActivatedRoute, Router } from '@angular/router';
import { EditPdfnameComponent } from '../../../components/edit-pdfname/edit-pdfname.component';
import { MembershipAgreementsModel } from '../../../Models/AdminModel';

@Component({
  selector: 'app-membershipagreements',
  templateUrl: './membershipagreements.component.html',
  styleUrls: ['./membershipagreements.component.scss']
})
export class MembershipagreementsComponent implements OnInit {
  @ViewChild('DeletePopUp') diagLoginDelete: smallDialogComponent;
  @ViewChild('EditPdfNamePopUp') diagEditPdfName: smallDialogComponent;
  ProviderInfo: any = {};
  membershipAgreementsModel: MembershipAgreementsModel = {};
  Pdfname: any = [];
  PdfPath: string;
  file: any = [];
  Pdflist: any = [];
  index: number = 0;
  files: any = [];
  DeletePdfId: any;
  deletePdfModel: deletePdf;
  PdfEditName: any;
  EditPdfId: any;
  AdminUserId = localStorage.getItem("LoginUserId");

  constructor(private dialog: MatDialog, private setting: AppSettingsService, private spinnerService: Ng4LoadingSpinnerService, private toasterService: ToastrService, private providerService: ProviderService, private router: Router, private route: ActivatedRoute) {
    this.spinnerService.show();
    this.GetMembershipAgreementsPdf();
  }

  ngOnInit() {
  }

  fileChangeEventPdf(event: any): void {
    this.index = 0;
    //event.target.files.length
    let count = this.Pdflist.length + event.target.files.length;

    if (count <= 1) {
      if (event.target.value.indexOf("pdf") > 0) {
        this.files = event.target.files;
        this.renderFiles(this.index);
      }
      else {
        this.toasterService.error('Please Select a Pdf File !');
      }
    }
    else {
      this.toasterService.error('Maximum 1 Pdfs can be uploaded!!!');
    }
  }

  renderFiles(index) {
    if (this.files[index] != null) {
      this.file = this.files[index];
      this.Pdfname = this.files[index].name;
      var reader = new FileReader();
      reader.onload = this._handleReaderPdfLoaded.bind(this);
      reader.readAsBinaryString(this.file);
    }
    else {
      this.SaveMembershipAgreementsPdf();
    }
  }

  _handleReaderPdfLoaded(readerEvt) {
    var binaryString = readerEvt.target.result;
    let pdf = btoa(binaryString);
    this.PdfPath = pdf;
    //this.Pdflist.push({ PdfName: this.Pdfname, PdfPath: pdf, isNew: true });
    this.index++;
    this.renderFiles(this.index);
  }

  GetMembershipAgreementsPdf() {
    this.providerService.GetMembershipAgreementsPdf(this.setting.getBaseUrl() + 'StaticPages/GetMembershipAgreementsPdf').subscribe(response => {
      this.Pdflist = [];
      response.data.MembershipAgreementsPdflist.forEach(element => {
        this.Pdflist.push({ PdfName: element.PdfName, PdfPath: element.PdfPath, PdfId: element.PdfID });
      });
      this.spinnerService.hide();
    });
  }

  SaveMembershipAgreementsPdf() {
    this.membershipAgreementsModel = {};
    this.membershipAgreementsModel.CreatedById = this.AdminUserId;
    this.membershipAgreementsModel.PdfName = this.Pdfname;
    this.membershipAgreementsModel.PdfPath = this.PdfPath;
    this.spinnerService.show();
    this.providerService.SaveMembershipAgreementsPdf(this.setting.getBaseUrl() + 'StaticPages/SaveMembershipAgreementsPdf', this.membershipAgreementsModel).subscribe(response => {
      if (response.StatusCode == 200) {
        this.GetMembershipAgreementsPdf();
        this.toasterService.success('Pdf Uploaded Successfully');
      }
      else {
        this.spinnerService.hide();
        this.toasterService.error('Something went wrong');
      }
    });
  }

  DeletePdf(id) {
    this.DeletePdfId = id;
    this.diagLoginDelete.openDialog();
  }

  EditPdfName(id, pdfeditname) {
    this.EditPdfId = id;
    var x = pdfeditname.replace(/\.[^/.]+$/, "")
    this.PdfEditName = x;
    this.diagEditPdfName.openDialog();
  }

  editPdfName(pdfrowdetails) {
    const dialogRef = this.dialog.open(EditPdfnameComponent, {
      disableClose: false,
      width: '400px',
      height: '200px',
      data: { pdfdetails: pdfrowdetails, isMemberShipAgreements: true },
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result == 'success') {
        this.GetMembershipAgreementsPdf();
      }
    });
  }

  Yes() {
    this.spinnerService.show();
    this.deletePdfModel = {};
    this.deletePdfModel.Id = this.DeletePdfId;
    this.providerService.DeletePdf(this.setting.getBaseUrl() + 'StaticPages/DeleteMembershipAgreementsPdf', this.deletePdfModel).subscribe(response => {
      this.diagLoginDelete.onNoClick();
      this.toasterService.success('Deleted successfully!!!');
      this.GetMembershipAgreementsPdf();
    });
  }

  No() {
    this.diagLoginDelete.onNoClick();
  }

}
