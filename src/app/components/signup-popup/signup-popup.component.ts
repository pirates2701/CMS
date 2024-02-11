import { Component, OnInit,ViewChild, TemplateRef } from '@angular/core';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material';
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
  window.open("https://www.imhpa.org/join-now", "_blank");
 // window.location.href="http://www.amha-or.com/";
   this.dialog.closeAll();
}

}
