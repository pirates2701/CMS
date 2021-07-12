import { Component, OnInit, ViewChild } from '@angular/core';
import { smallDialogComponent } from '../../../components/Dialog/small-dialog/small-dialog.component';
import * as XLSX from 'ts-xlsx';
import { forEach } from '@angular/router/src/utils/collection';
import { AdminService } from '../../../Services/AdminService';
import { AppSettingsService } from '../../../Services/App-settings.Service';
import { ToastrService } from 'ngx-toastr';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { MatPaginator, MatSort, MatTableDataSource, MatSortHeader } from '@angular/material';
@Component({
  selector: 'app-bulk-upload-users',
  templateUrl: './bulk-upload-users.component.html',
  styleUrls: ['./bulk-upload-users.component.scss']
})
export class BulkUploadUsersComponent implements OnInit {
  @ViewChild('OpenCSV') diagLogin: smallDialogComponent;
  arrayBuffer: any;
  file: File;
  importlist: any;
  Bulkcontentlist = {};
  //Bulkcontentlist=[];
  providerlistcontent = [];
  __PushAllLocation = [];
  providerlist = [];
  uploadedfile: any;
  AdminUserId = localStorage.getItem("LoginUserId");
  ProviderListData: any[];
  ProviderListResult = [];
  ELEMENT_DATA: Element[];
  ProviderdataSource: any;
  UploadeddataSource: any;
  DeleteUploadedId: any;
  providerId: any;
  EditUserModel: any = {};
  UploadedList = [];
  UploadCSVFilelength: any = true;
  Providerspagelength: any = true;
  incomingfile(event) {
    this.file = event.target.files[0];
  }
  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;
  @ViewChild('DeletePopUp') diagLoginDelete: smallDialogComponent;
  @ViewChild('DeleteProviderPopUp') diagproviderDelete: smallDialogComponent;
  displayedColumnsProvider = ['GroupId', 'Name', 'Email', 'Action'];
  displayedColumnsUploaded = ['FileName', 'ErrorLogFile'];
  constructor(private AdminService: AdminService, private AppSettingsService: AppSettingsService, private Tostr: ToastrService, private spinnerService: Ng4LoadingSpinnerService) {
    this.spinnerService.show();
    this.GridLoad();
    this.UploadedGridLoad();
  }

  ngOnInit() {
  }
  ngAfterViewInit() {
    if (this.sort == undefined) {
      this.ProviderdataSource.sort = this.sort;
      this.UploadeddataSource.sort = this.sort;
    }
  }
  openFileUpload() {
    // this.showLoginErrorMessage = false;
    this.diagLogin.openDialog();
  }
  applyFilterprovider(filterValue: string) {
    filterValue = filterValue.trim(); // Remove whitespace
    filterValue = filterValue.toLowerCase(); // MatTableDataSource defaults to lowercase matches
    this.ProviderdataSource.filter = filterValue;
  }
  applyFilteruploaded(filterValue: string) {
    filterValue = filterValue.trim(); // Remove whitespace
    filterValue = filterValue.toLowerCase(); // MatTableDataSource defaults to lowercase matches
    this.UploadeddataSource.filter = filterValue;
  }
  Upload() {
    //this.loaderService.Start();
    let fileReader = new FileReader();
    fileReader.onload = (e) => {

      this.arrayBuffer = fileReader.result;
      var data = new Uint8Array(this.arrayBuffer);

      var arr = new Array();

      for (var i = 0; i != data.length; ++i) arr[i] = String.fromCharCode(data[i]);
      var bstr = arr.join("");
      var workbook = XLSX.read(bstr, { type: "binary" });
      var first_sheet_name = workbook.SheetNames[0];
      var worksheet = workbook.Sheets[first_sheet_name];
      this.importlist = XLSX.utils.sheet_to_json(worksheet, { raw: true });

    }

    if (this.file != undefined) {
      fileReader.readAsArrayBuffer(this.file);

      setTimeout(() => {
        //this.addMultipleDomaindata();
      }, 2000);
    }

    else {
      //this.loaderService.Stop();
    }
    this.ImportDataToList();
  }
  ImportDataToList() {
    var list = this.importlist;
    console.log(list)
    this.uploadedfile = [];
    list.forEach(element => {
      this.__PushAllLocation.push({
        City1: element.City == undefined ? "" : element.City,
        PhoneNumber1: element.PhoneNumber == undefined ? "" : element.PhoneNumber,
      })
      this.providerlistcontent.push(
        {
          FirstName: element.FirstName == undefined ? "" : element.FirstName,
          LastName: element.LastName == undefined ? "" : element.LastName,
          LicenseNumber: element.LicenseNumber == undefined ? "" : element.LicenseNumber,
          NPI: element.NPI == undefined ? "" : element.NPI,
          EIN: element.EIN == undefined ? "" : element.EIN,
          TaxID: element.TaxID == undefined ? "" : element.TaxID,
          Email: element.Email == undefined ? "" : element.Email,
          State: element.State == undefined ? "" : element.State,
          Password: element.Password == undefined ? "" : element.Password,
          CreatedById: element.SignupBy = undefined ? "" : element.SignupBy,
          GroupId: element.GroupId = undefined ? "" : element.GroupId,
          IsMailPassword: element.IsMailPassword = undefined ? "" : element.IsMailPassword,
          ProviderLocation: this.__PushAllLocation,
          About: element.About == undefined ? "" : element.About,
        }
      );
      this.__PushAllLocation = [];

    });
    // this.uploadedfile.FileName="test";
    this.Bulkcontentlist = {
      UploadCSVFileModel: {
        FileName: this.file.name,
        CreatedById: this.AdminUserId
      },
      ProviderModelList: this.providerlistcontent
    }

    this.spinnerService.show();
    this.AdminService.UploadBulkProviders(this.AppSettingsService.getBaseUrl() + 'ManageUser/UploadBulkProviders', this.Bulkcontentlist).subscribe(
      data => {
        if (data.StatusCode == 200) //Success
        {
          this.spinnerService.hide();
          this.ProviderListResult = [];
          this.UploadedList = [];
          this.GridLoad();
          this.UploadedGridLoad();
          this.diagLogin.onNoClick();
          this.Tostr.success("Bulk Providers upload successfully!!!");
          this.importlist = [];
        }

        else {
          this.spinnerService.hide();
          this.Tostr.error("Error!!!");
          this.importlist = [];
        }
      },
      error => {
      }
    );

  }
  GridLoad() {
    this.AdminService.ProviderList(this.AppSettingsService.getBaseUrl() + 'ManageUser/GetInActiveProviderList').subscribe(response => {
      if (!response.data.Providers) {
        this.Providerspagelength = false;
      }
      this.ProviderListData = response.data.Providers;
      response.data.Providers.forEach(element => {

        this.ProviderListResult.push(
          {
            Id: element.ProviderUserId,
            Name: element.FirstName + ' ' + element.LastName,
            Email: element.Email,
            GroupId: element.GroupId,
            AdminImage: element.PhotoPath == null ? this.AppSettingsService.getImageUrl() + "/dummyimage.png" : this.AppSettingsService.getImageUrl() + "/" + element.PhotoPath,

          }
        )
      });
      this.ELEMENT_DATA = this.ProviderListResult;
      this.ProviderdataSource = new MatTableDataSource<Element>(this.ELEMENT_DATA);
      this.ProviderdataSource.paginator = this.paginator;
      this.ProviderdataSource.sort = this.sort;
      this.spinnerService.hide();
    });
  }
  ActiveProvider(Id) {
    this.AdminService.ActiveProvider(this.AppSettingsService.getBaseUrl() + 'ManageUser/ActiveProvider?ProviderId=' + Id).subscribe(
      data => {
        if (data.StatusCode == 200) //Success
        {
          this.spinnerService.hide();
          this.ProviderListResult = [];
          this.GridLoad();
          this.Tostr.success("Providers Activated successfully!!!");
          this.importlist = [];
        }

        else {
          this.spinnerService.hide();
          this.Tostr.error("Error!!!");
          this.importlist = [];
        }
      },
      error => {
      }
    );
  }
  UploadedGridLoad() {
    this.AdminService.UploadedList(this.AppSettingsService.getBaseUrl() + 'ManageUser/GetUploadedList').subscribe(response => {
      if (!response.data.UploadCSVFileModel) {
        this.UploadCSVFilelength = false;
      }
      response.data.UploadCSVFileModel.forEach(element => {

        this.UploadedList.push(
          {
            Id: element.Id,
            FileName: element.FileName,
            ErrorLogFile: this.AppSettingsService.getImageUrl() + "/" + element.ErrorLogFile,
          }
        )
      });
      this.ELEMENT_DATA = this.UploadedList;
      this.UploadeddataSource = new MatTableDataSource<Element>(this.ELEMENT_DATA);
      this.UploadeddataSource.paginator = this.paginator;
      this.UploadeddataSource.sort = this.sort;
      //this.spinnerService.hide();
    });
  }
  DownloadErrorFile(data) {
    window.open(data);
  }
  DeleteUploaded(Id) {
    this.DeleteUploadedId = Id;
    this.diagLoginDelete.openDialog();
  }
  Yes() {
    this.spinnerService.show();
    this.AdminService.DeleteUploaded(this.AppSettingsService.getBaseUrl() + 'ManageUser/DeleteUploaded?Id=' + this.DeleteUploadedId).subscribe(
      data => {
        if (data.StatusCode == 200) //Success
        {
          this.diagLoginDelete.onNoClick();
          this.UploadedList = [];
          this.UploadedGridLoad();
          this.spinnerService.hide();
          this.Tostr.success("uploaded file deleted successfully!!!");
          this.importlist = [];
        }

        else {
          this.spinnerService.hide();
          this.Tostr.error("Error!!!");
          this.importlist = [];
        }
      },
      error => {
      }
    );
  }
  No() {
    this.diagLoginDelete.onNoClick();
  }
  DeleteProvider(id) {
    this.providerId = id;
    this.diagproviderDelete.openDialog();
  }
  Yesprovider() {
    this.EditUserModel.id = this.providerId
    this.EditUserModel.userid = localStorage.getItem("LoginUserId")
    this.AdminService.DeleteProviderUser(this.AppSettingsService.getBaseUrl() + 'ManageUser/DeletedProviderById', this.EditUserModel).subscribe(response => {
      if (response == true) {
        this.diagproviderDelete.onNoClick();
        this.ProviderListResult = [];
        this.GridLoad();
        this.Tostr.success("Provider Deleted Successfully")
      }
      else
        this.Tostr.error("Something went wrong")
    })
  }
  NoProvider() {
    this.diagproviderDelete.onNoClick();
  }
  downloadtemplate() {
    var url = this.AppSettingsService.getImageUrl() + "/CSVTemplete.xlsx";
    window.open(url);
  }
}
