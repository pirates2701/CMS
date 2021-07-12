import { Component, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormControl } from '@angular/forms';
import { AppSettingsService } from '../../../Services/App-settings.Service';
import { AdminService } from '../../../Services/AdminService';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { AddStripeCoupon } from '../../../Models/AdminModel';
import { MatTableDataSource, MatPaginator, MatSort, MatSortHeader } from '@angular/material';
@Component({
  selector: 'app-add-stripe-coupons',
  templateUrl: './add-stripe-coupons.component.html',
  styleUrls: ['./add-stripe-coupons.component.scss']
})
export class AddStripeCouponsComponent implements OnInit {
  CouponDuration: boolean;
  AddStripeCouponForm: FormGroup;
  AddStripeCoupon: AddStripeCoupon;
  PaymentList = [];
  ELEMENT_DATA: any[];
  dataSource: any;
  pagelength: any = true;
  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;
  CouponCode: FormControl;
  AmountOff: FormControl;
  CouponDuration1: FormControl;
  duration_in_months: FormControl;
  displayedColumns = ['CouponCode', 'AmountOff', 'CouponDuration', 'duration_in_months'];
  //payLoad = '';
  constructor(private fb: FormBuilder, private AdminService: AdminService, private setting: AppSettingsService, private spinnerService: Ng4LoadingSpinnerService, private toastr: ToastrService, private router: Router) {
    this.initialize();
    this.createForm();
    this.StripeCouponGrid();
  }

  ngOnInit() {
  }

  initialize() {

    // this.AddStripeCouponForm = this.fb.group({
    //   CouponCode: ['', Validators.required],
    //   AmountOff: ['', Validators.required],
    //   CouponDuration: ['', Validators.required],
    //   duration_in_months: ['', [Validators.required, Validators.maxLength(2)]],
    // });
    this.CouponCode = new FormControl('', Validators.required);
    this.AmountOff = new FormControl('', Validators.required);
    this.CouponDuration1 = new FormControl('', Validators.required);
    this.duration_in_months = new FormControl('', Validators.required);
  }
  createForm() {
    this.AddStripeCouponForm = new FormGroup({

      CouponCode: this.CouponCode,
      AmountOff: this.AmountOff,
      CouponDuration: this.CouponDuration1,
      duration_in_months: this.duration_in_months

    });
  }

  formControlValueChanged() {
    const monthsControl = this.AddStripeCouponForm.get('duration_in_months');
    // this.AddStripeCouponForm.get('duration_in_months').valueChanges.subscribe(
    //   (CouponDuration: boolean) => {
    //     console.log(CouponDuration);
    if (this.CouponDuration == true) {
      monthsControl.setValidators([Validators.required]);
    }
    else if (this.CouponDuration == false) {
      monthsControl.clearValidators();
    }
    monthsControl.updateValueAndValidity();
    // }
    // );
  }

  public applySelectFilter(event) {
    // This is to reset dropdown filter to empty/no filter
    if (event.value == "repeating") {
      //event.value = '';
      this.CouponDuration = true;
    }
    else {
      this.CouponDuration = false;
    }

  }
  initalizeModel() {
    this.AddStripeCoupon = {
      CouponCode: null,
      AmountOff: null,
      CouponDuration: null,
      duration_in_months: null
    };
  }
  AddStripeCouponFormSubmit(model) {
    this.formControlValueChanged();
    //this.spinnerService.show();
    var obj: any = {};
    this.initalizeModel();
    if (this.AddStripeCouponForm.valid == true) {
      this.AddStripeCoupon.CouponCode = model.CouponCode;
      this.AddStripeCoupon.AmountOff = model.AmountOff;
      this.AddStripeCoupon.CouponDuration = model.CouponDuration;
      this.AddStripeCoupon.duration_in_months = model.duration_in_months;
      this.spinnerService.show();
      this.AdminService.AddStripeCoupon(this.setting.getBaseUrl() + 'MembershipPlans/AddStripeCoupon', this.AddStripeCoupon).subscribe(

        data => {
          if (data.StatusCode == 200) {
            this.spinnerService.hide();
            this.toastr.success("Coupon added Successfully");
            //this.initialize();
            //this.initalizeModel();
            this.AddStripeCouponForm.reset();
            //this.payLoad = JSON.stringify(this.AddStripeCouponForm.value);
            this.PaymentList = [];
            this.StripeCouponGrid();
            //this.data1={};
            //this.router.navigate(['admin/adminmembershipplan']);
          }
          else if (data.StatusCode == 401) {
            this.spinnerService.hide();
            this.toastr.error(data.Message);
          }
          else {
            this.spinnerService.hide();
            this.toastr.error("Something went wrong!!!");
          }
        },
        error => {
        }
      );

      //this.toastr.success("Valid");
    }
    else {
      this.spinnerService.hide();
      this.toastr.error("Please fill the required fields");
    }
  }
  //Grid start
  ngAfterViewInit() {
    if (this.sort == undefined) {
      this.dataSource.sort = this.sort;
    }
  }
  StripeCouponGrid() {
    this.AdminService.StripeCouponList(this.setting.getBaseUrl() + 'AdminPayment/GetCouponList').subscribe(response => {
      if (!response.data.GetStripeList) {
        this.pagelength = false;
      }
      response.data.GetStripeList.forEach(element => {

        this.PaymentList.push(element)
      });

      this.ELEMENT_DATA = this.PaymentList;
      this.dataSource = new MatTableDataSource<AddStripeCoupon>(this.ELEMENT_DATA);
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
  //Grid end
}
