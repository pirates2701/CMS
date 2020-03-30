import { Component, OnInit } from '@angular/core';
import { AuthenticationService } from '../../../Services/Authentication.Service';
@Component({
  selector: 'app-superadmindashboard',
  templateUrl: './superadmindashboard.component.html',
  styleUrls: ['./superadmindashboard.component.scss']
})
export class SuperadmindashboardComponent implements OnInit {

  constructor(private AuthenticationService:AuthenticationService) { }

  ngOnInit() {
  }

}
