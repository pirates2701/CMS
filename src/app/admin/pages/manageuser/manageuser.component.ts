import { Component, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder } from '@angular/forms';
import { AdminService } from '../../../Services/AdminService';
import { Router } from '@angular/router';
import { AppSettingsService } from '../../../Services/App-settings.Service';
import { ToastrService } from 'ngx-toastr';
import { AuthenticationService } from '../../../Services/Authentication.Service';
import { HttpClient } from '@angular/common/http';
import { HttpErrorResponse } from '@angular/common/http/src/response';
import { smallDialogComponent } from '../../../components/Dialog/small-dialog/small-dialog.component';
import * as XLSX from 'ts-xlsx';
import { CdkTableModule } from '@angular/cdk/table';
import { MatTableDataSource, MatPaginator, MatSort, MatSortHeader } from '@angular/material';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';


export interface EnableDisableMusLinkModel {
  ProviderUserId?: string;
  isMusLink?: boolean;
}
export interface EnableDisableAnnouncementsEmailModel{
  ProviderUserId?: string;
  IsAnnouncementEmail?: boolean;
}

@Component({
  selector: 'app-manageuser',
  templateUrl: './manageuser.component.html',
  styleUrls: ['./manageuser.component.scss']
})
export class ManageuserComponent implements OnInit {
  @ViewChild('OpenCSV') diagLogin: smallDialogComponent;
  @ViewChild('DeletePopUp') diagLoginDelete: smallDialogComponent;
  form: FormGroup;
  ProviderListData: any[];
  ProviderListResult = [];
  providerId: any;
  userid: any;
  EditUserModel: any = {};
  ProviderInformation: any = {};
  RegisterAdminForm: FormGroup;
  id: number;
  avatar: string | any;
  ELEMENT_DATA: Element[];
  dataSource: any;
  showUpDateButton = true;
  pagelength: boolean = true;
  ShowDashboard: boolean = false;
  ///
  displayedColumns = ['AdminImage', 'Name', 'Email','AnnouncementsEmail', 'Mus', 'Action'];
  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;

  enableDisableMusLinkModel: EnableDisableMusLinkModel = {};
  enableDisableAnnouncementsEmailModel: EnableDisableAnnouncementsEmailModel = {};
  constructor(private router: Router, private httpService: HttpClient, private AdminService: AdminService, private setting: AppSettingsService, private fb: FormBuilder, private toastr: ToastrService, private AuthenticationService: AuthenticationService, private spinnerService: Ng4LoadingSpinnerService) {
    this.spinnerService.show();
    this.GridLoad();
  }

  applyFilter(filterValue: string) {
    filterValue = filterValue.trim(); // Remove whitespace
    filterValue = filterValue.toLowerCase(); // MatTableDataSource defaults to lowercase matches
    this.dataSource.filter = filterValue;
  }

  ngOnInit() {
  }
  ngAfterViewInit() {

    // this.dataSource.paginator = this.paginator;
    // this.dataSource.sort = this.sort;
    if (this.sort == undefined) {
      this.dataSource.sort = this.sort;
    }
  }
  OpenAddUser() {
    localStorage.removeItem("EditProviderUserId");
    this.router.navigate(['/admin/addnewuser']);
    this.showUpDateButton = false;
  }
  openFileUpload() {
    // this.showLoginErrorMessage = false;
    this.diagLogin.openDialog();
  }
  arrayBuffer: any;
  file: File;
  importlist: any;
  incomingfile(event) {
    this.file = event.target.files[0];
  }
  GridLoad() {
    this.EditUserModel.id = this.providerId
    this.EditUserModel.userid = localStorage.getItem("LoginUserId")
    this.AdminService.GetAdminProviderList(this.setting.getBaseUrl() + 'ManageUser/GetAdminProviderList', this.EditUserModel).subscribe(response => {

      if (!response.data.Providers) {
        this.pagelength = false;
      }
      if (response.Message == "Show dashboard") {

        this.ShowDashboard = true;
      }
      this.ProviderListData = response.data.Providers;
      response.data.Providers.forEach(element => {

        this.ProviderListResult.push(
          {

            Id: element.ProviderUserId,
            Name: element.FirstName + ' ' + element.LastName,
            Email: element.Email,
            AspNetUserId: element.AspNetUserId,
            AdminImage: element.PhotoPath == null ? this.setting.getImageUrl() + "/dummyimage.png" : this.setting.getImageUrl() + "/" + element.PhotoPath,
            IsMusLink: element.IsMusLink,
            IsAnnouncementEmail:element.IsAnnouncementEmail,
          }
        )
      });
      this.ELEMENT_DATA = this.ProviderListResult;
      this.dataSource = new MatTableDataSource<Element>(this.ELEMENT_DATA);
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
      this.spinnerService.hide();
    });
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
  }
  EditProvider(id) {
    localStorage.setItem("EditProviderUserId", id);
    this.router.navigate(['/admin/addnewuser']);
  }

  ChangeProviderPassword(Aspnetuserid, Pname, Pid) {
    localStorage.setItem("Aspnetuserid", Aspnetuserid);
    localStorage.setItem("Providername", Pname);
    localStorage.setItem("Providerid", Pid);
    this.router.navigate(['/admin/ChangeProviderPassword']);
  }
  AddAppointmentCodeInjection(id, name) {
    localStorage.setItem("PUserId", id);
    localStorage.setItem("PName", name);
    this.router.navigate(['/admin/AppointmentCodeInjection'])
  }
  DeleteProvider(id) {
    this.providerId = id;
    this.diagLoginDelete.openDialog();
  }
  Yes() {
    this.EditUserModel.id = this.providerId
    this.EditUserModel.userid = localStorage.getItem("LoginUserId")
    this.AdminService.DeleteProviderUser(this.setting.getBaseUrl() + 'ManageUser/DeletedProviderById', this.EditUserModel).subscribe(response => {
      if (response == true) {
        this.diagLoginDelete.onNoClick();
        this.ProviderListResult = [];
        this.GridLoad();
        this.toastr.success("Provider Deleted Successfully")
      }
      else
        this.toastr.error("Something went wrong")
    })
  }
  No() {
    this.diagLoginDelete.onNoClick();
  }
  InActiveProvider(Id) {
    this.AdminService.ActiveProvider(this.setting.getBaseUrl() + 'ManageUser/InActiveProvider?ProviderId=' + Id).subscribe(
      data => {
        if (data.StatusCode == 200) //Success
        {
          this.spinnerService.hide();
          this.ProviderListResult = [];
          this.GridLoad();
          this.toastr.success("Providers Deactivated successfully!!!");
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


  OpenProviderDashBoard(redirectedproviderUserId) {

    localStorage.setItem('redirectedproviderUserId', redirectedproviderUserId);
    this.router.navigate(['/dbmodule/dbmain']);
  }

  enableDisableMusLink(event, providerId) {
    debugger
    var successmessage = event.checked === true ? 'Activated' : 'De-activated';
    this.spinnerService.show();
    this.enableDisableMusLinkModel.ProviderUserId = providerId;
    this.enableDisableMusLinkModel.isMusLink = event.checked;
    this.AdminService.enableDisableMusLink(this.setting.getBaseUrl() + 'ManageUser/EnableDisableMusLink', this.enableDisableMusLinkModel).subscribe(response => {
      if (response.StatusCode === 200) {
        this.toastr.success("MUS link " + successmessage + " Successfully")
        this.spinnerService.hide();
      }
      else
        this.toastr.error("Something went wrong")
      this.spinnerService.hide();
    }, error => {
      this.toastr.error('Something went wrong');
      this.spinnerService.hide();
    });
  }
  enableDisableAnnouncementEmail(event, providerId) {
    debugger
    var successmessage = event.checked === true ? 'Activated' : 'De-activated';
    this.spinnerService.show();
    this.enableDisableAnnouncementsEmailModel.ProviderUserId = providerId;
    this.enableDisableAnnouncementsEmailModel.IsAnnouncementEmail = event.checked;
    this.AdminService.enableDisableMusLink(this.setting.getBaseUrl() + 'ManageUser/EnableDisableAnnouncementEmail', this.enableDisableAnnouncementsEmailModel).subscribe(response => {
      if (response.StatusCode === 200) {
        this.toastr.success("Announcement Email " + successmessage + " Successfully")
        this.spinnerService.hide();
      }
      else
        this.toastr.error("Something went wrong")
      this.spinnerService.hide();
    }, error => {
      this.toastr.error('Something went wrong');
      this.spinnerService.hide();
    });
  }
}
export interface Element {
  AdminImage: string;
  Id: string;
  Name: string;
  Email: number;
}
