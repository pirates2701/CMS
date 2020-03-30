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

onNoClick() {
  this.dialog.closeAll();
}

ClosePopup(){
  window.open("http://www.amha-or.com/", "_blank");
 // window.location.href="http://www.amha-or.com/";
   this.dialog.closeAll();
}

}
