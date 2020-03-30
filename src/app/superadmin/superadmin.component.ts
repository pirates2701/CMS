import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-superadmin',
  templateUrl: './superadmin.component.html',
  styleUrls: ['./superadmin.component.scss']
})
export class SuperadminComponent implements OnInit {

  show:boolean=false
  constructor() { }

  ngOnInit() {
  }
    showToggle(event){
this.show=event;
  }

}




