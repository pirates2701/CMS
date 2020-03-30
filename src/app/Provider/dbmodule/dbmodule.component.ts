import { Component, OnInit } from '@angular/core';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
@Component({
  selector: 'app-dbmodule',
  templateUrl: './dbmodule.component.html',
  styleUrls: ['./dbmodule.component.scss']
})
export class DbmoduleComponent implements OnInit {

   show:boolean=false
  constructor() { }

  ngOnInit() {
  }
  showToggle(event){
this.show=event;
  }
}
