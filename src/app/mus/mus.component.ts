import { Component, OnInit } from '@angular/core';
import { MusServiceService } from './services/mus-service.service';

@Component({
  selector: 'app-mus',
  templateUrl: './mus.component.html',
  styleUrls: ['./mus.component.scss']
})
export class MusComponent implements OnInit {

  show: boolean = false
  backgroundColor: string;
  constructor(private musService: MusServiceService) { 
    this.musService.componentMethodCalled$.subscribe(result => {
       this.backgroundColor = result.color;
    });
  }

  ngOnInit() {
  }

  showToggle(event) {
    this.show = event;
  }

}
