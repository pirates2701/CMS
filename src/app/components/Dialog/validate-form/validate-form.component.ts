import { Component, OnInit, ViewChild, TemplateRef } from '@angular/core';
import { MatDialog } from '@angular/material';

@Component({
  selector: 'app-validate-form',
  templateUrl: './validate-form.component.html',
  styleUrls: ['./validate-form.component.scss']
})
export class ValidateFormComponent implements OnInit {

  @ViewChild('validateFormTemplate') modelTemplate: TemplateRef<{}>;
  constructor(public dialog: MatDialog) { }

  openDialog() {
    let dialogRef = this.dialog.open(this.modelTemplate, {
      height: '560px',
      width: '450px',
      //disableClose: true
    });
  }
  closeDialog() {
    this.dialog.closeAll();
  }
  ngOnInit() {
  }

}
