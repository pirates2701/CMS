import { Component, OnInit,ViewChild } from '@angular/core';
import { AdminService } from '../../../Services/AdminService';
import { AppSettingsService } from '../../../Services/App-settings.Service';
import { MatTableDataSource, MatPaginator,MatSort,MatSortHeader } from '@angular/material';
import { PaymentModel } from '../../../Models/AdminModel';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
@Component({
  selector: 'app-paymenttransactions',
  templateUrl: './paymenttransactions.component.html',
  styleUrls: ['./paymenttransactions.component.scss']
})
export class PaymenttransactionsComponent implements OnInit {
  PaymentList=[];
  ELEMENT_DATA: any[];
  dataSource: any;
  pagelength:any=true;
  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;
  displayedColumns = ['Name', 'TransactionId', 'FundTransfered', 'TransactionDate','PlanCancelDate'];
  constructor(private AdminService: AdminService, private setting: AppSettingsService,private spinnerService: Ng4LoadingSpinnerService) { 
    this.spinnerService.show();
    this.PaymentGrid();
  }

  ngOnInit() {
  }
  ngAfterViewInit() {
    if(this.sort==undefined)
    {
    this.dataSource.sort = this.sort;
    }
   }
  PaymentGrid()
  {
    this.AdminService.AdminList(this.setting.getBaseUrl() + 'AdminPayment/GetPaymentTransaction').subscribe(response => {
      if(!response.data.GetPayment)
      {
        this.pagelength=false;
      }
      response.data.GetPayment.forEach(element => {
        
        this.PaymentList.push(element)
      });
       
      this.ELEMENT_DATA = this.PaymentList;
      this.dataSource = new MatTableDataSource<PaymentModel>(this.ELEMENT_DATA);
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
      this.spinnerService.hide();
    });
  }
  applyFilter(filterValue: string) {
    filterValue = filterValue.trim(); // Remove whitespace
    filterValue = filterValue.toLowerCase(); // MatTableDataSource defaults to lowercase matches
    this.dataSource.filter = filterValue;
  }
}
