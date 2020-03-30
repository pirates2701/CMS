import { Component, OnInit, ViewChild } from '@angular/core';
import { AdminService } from '../../../Services/AdminService';
import { AppSettingsService } from '../../../Services/App-settings.Service';
import { AuthenticationService } from '../../../Services/Authentication.Service';
import { AdminListModel } from '../../../Models/AdminModel';
import { Validators, FormGroup, FormBuilder } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { MatTableDataSource, MatPaginator,MatSort,MatSortHeader } from '@angular/material';
import { smallDialogComponent } from '../../../components/Dialog/small-dialog/small-dialog.component';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
@Component({
  selector: 'app-addadminstrator',
  templateUrl: './addadminstrator.component.html',
  styleUrls: ['./addadminstrator.component.scss']
})
export class AddadminstratorComponent implements OnInit {
  AdminListData: AdminListModel[];
  AdminListResult = [];
  AdminInformation: any = {};
  RegisterAdminForm: FormGroup;
  ELEMENT_DATA: any[];
  dataSource: any;
  displayedColumns = ['AdminImage', 'Name', 'Email', 'City', 'Phone','Action'];
AdminId:any;
  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;
  @ViewChild('DeletePopUp') diagLoginDelete: smallDialogComponent;
  constructor(private router: Router, private AdminService: AdminService, private setting: AppSettingsService, private fb: FormBuilder, private toastr: ToastrService, private AuthenticationService: AuthenticationService,private spinnerService: Ng4LoadingSpinnerService) {
    this.spinnerService.show();
   this.AdminGrid();
    localStorage.setItem('EditAdminId','');
    this.spinnerService.hide();
  }

  applyFilter(filterValue: string) {
    filterValue = filterValue.trim(); // Remove whitespace
    filterValue = filterValue.toLowerCase(); // MatTableDataSource defaults to lowercase matches
    this.dataSource.filter = filterValue;
  }

  ngOnInit() {
  }
  ngAfterViewInit() {
    if(this.sort==undefined)
    {
    this.dataSource.sort = this.sort;
    }
  }
  AdminGrid()
  {
    this.AdminService.AdminList(this.setting.getBaseUrl() + 'AdminUser/GetAdminList').subscribe(response => {
      response.data.AdminUsers.forEach(element => {
        this.AdminListData = response.data.AdminUsers;
        this.AdminListResult.push(
          {
            Id: element.Id,
            Name: element.FirstName + ' ' + element.LastName,
            Email: element.Email,
            City: element.City,
            Phone: element.PhoneNumber,
            AdminImage: element.PhotoPath==null?this.setting.getImageUrl() + "/dummyimage.png":this.setting.getImageUrl() + "/" + element.PhotoPath,
          }
        )
      });
       
      this.ELEMENT_DATA = this.AdminListResult;
      this.dataSource = new MatTableDataSource<Admin>(this.ELEMENT_DATA);
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
    });
    localStorage.setItem('EditAdminId', '');
  }
  EditAdminUser(id) {
    localStorage.setItem('EditAdminId', id);
    this.router.navigate(['/superadmin/adminregister']);


  }
  DeleteAdminUser(id) {
    this.AdminId = id;
    this.diagLoginDelete.openDialog();
  }
  
  No() {
    this.diagLoginDelete.onNoClick();
  }
  Yes()
  {
    this.AdminService.DeleteAdminUser(this.setting.getBaseUrl() + 'AdminUser/DeleteAdminUser', this.AdminId).subscribe(
      data => {
        if (data.StatusCode == 200) //Success
        {
          this.diagLoginDelete.onNoClick();
          this.AdminListResult = [];
          this.AdminGrid();
          this.toastr.success("Admin User Deleted Successfully!!!");
        
        }

        else {
          this.toastr.error("Error!!!");
        }
      },
      error => {
      }
    );
  }
}
export interface Admin {
  Id: string;
  Name: number;
  Email: number;
  City: string;
  Phone: string;
  AdminImage: string;
}
