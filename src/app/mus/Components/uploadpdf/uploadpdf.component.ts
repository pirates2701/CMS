import { Component, OnInit, ViewChild } from '@angular/core';
import { smallDialogComponent } from '../../../components/Dialog/small-dialog/small-dialog.component';
import { ProviderImageVideoModel } from '../../../Models/Provider/ProviderModel';
import { ProviderModelForGettingInfo } from '../../../Models/ConsumerModel';
import { AppSettingsService } from '../../../Services/App-settings.Service';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { ToastrService } from 'ngx-toastr';
import { MusServiceService } from '../../services/mus-service.service';
import { MusUploadPdfModel, DeletePdfRecordModel } from '../../ViewModel/uploadPdf';
import { EditpdfnameComponent } from '../editpdfname/editpdfname.component';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-uploadpdf',
  templateUrl: './uploadpdf.component.html',
  styleUrls: ['./uploadpdf.component.scss']
})
export class UploadpdfComponent implements OnInit {

  @ViewChild('DeletePopUp') diagLoginDelete: smallDialogComponent;
  providerUserId = localStorage.getItem("providerUserId"); Id: any;
  ProviderInfo: any = {};
  currentProviderPdf: string;
  ValidImage: boolean = true;
  ValidVideo: boolean = true;
  Valid: boolean = false;
  providerVideoImageModel: ProviderImageVideoModel;
  musUploadPdfModel: MusUploadPdfModel
  Pdfname: any = [];
  ProviderModelForGettingInfo: ProviderModelForGettingInfo;
  file: any = [];
  Pdflist: any = [];
  PdfDataPath: any = [];
  index: number = 0;
  files: any = [];
  Pdfs = [];
  deletePdfRecordModel: DeletePdfRecordModel = {};
  pdfRowId: string;

  constructor(private musService: MusServiceService,
    public dialog: MatDialog,
    private setting: AppSettingsService,
    private spinnerService: Ng4LoadingSpinnerService,
    private toastr: ToastrService) {

    this.ProviderModelForGettingInfo = {
      Id: null,
      URL: null
    }
    this.ProviderModelForGettingInfo.Id = localStorage.getItem("providerUserId");
  }

  ngOnInit() {
    this.spinnerService.show();
    this.GetPdfList();
    this.musService.componentMethodCallSource.next({ color: 'none' });
  }

  fileChangeEventPdf(event: any): void {
    this.index = 0;
    let count = this.Pdflist.length + event.target.files.length;
    if (count <= 20) {
      if (event.target.value.indexOf("pdf") > 0) {
        this.files = event.target.files;
        this.renderFiles(this.index);
        if (this.ValidVideo == true)
          this.Valid = true;
        this.ValidImage = true;
      }
      else {
        this.Valid = false;
        this.ValidImage = false;
        this.toastr.error('Please Select a Pdf File !');
      }
    }
    else {
      this.toastr.error('Maximum 20 Pdfs can be uploaded!!!');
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
      this.SaveMusPdfs()
    }
  }

  _handleReaderPdfLoaded(readerEvt) {
    var binaryString = readerEvt.target.result;
    let pdf = btoa(binaryString);
    this.Pdflist.push({ PdfName: this.Pdfname, PdfPath: pdf, isNew: true });
    this.index++;
    this.renderFiles(this.index);
  }

  GetPdfList() {
  
    this.musService.GetPdfList(this.setting.getBaseUrl() + 'MUS/GetPdfList?musSiteId=' + localStorage.getItem('musSiteId')).subscribe(response => {
 
      this.Pdflist = [];
      response.responseData.forEach(element => {
        this.Pdflist.push({ PdfId: element.PdfId, PdfName: element.PdfName, PdfPath: element.PdfPath, isNew: false });
      });
      this.spinnerService.hide();
    }, error => {
      this.toastr.error('Something went wrong');
      this.spinnerService.hide();
    });
  }

  SaveMusPdfs() {
 
    this.musUploadPdfModel = {};
    this.musUploadPdfModel.ProviderUserId = this.providerUserId;
    this.musUploadPdfModel.PdfList = this.Pdflist;
    this.musUploadPdfModel.MusSiteId = localStorage.getItem('musSiteId');
    this.spinnerService.show();
    this.musService.SaveMusPdfs(this.setting.getBaseUrl() + 'MUS/SaveMusPdfs', this.musUploadPdfModel).subscribe(response => {
      if (response.StatusCode == 200) {
        this.GetPdfList();
        this.toastr.success('Pdfs uploaded successfully');
      }
      else {
        this.spinnerService.hide();
        this.toastr.error('Something went wrong');
      }
    }, error => {
      this.spinnerService.hide();
      this.toastr.error('Something went wrong');
    });
  }
  DeletePdf(pdfid) {
    this.pdfRowId = pdfid;
    this.diagLoginDelete.openDialog();
  }

  Yes() {
    this.deletePdfRecord();
    this.diagLoginDelete.onNoClick();
  }
  No() {
    this.diagLoginDelete.onNoClick();
  }

  deletePdfRecord() {
    this.deletePdfRecordModel = {};
    this.deletePdfRecordModel.Id = this.pdfRowId;
    this.spinnerService.show();
    this.musService.DeleteMusPdf(this.setting.getBaseUrl() + 'MUS/DeleteMusPdf', this.deletePdfRecordModel).subscribe(response => {
      if (response.StatusCode == 200) {
        this.GetPdfList();
        this.toastr.success('Deleted successfully');
      }
      else {
        this.spinnerService.hide();
        this.toastr.error('Something went wrong');
      }
    }, error => {
      this.spinnerService.hide();
      this.toastr.error('Something went wrong');
    });
  }

  editPdfName(pdfrowdetails) {
    const dialogRef = this.dialog.open(EditpdfnameComponent, {
      disableClose: false,
      width: '400px',
      height: '200px',
      data: { pdfdetails: pdfrowdetails },
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result == 'success') {
        this.GetPdfList();
      }
    });
  }

}
