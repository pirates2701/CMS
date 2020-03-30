import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent implements OnInit {

  domainName: string;
  constructor(private router: Router, private spinnerService: Ng4LoadingSpinnerService) { 
    debugger
    this.domainName = localStorage.getItem('domainName');
  }

  ngOnInit() {
    
  }

  remainopen(e) {
    e.stopPropagation();
  }

  musblog() {
    this.router.navigate(['/mus-module/musblog']);
  }

  musdashboard() {
    this.router.navigate(['/mus-module/musdasbhoard']);
  }


}
