import { Component, OnInit,Output, EventEmitter } from '@angular/core';
import { AdminService } from '../../../Services/AdminService';
import { AppSettingsService } from '../../../Services/App-settings.Service';
import { AuthenticationService } from '../../../Services/Authentication.Service';
import { ActivatedRoute, Router } from '@angular/router';
@Component({
  selector: 'app-superadminheader',
  templateUrl: './superadminheader.component.html',
  styleUrls: ['./superadminheader.component.scss']
})


export class SuperadminheaderComponent implements OnInit {
Name:string;
UserId = localStorage.getItem("LoginUserId");
  constructor(private AdminService:AdminService,private AppSettingsService:AppSettingsService,private authenticationService: AuthenticationService,private router: Router) { 
        this.AdminService.GetSuperAdminDetail(this.AppSettingsService.getBaseUrl() + 'MyProfile/EditSuperAdminUser', this.UserId).subscribe(response => {
    
      this.Name = response.data.EditSuperAdmin.FirstName +' '+ response.data.EditSuperAdmin.FirstName; 
    });
  }
@Output() showToggle: EventEmitter<any> = new EventEmitter<any>();
  ngOnInit() {
  }
 count: number = 0
  public menuclose(): void {
    
    this.count = this.count + 1;
    if (this.count % 2 == 0) {
      this.showToggle.emit(false);
    }
    else {
      this.showToggle.emit(true);
    }
  }
  logoutAdmin() {
    this.authenticationService.logout()
    this.router.navigate(['/providerhome']);
  }
}
