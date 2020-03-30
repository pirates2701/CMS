import { Component, ViewChild, TemplateRef } from '@angular/core';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material';

@Component({
  selector: 'app-extralarge-dialog',
  templateUrl: './extralarge-dialog.component.html',
  styleUrls: ['./extralarge-dialog.component.scss']
})

export class ExtralargeDialogComponent {
  @ViewChild('extralargeDiagTemplate') modelTemplate: TemplateRef<{}>;
  constructor(public dialog: MatDialog) { }
  openDialog() {
    let dialogRef = this.dialog.open(this.modelTemplate, {
      height: '600px',
      width: '1140px',
    });
  }
  onNoClick() {
    this.dialog.closeAll();
  }
}


