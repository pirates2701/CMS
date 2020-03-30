import { Component, OnInit, ViewChild } from '@angular/core';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { ToastrService } from 'ngx-toastr';
import { ConsumerService } from '../../../../Services/ConsumerService';
import { AppSettingsService } from '../../../../Services/App-settings.Service';
import { ProviderImageVideoModel, deletePdf } from '../../../../Models/Provider/ProviderModel';
import { ProviderService } from '../../../../Services/Provider.Service';
import { ProviderModelForGettingInfo } from '../../../../Models/ConsumerModel';
import { Router, ActivatedRoute } from '@angular/router';
import { smallDialogComponent } from '../../../../components/Dialog/small-dialog/small-dialog.component';
import { EditPdfnameComponent } from '../../../../components/edit-pdfname/edit-pdfname.component';
import { MatDialog } from '@angular/material';
@Component({
  selector: 'app-dbuploadpdf',
  templateUrl: './dbuploadpdf.component.html',
  styleUrls: ['./dbuploadpdf.component.scss']
})
export class DbuploadpdfComponent implements OnInit {
  @ViewChild('DeletePopUp') diagLoginDelete: smallDialogComponent;
  @ViewChild('EditPdfNamePopUp') diagEditPdfName: smallDialogComponent;
  providerUserId = localStorage.getItem("providerUserId"); Id: any;
  ProviderInfo: any = {};
  currentProviderPdf: string;
  ValidImage: boolean = true;
  ValidVideo: boolean = true;
  Valid: boolean = false;
  providerVideoImageModel: ProviderImageVideoModel;
  Pdfname: any = [];
  ProviderModelForGettingInfo: ProviderModelForGettingInfo;
  file: any = [];
  Pdflist: any = [];
  PdfDataPath: any = [];
  index: number = 0;
  files: any = [];
  Pdfs = [];
  DeletePdfId: any;
  deletePdfModel: deletePdf;
  PdfEditName:any;
  EditPdfId:any;

  constructor(private ConsumerService: ConsumerService,private dialog:MatDialog, private setting: AppSettingsService, private spinnerService: Ng4LoadingSpinnerService, private toasterService: ToastrService, private providerService: ProviderService, private router: Router, private route: ActivatedRoute) {
    this.spinnerService.show();
    this.ProviderModelForGettingInfo = {
      Id: null,
      URL: null
    }
    this.ProviderModelForGettingInfo.Id = localStorage.getItem("providerUserId");
    this.GetProviderDetails();
  }

  ngOnInit() {
  }

  fileChangeEventPdf(event: any): void {
    debugger
    this.index = 0;
    //event.target.files.length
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
        this.toasterService.error('Please Select a Pdf File !');
      }
    }
    else {
      this.toasterService.error('Maximum 20 Pdfs can be uploaded!!!');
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
      this.SaveProviderImageVideo();
    }
  }

  _handleReaderPdfLoaded(readerEvt) {
    var binaryString = readerEvt.target.result;
    let pdf = btoa(binaryString);
    this.Pdflist.push({ PdfName: this.Pdfname, PdfPath: pdf, isNew: true });
    this.index++;
    this.renderFiles(this.index);
  }

  GetProviderDetails() {
    debugger;
    this.ConsumerService.GetProviderInfo(this.setting.getBaseUrl() + 'ConsumerHome/GetPrvidersInfo', this.ProviderModelForGettingInfo).subscribe(response => {
      this.currentProviderPdf = null;
      if(response.data.ProviderFulInformation[0]!=null)
      {
        this.ProviderInfo = response.data.ProviderFulInformation[0];
      }
      this.Pdflist = [];
      response.data.Pdflist.forEach(element => {
        this.Pdflist.push({ PdfName: element.Pdfname, PdfPath: element.Pdf, isNew: false, PdfId: element.PdfId });
      });
      this.spinnerService.hide();
    });
  }

  SaveProviderImageVideo() {
    debugger
    this.providerVideoImageModel = {};
    this.providerVideoImageModel.Pdf = this.currentProviderPdf != undefined ? "pdf" + ";" + this.currentProviderPdf : null;
    this.providerVideoImageModel.ProviderUserId = this.providerUserId;
    this.providerVideoImageModel.PdfName = this.Pdfname;
    this.providerVideoImageModel.PdfList = this.Pdflist;
    this.spinnerService.show();
    this.providerService.SaveImage(this.setting.getBaseUrl() + 'SaveProviderPdfs', this.providerVideoImageModel).subscribe(response => {
      if (response.StatusCode == 200) {
        this.GetProviderDetails();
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
  EditPdfName(id,pdfeditname)
  {
    debugger;
    this.EditPdfId=id;
    var x=pdfeditname.replace(/\.[^/.]+$/, "")
    this.PdfEditName=x;
    this.diagEditPdfName.openDialog();
  }
  editPdfName(pdfrowdetails) {
    const dialogRef = this.dialog.open(EditPdfnameComponent, {
      disableClose: false,
      width: '400px',
      height: '200px',
      data: {pdfdetails : pdfrowdetails},
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result == 'success') {
        this.GetProviderDetails();
      }
    });
  }

  Yes() {
    this.spinnerService.show();
    this.deletePdfModel = {};
    this.deletePdfModel.Id = this.DeletePdfId;
    this.providerService.DeletePdf(this.setting.getBaseUrl() + 'DeletePdf', this.deletePdfModel).subscribe(response => {
      this.diagLoginDelete.onNoClick();
      this.toasterService.success('Deleted successfully!!!');
      this.GetProviderDetails();
    });
  }

  No() {
    this.diagLoginDelete.onNoClick();
  }

}
