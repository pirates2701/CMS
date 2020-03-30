import { Component, OnInit,Output, EventEmitter } from '@angular/core';
import { AdminService } from '../../../Services/AdminService';
import { AppSettingsService } from '../../../Services/App-settings.Service';
import { AuthenticationService } from '../../../Services/Authentication.Service';
import { ActivatedRoute, Router } from '@angular/router';
@Component({
  selector: 'app-adminheader',
  templateUrl: './adminheader.component.html',
  styleUrls: ['./adminheader.component.scss']
})
export class AdminheaderComponent implements OnInit {
  UserId = localStorage.getItem("LoginUserId");
  Name:string;
  PhotoPath:string;
  constructor(private AdminService:AdminService,private AppSettingsService:AppSettingsService,private authenticationService: AuthenticationService,private router: Router) { 
    this.AdminService.EditAdminUser(this.AppSettingsService.getBaseUrl() + 'AdminUser/EditAdminUser', this.UserId).subscribe(
      data => {
        if (data.StatusCode == 200) //Success
        { 
         
          this.Name = data.data.Getadmin[0].FirstName +" "+data.data.Getadmin[0].LastName;
          this.PhotoPath=this.AppSettingsService.getImageUrl() + "/" + data.data.Getadmin[0].PhotoPath;
        }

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
