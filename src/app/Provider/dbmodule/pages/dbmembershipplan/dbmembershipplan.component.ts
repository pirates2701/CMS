import { Component, OnInit, ViewChild } from '@angular/core';
import { ProviderService } from '../../../../Services/Provider.Service';
import { AppSettingsService } from '../../../../Services/App-settings.Service';
import { Router, ActivatedRoute } from '@angular/router';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { MembershipPlanModel, MasterPlanModel, GetPaymentData, StripeData } from '../../../../Models/Provider/ProviderModel';
import { DialogContentExample } from '../../../../components/Dialog/Dialog.Component';
import { smallDialogComponent } from '../../../../components/Dialog/small-dialog/small-dialog.component';
import { ToastrService } from 'ngx-toastr';

declare var $;

@Component({
  selector: 'app-dbmembershipplan',
  templateUrl: './dbmembershipplan.component.html',
  styleUrls: ['./dbmembershipplan.component.scss']
})
export class DbmembershipplanComponent implements OnInit {
  @ViewChild('PlanPopUpDiag') PlanPopUp: smallDialogComponent;
  @ViewChild('ApprovalUrlPopUpDiag') ApprovalUrlPopUp: smallDialogComponent;
  @ViewChild('StripePlanPopUpDiag') StripePlanPopUp: smallDialogComponent;
  @ViewChild("registerProviderDiag") regProvDiag: smallDialogComponent;
  MembershipPlanData: MembershipPlanModel[];
  MembershipPlanResult = [];
  MembershipPlanResult1 = [];
  MasterPlanData: MasterPlanModel[];
  MasterPlanResult = [];
  PlanIncludes = [];
  PaymentData: GetPaymentData[];
  PageLength: any = true;
  length: any;
  noOfRows: any;
  providerUserId = localStorage.getItem("providerUserId");
  planavailableCount: any = 0;
  openPopUp: any = false;
  PlanId: any;
  approveurl: any;
  minutes: any;
  stripeCardSourceId: string;
  StripeData: StripeData = {};
  planPrize: any;
  PlanName: any;
  PlanDescription: any;
  StripePlanId: any;
  PaymentType: string;
  CouponCode: string;
  DiscountedPlanPrize: any;
  ShowHideStripeCoupon: boolean = false;
  signupFlag = false;
  newProviderUserId: any;
  providerPassword:string;
  phoneNo : string;
  isAvailableforProSignup: boolean = false;

  constructor(private ProviderService: ProviderService, private setting: AppSettingsService, private toasterService: ToastrService,
    private router: Router, private route: ActivatedRoute, private spinnerService: Ng4LoadingSpinnerService) {
    this.ProviderService.componentMethodCalledSingupPayment$.subscribe(result => {
      debugger
      if (result.signupFlag) {
        debugger
        this.isAvailableforProSignup = true;
        this.planavailableCount = 0;
        this.providerUserId = localStorage.getItem("providerUserId");
        //this.newProviderUserId = result.providerUserId;
        this.signupFlag = result.signupFlag;
        this.providerPassword = result.password;
        this.phoneNo = result.phoneNo;
        this.getplanList();
      }
    });
    this.spinnerService.show();
    this.getplanList();
  }

  getplanList() {
    this.ProviderService.MembershipPlanList(this.setting.getBaseUrl() + 'ProviderMembershipPlan/GetMembershipPlans?providerUserId=' + this.providerUserId+ '&isAvailableforProSignup=' + this.isAvailableforProSignup).subscribe(response => {
      // if (this.signupFlag) {
      //   this.providerUserId = this.newProviderUserId;
      // }
      if (!response.data.MembershipPlans) {
        this.PageLength = false;
      }

      for (let i = 0; i < response.data.MembershipPlans.length; i++) {
        if (response.data.MembershipPlans[i].Id == "462fe911-399d-4283-3022-08d67c356d94" && response.data.MembershipPlans[i].planavailable == 0) {
          //if (response.data.MembershipPlans[i].planavailable == 0) {
          response.data.MembershipPlans.splice(i, 1);
          i = i - 1;
          //}
        }
        if (response.data.MembershipPlans[i].PaymentType != null) {
          this.PaymentType = response.data.MembershipPlans[i].PaymentType;
        }
      }
      this.length = response.data.MembershipPlans.length;
      this.noOfRows = 3;
      let i, j, temparray, chunk = this.noOfRows;
      this.MembershipPlanResult = [];
      for (i = 0, j = response.data.MembershipPlans.length; i < j; i += chunk) {
        let result = response.data.MembershipPlans.slice(i, i + chunk).map(x => {
          if (x.PlanIncludes != null) {
            x.PlanIncludes = x.PlanIncludes.split(";");
          }
          // x.Id= x.Id,
          // x.PlanType=x.PlanType,
          // x.PlanDescription= x.PlanDescription,
          // x.PlanPrize= x.PlanPrize,
          // x.PlanSpanOfTime= x.PlanSpanOfTime,
          // x.PlanIncludes= x.PlanIncludes,
          // x.PlanIncludesId= x.PlanIncludesId.split(";"),
          x.planavailable = x.planavailable == 1 ? true : false,
            x.plannotavailable = x.planavailable == 0 ? true : false
          this.planavailableCount = x.planavailable == 1 ? this.planavailableCount + 1 : this.planavailableCount,
            // x.planavailable=x.planavailable[1];
            this.PaymentType = response.data.MembershipPlans[i].PaymentType
          x.isflag = true,
            x.couponApplied = false,
            x.DisPlanPrize = x.PlanPrize,
            x.StripeCouponCode = ''
          //x.ShowHideStripeCoupon=response.data.MembershipPlans[i].ShowHideStripeCoupon
        })
        //response.data.MembershipPlans.isflag = true;
        this.MembershipPlanResult.push(response.data.MembershipPlans.slice(i, i + chunk));
        // do whatever
      }

      response.data.MembershipPlans.forEach(element => {
        this.MembershipPlanData = response.data.MembershipPlans;
        if (element.PlanIncludes != null) {
          this.MembershipPlanResult1.push(

            {

              Id: element.Id,
              PlanType: element.PlanType,
              PlanDescription: element.PlanDescription,
              PlanPrize: element.PlanPrize,
              PlanSpanOfTime: element.PlanSpanOfTime,
              PlanIncludes: element.PlanIncludes,
              PlanIncludesId: element.PlanIncludesId.split(";"),
              planavailable: element.planavailable == 1 ? true : false,
              plannotavailable: element.planavailable == 0 ? true : false,
              // PlanIncludes:element.PlanIncludes.split(","),
              StripePlanId: element.StripePlanId
            }
          )
        }

      });
      response.data.masterplanincluded.forEach(element => {
        this.MasterPlanData = response.data.masterplanincluded;

        this.MasterPlanResult.push(element)

      });
      this.spinnerService.hide();
    });
  }

  ngOnInit() {
    this.route.queryParams
      .subscribe(params => {
        if (params['paymentId'] != undefined) {
          alert('payment successfull')
        }
      });

    // $(".have-coupon").click(function(){
    //   alert('akdsjf')
    //   $(this).parent(".apply-coupn-bx").addClass("open");
    //  });

  }

  openPlanPopUp(Id) {
    this.PlanId = Id;
    this.PlanPopUp.openDialog();
  }
  ClosePlanPopUp() {
    this.PlanPopUp.onNoClick();
  }
  openStripePlanPopUp(prize, Id, PlanName, PlanDescription, StripePlanId) {
    this.planPrize = prize;
    this.PlanId = Id;
    this.PlanName = PlanName;
    this.PlanDescription = PlanDescription;
    this.StripePlanId = StripePlanId;
    //this.DiscountedPlanPrize=DisPlanPrize;
    this.StripePlanPopUp.openDialog();
    console.log(this.planPrize);
  }
  CloseStripePlanPopUp() {
    this.StripePlanPopUp.onNoClick();
  }
  openApprovalUrlPopUp(appurl) {
    this.approveurl = appurl;
    this.ApprovalUrlPopUp.openDialog();
  }
  CloseApprovalUrlPopUp() {
    this.ApprovalUrlPopUp.onNoClick();
  }
  GetDateTime() {
    // var date = new Date();
    // var hours = date.getHours();
    // this.minutes = date.getMinutes();
    // var ampm = hours >= 12 ? 'pm' : 'am';
    // hours = hours % 12;
    // hours = hours ? hours : 12; // the hour '0' should be '12'
    // this.minutes = parseInt(this.minutes) < 10 ? '0' + this.minutes : this.minutes;
    // var strTime = hours + ':' + this.minutes + ':00' + 'Z';
    // var dateString = date.getFullYear()+"-"+(date.getMonth() + 1) + "-" + date.getDate() ;
    // return dateString + "T" + strTime;//1/8/2019 5:58 pm //2019-01-22T08:00:00Z

    var date = new Date();
    var hours = date.getHours();
    this.minutes = date.getMinutes();
    var ampm = hours >= 12 ? 'pm' : 'am';
    hours = hours % 12;
    hours = hours < 10 ? parseInt('0' + hours) : hours; // the hour '0' should be '12'
    this.minutes = parseInt(this.minutes) < 10 ? '0' + this.minutes : this.minutes;
    var strTime = hours + ':' + this.minutes + ':00' + 'Z';
    var dateString = date.getFullYear() + "-" + ((date.getMonth() + 1) > 9 ? (date.getMonth() + 1) : "0" + (date.getMonth() + 1)) + "-" + ((date.getDate()) > 9 ? (date.getDate()) : "0" + (date.getDate()));
    return dateString + "T" + strTime;
  }
  PostUrl(Id) {
    if (this.planavailableCount >= 1) {
      //this.openPopUp=true;
      this.openPlanPopUp(Id);
      //alert("More then 1 plan selected");
    }
    else {
      const modeldata: any = {
        Id: Id,
        ProviderId: this.providerUserId
        // DateTime:this.GetDateTime()
      };

      this.spinnerService.show();
      //this.ProviderService.postCreateUrl(this.setting.getBaseUrl() + 'Payment/PaymentWithPaypal?Id=' + Id+'&ProviderId=' + this.providerUserId).subscribe(response => {
      this.ProviderService.GetAgreement(this.setting.getBaseUrl() + 'Payment/PaypalRecurringPayment', modeldata).subscribe(response => {
        //  console.log(response.ResponseData);
        //  this.openApprovalUrlPopUp(response.ResponseData);
        this.spinnerService.hide();
        //window.location.href = response.redirectUrl;
        localStorage.setItem('MembershipPlansId', response.data.AgreementLink.MembershipPlansId);
        localStorage.setItem('ProviderUsersId', response.data.AgreementLink.ProviderUsersId);
        localStorage.setItem('ExecuteUrl', response.data.AgreementLink.ExecuteUrl);
        localStorage.setItem("ApprovalUrl", response.ResponseData);
        window.location.href = response.ResponseData;
      }, (err: any) => {
      });
    }
  }

  PopUpPostUrl(Id) {
    this.PlanPopUp.onNoClick();
    this.spinnerService.show();
    const modeldata: any = [{
      Id: Id,
      ProviderId: this.providerUserId
      //DateTime:this.GetDateTime()
    }];
    //this.ProviderService.postCreateUrl(this.setting.getBaseUrl() + 'Payment/PaymentWithPaypal?Id=' + Id + '&ProviderId=' + this.providerUserId).subscribe(response => {
    this.ProviderService.GetAgreement(this.setting.getBaseUrl() + 'Payment/PaypalRecurringPayment', modeldata[0]).subscribe(response => {
      console.log(response.ResponseData);
      //  this.openApprovalUrlPopUp(response.ResponseData);
      this.spinnerService.hide();
      //window.location.href = response.redirectUrl;
      localStorage.setItem('MembershipPlansId', response.data.AgreementLink.MembershipPlansId);
      localStorage.setItem('ProviderUsersId', response.data.AgreementLink.ProviderUsersId);
      localStorage.setItem('ExecuteUrl', response.data.AgreementLink.ExecuteUrl);
      localStorage.setItem("ApprovalUrl", response.ResponseData);
      window.location.href = response.ResponseData;
    }, (err: any) => {
    });
  }


  OpenDynamicContent(PageContent) {
    localStorage.setItem('PageContent', PageContent);
    this.router.navigate(['/dbmodule/dbstatic']);
  }

  openCheckout(prize, PlanId, PlanName, PlanDescription, StripePlanId) {
    if (this.planavailableCount >= 1) {
      //this.openPopUp=true;
      this.openStripePlanPopUp(prize, PlanId, PlanName, PlanDescription, StripePlanId);
      //alert("More then 1 plan selected");
    }
    else {
      this.Stripecheckout(prize, PlanId, PlanName, PlanDescription, StripePlanId);
    }
  }
  Stripecheckout(prize, PlanId, PlanName, PlanDescription, StripePlanId) {
    this.CloseStripePlanPopUp();
    this.spinnerService.show();
    setTimeout(() => {
      this.spinnerService.hide();
    }, 4000);
    var handler = (<any>window).StripeCheckout.configure({
      // key: 'pk_test_DYqI0QuBuxxLfYoxFPJAGlrq00IiPydbof',
      key: this.setting.StripePKey(), //'pk_live_ig9G484dboRfnCDVyWEeX5Xx00WjkwbZRU',
      locale: 'auto',
      token: (token: any) => {
        // You can access the token ID with `token.id`.
        // Get the token ID to your server-side code for use.
        console.log(token.id);
        this.stripeCardSourceId = token.id;
        this.PlanId = PlanId;
        this.StripePlanId = StripePlanId;
        this.StripePayment();
      }
      // source: (source: any) => {
      //   console.log(source.id, PlanId);
      //   this.stripeCardSourceId = source.id;
      //   this.PlanId = PlanId;
      //   this.StripePlanId = StripePlanId;
      //   this.StripePayment();
      // }

    });

    this.MembershipPlanResult.forEach(items => {
      let count = items.filter(x => x.Id === PlanId).length;
      if (count > 0) {
        this.DiscountedPlanPrize = items.filter(x => x.Id === PlanId)[0].DisPlanPrize.toString().replace('$', '');
      }
    })
    let price = (parseInt(prize.replace("$", "")) * 100);
    let price1 = this.DiscountedPlanPrize * 100;
    console.log(prize)
    console.log(price)
    handler.open({
      name: PlanName,
      description: PlanDescription,
      amount: price1
    });
  }
  StripePayment() {
    if (this.stripeCardSourceId != null) {
      this.spinnerService.show();
      this.StripeData.stripeCardSourceId = this.stripeCardSourceId;
      this.StripeData.PlanId = this.PlanId;
      this.StripeData.UserId = this.providerUserId;
      this.StripeData.StripePlanId = this.StripePlanId;
      this.StripeData.TempPassword = this.providerPassword;
      this.StripeData.PhoneNo = this.phoneNo;
      this.MembershipPlanResult.forEach(items => {
        let count = items.filter(x => x.Id === this.PlanId).length;
        if (count > 0) {
          if (items.filter(x => x.Id === this.PlanId)[0].couponApplied == false) {
            this.StripeData.CouponCode = "";
          }
          else {
            this.StripeData.CouponCode = items.filter(x => x.Id === this.PlanId)[0].StripeCouponCode.toString();
          }
        }
      })
      this.ProviderService.StripePayment(this.setting.getBaseUrl() + 'Payment/StripePayment', this.StripeData).subscribe(response => {
        console.log(response.ResponseData);
        if (response.StatusCode == 200) {
          this.spinnerService.hide();
          this.toasterService.success('Payment Successfull');
          if (!this.signupFlag) {
            this.MembershipPlanResult1 = [];
            this.getplanList();
          } else {
            this.regProvDiag.openDialog('330px', '500px', true);
          }
        }
        else {
          this.spinnerService.hide();
          this.toasterService.error('Payment unsuccessfull or Error occured');
          // this.MasterPlanResult=[];
          // this.getplanList();
        }
      });
    }
    else {

    }
  }
  HaveCoupon(index) {
    this.MembershipPlanResult.forEach(items => {
      let count1 = items.filter(x => x.isflag === false).length;
      if (count1 > 0) {
        if (items.filter(x => x.isflag === false)) {
          items.filter(x => x.isflag === false)[0].isflag = true;
          this.CouponCode = "";
        }
      }
    });
    this.MembershipPlanResult.forEach(items => {
      let count = items.filter(x => x.Id === index).length;
      if (count > 0) {
        items.filter(x => x.Id === index)[0].isflag = false;
      }
    });
    // if(this.MembershipPlanResult1.filter(item => item.Id === index ))
    // {
    //    $(".apply-coupn-bx").toggleClass("apply-open");
    // }

  }
  RemoveCoupon(index) {
    this.MembershipPlanResult.forEach(items => {
      let count = items.filter(x => x.Id === index).length;
      if (count > 0) {
        items.filter(x => x.Id === index)[0].couponApplied = false;
        items.filter(x => x.Id === index)[0].isflag = true;
        this.CouponCode = "";
        //items.filter(x => x.Id === index)[0].DisPlanPrize=items.filter(x => x.Id === index)[0].DisPlanPrize.replace('$','')-response.data.StripeCouponData.AmountOff;
        //this.DiscountedPlanPrize=items.filter(x => x.Id === index)[0].DisPlanPrize;
      }
    });
  }
  CloseCoupon(index) {
    // if (this.MembershipPlanResult1.filter(item => item.Id === index)) {
    //   $(".apply-coupn-bx").removeClass("apply-open");
    // }
    //$(".apply-coupn-bx").removeClass("apply-open");
    //$("#box"+index).removeClass("show").addClass("hide");
    this.MembershipPlanResult.forEach(items => {
      let count = items.filter(x => x.Id === index).length;
      if (count > 0) {
        items.filter(x => x.Id === index)[0].isflag = true;
        this.CouponCode = "";
      }
    });
  }
  ApplyCoupon(index) {
    //this.CouponCode;
    if (this.CouponCode != null && this.CouponCode != "" && this.CouponCode != undefined) {
      this.ProviderService.ApplyCouponCode(this.setting.getBaseUrl() + 'Payment/ApplyCouponCode?CouponCode=' + this.CouponCode).subscribe(response => {
        if (response.StatusCode == 200) {
          this.spinnerService.hide();
          this.toasterService.success('Discount Code Applied Successfully');
          this.MembershipPlanResult.forEach(items => {
            let count = items.filter(x => x.Id === index).length;
            if (count > 0) {
              // if(items.filter(x => x.Id != index)[0].couponApplied == true)
              // {
              //   items.filter(x => x.Id != index)[0].couponApplied=false;
              // }
              items.filter(x => x.Id === index)[0].couponApplied = true;
              items.filter(x => x.Id === index)[0].isflag = true;
              items.filter(x => x.Id === index)[0].StripeCouponCode = this.CouponCode.toString();
              this.CouponCode = "";
              items.filter(x => x.Id === index)[0].DisPlanPrize = items.filter(x => x.Id === index)[0].DisPlanPrize.replace('$', '') - response.data.StripeCouponData.AmountOff;
              //this.DiscountedPlanPrize=items.filter(x => x.Id === index)[0].DisPlanPrize;
            }
          });
        }
        else if (response.StatusCode == 206) {
          this.spinnerService.hide();
          this.toasterService.error(response.Message);
        }
        else {
          this.spinnerService.hide();
          this.toasterService.error("Something went wrong");
        }
      })
    }
    else {
      this.toasterService.error('Discount Code cannot be empty');
    }
  }

  redirectProvider() {
    this.regProvDiag.onNoClick();
    this.router.navigate(['/providerhome']);
  }
} 
