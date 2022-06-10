import { Component, OnInit, ViewChild } from '@angular/core';
import { DialogContentExample } from '../../../components/Dialog/Dialog.Component';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthenticationService } from '../../../Services/Authentication.Service';
import { LoginModel, ForgetPasswordModel } from '../../../Models/Provider/LoginProvider';
import { AlertService } from '../../../Services/Alert.Service';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { ToastrService } from 'ngx-toastr';
@Component({
  selector: 'app-proheader',
  templateUrl: './proheader.component.html',
  styleUrls: ['./proheader.component.scss']
})

export class ProheaderComponent implements OnInit {
  public model: LoginModel;
  public user: LoginModel;
  public confirm: ForgetPasswordModel;
  emailPattern = "^[_a-zA-Z0-9-]+(\.[_a-zA-Z0-9-]+)*@[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)*(\.[a-zA-Z]{2,4})$";
  @ViewChild('TemplateLogin') diagLogin: DialogContentExample;
  @ViewChild('TemplateForgetPass') diagForgetPass: DialogContentExample;
  @ViewChild('TemplateForgetPassConfirmation') diagForgetPassConfirmation: DialogContentExample;
  headerClass: any;
  loading = false;
  mod: any = {};
  loginModel: any = {};
  returnUrl: string;
  Email: any = {};
  showLoginErrorMessage = false;
  showEmailErrorMessage = false;
  hide = true;
  visibility = false;
  minutes: any;
  userEmail: string;
  constructor(private route: ActivatedRoute, private router: Router, private authenticationService: AuthenticationService, private alertService: AlertService, private spinnerService: Ng4LoadingSpinnerService, private toastr: ToastrService) {
    this.model = {
      UserName: null,
      Password: null,
    };
    this.confirm = {
      Email: null
    }
  }

  ngOnInit() {
    // this.model={
    //   Audience:'',
    //   Password:'',
    //   UserName:'',
    //   Issuer:'',
    //   JwtExpireDays:''
    // }
    let currentUrl = location.hash;
    if (currentUrl == '#/providerhome' || currentUrl == '#/' || currentUrl == "#/ContractsAndHipaaAssurances") {
      this.headerClass = "home_page";
    } else {
      this.headerClass = "blue-hdr";
    }

  }
  loginProvider() {
    this.showLoginErrorMessage = false;
    this.diagLogin.openDialog();
  }
  openForgetPassword() {
    this.diagLogin.onNoClick();
    this.showEmailErrorMessage = false;
    this.diagForgetPass.openDialog();
  }

  login(model: LoginModel) {

    this.spinnerService.show();
    this.model.UserName = this.mod.username;
    this.model.Password = this.mod.password;
    this.loading = true;
    this.authenticationService.login(this.model)
      .subscribe(
        data => {
          debugger;
          if (data.data.Token == null) {
            this.alertService.error(data);
            this.spinnerService.hide();
            this.loading = false;
            this.showLoginErrorMessage = true;
          }
          else {
            this.diagLogin.onNoClick();

            if (data.RoleId == 'Provider')
              this.router.navigate(['/dbmodule/dbmain']);
            else if (data.RoleId == 'SuperAdmin')
              this.router.navigate(['/superadmin/addadminstrator']);
            else if (data.RoleId == 'Admin')
              this.router.navigate(['/admin/admindashboard']);
            this.spinnerService.hide();
          }
        },
        error => {
          this.alertService.error(error);
          this.spinnerService.hide();
          this.loading = false;
        });
  }
  GetDateTime() {
    var date = new Date();
    var hours = date.getHours();
    this.minutes = date.getMinutes();
    var ampm = hours >= 12 ? 'pm' : 'am';
    hours = hours % 12;
    hours = hours ? hours : 12; // the hour '0' should be '12'
    this.minutes = parseInt(this.minutes) < 10 ? '0' + this.minutes : this.minutes;
    var strTime = hours + ':' + this.minutes + ' ' + ampm;
    var dateString = (date.getMonth() + 1) + "/" + date.getDate() + "/" + date.getFullYear();
    return dateString + " " + strTime;
  }
  SendEmail(confirm: ForgetPasswordModel) {
    if (this.mod.Email != null) {
      this.spinnerService.show();
      this.userEmail = this.mod.Email;
      this.confirm.Email = this.mod.Email;
      this.confirm.DateTime = this.GetDateTime();
      this.authenticationService.forgetPassword(this.confirm).subscribe(data => {
        if (data.StatusCode == 200) {
          this.spinnerService.hide();
          this.toastr.success("A password link has been sent to your email.");
          this.diagForgetPass.onNoClick();
          this.diagForgetPassConfirmation.openDialogBox('720px', 'auto');
        }
        if (data.StatusCode == 500) {
          this.spinnerService.hide();
          this.toastr.error("Something went wrong.");
        }
        if (data.Message == "Email address is not registered.") {
          this.spinnerService.hide();
          this.showEmailErrorMessage = true;
        }
      })
    }
  }
  Close() {
    this.diagLogin.onNoClick();
  }
  signup() {
    this.diagLogin.onNoClick();
    this.router.navigate(['/prosignup']);
  }
  capslockon(e) {
    var character = e.keyCode ? e.keyCode : e.which;
    var sftKey = e.shiftKey ? e.shiftKey : ((character == 16) ? true : false);
    this.visibility = (((character >= 65 && character <= 90) && !sftKey) || ((character >= 97 && character <= 122) && sftKey));
  }

  backToLogin() {
    this.diagForgetPassConfirmation.onNoClick();
    this.diagLogin.openDialog();
  }

}

