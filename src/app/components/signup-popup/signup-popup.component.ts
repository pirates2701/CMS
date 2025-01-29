import { Component, OnInit,ViewChild, TemplateRef } from '@angular/core';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material';
import { environment } from '../../../environments/environment.prod';
@Component({
  selector: 'app-signup-popup',
  templateUrl: './signup-popup.component.html',
  styleUrls: ['./signup-popup.component.scss']
})
export class SignupPopupComponent implements OnInit {
  @ViewChild('signupPopUp') modelTemplate: TemplateRef<{}>;
  constructor(public dialog: MatDialog ) { }

  ngOnInit() {
  }
  openDialog() {
    debugger
 
  let dialogRef = this.dialog.open(this.modelTemplate, {
    height: '350px',
    width: '500px',
  });
}
closePopup() {
  this.dialog.closeAll();
}

openImpha(){
  window.open(environment.webUrl + "prosignup", "_blank");
 // window.location.href="http://www.amha-or.com/";
   this.dialog.closeAll();
}

}
