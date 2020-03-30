import { Component, OnInit,ViewChild } from '@angular/core';
import { AdminService } from '../../../Services/AdminService';
import { AppSettingsService } from '../../../Services/App-settings.Service';
import { MatPaginator, MatSort, MatTableDataSource,MatSortHeader } from '@angular/material';
import { smallDialogComponent } from '../../../components/Dialog/small-dialog/small-dialog.component';
import { ToastrService } from 'ngx-toastr';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner'; 
@Component({
  selector: 'app-inactiveusers',
  templateUrl: './inactiveusers.component.html',
  styleUrls: ['./inactiveusers.component.scss']
})
export class InactiveusersComponent implements OnInit {
  ProviderListResult = [];
  ELEMENT_DATA: Element[];
  dataSource: any;
  providerId: any;
  displayedColumns = ['AdminImage', 'Name', 'Email', 'Action'];
  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;
  @ViewChild('DeletePopUp') diagLoginDelete: smallDialogComponent;
  EditUserModel: any = {};
  ShowDashboard:boolean=false;
  constructor(private AdminService: AdminService, private setting: AppSettingsService,private toastr: ToastrService,private spinnerService: Ng4LoadingSpinnerService) { 
    this.spinnerService.show();
    this.GridLoad();
  }
  ngAfterViewInit() {
    if(this.sort==undefined)
    {
   this.dataSource.sort = this.sort;
    }
  }
  ngOnInit() {
  }
  applyFilter(filterValue: string) {
    filterValue = filterValue.trim(); // Remove whitespace
    filterValue = filterValue.toLowerCase(); // MatTableDataSource defaults to lowercase matches
    this.dataSource.filter = filterValue;
  }
  GridLoad() {
       this.EditUserModel.id = this.providerId
    this.EditUserModel.userid = localStorage.getItem("LoginUserId")
     this.AdminService.GetAdminProviderList(this.setting.getBaseUrl() + 'ManageUser/GetAdminProviderListForInActiveUsers',this.EditUserModel).subscribe(response => {
     if(response.Message=="Show dashboard"){
        
       this.ShowDashboard=true;
     }
      response.data.Providers.forEach(element => {

        this.ProviderListResult.push(
          {
            Id: element.ProviderUserId,
            Name: element.FirstName + ' ' + element.LastName,
            Email: element.Email,
            AdminImage: element.PhotoPath==null?this.setting.getImageUrl() + "/dummyimage.png":this.setting.getImageUrl() + "/" + element.PhotoPath,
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
  ActiveProvider(Id)
{
  this.AdminService.ActiveProvider(this.setting.getBaseUrl() + 'ManageUser/ActiveProvider?ProviderId='+ Id).subscribe(
    data => {
      if (data.StatusCode== 200 ) //Success
      {
        this.spinnerService.hide();
        this.ProviderListResult=[];
        this.GridLoad();
         this.toastr.success( "Providers Activated successfully!!!");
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

}
