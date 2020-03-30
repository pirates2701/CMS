import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.scss']
})
export class AdminComponent implements OnInit {



 show:boolean=false
  constructor() { }

  ngOnInit() {
  }
  showToggle(event){
this.show=event;
  }

}
