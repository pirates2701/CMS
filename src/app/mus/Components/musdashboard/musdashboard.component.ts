import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MusServiceService } from '../../services/mus-service.service';

@Component({
  selector: 'app-musdashboard',
  templateUrl: './musdashboard.component.html',
  styleUrls: ['./musdashboard.component.scss']
})
export class MusdashboardComponent implements OnInit {

  constructor(private router: Router, private musService: MusServiceService) { }

  ngOnInit() {
    this.musService.componentMethodCallSource.next({ color: 'none' });
  }

  GoBacktoMUSPage() {
    this.router.navigate(['/dbmodule/musdashboard']);
  }

}
