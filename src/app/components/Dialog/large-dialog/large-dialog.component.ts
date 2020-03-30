import { Component, ViewChild, TemplateRef } from '@angular/core';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material';

@Component({
  selector: 'app-large-dialog',
  templateUrl: './large-dialog.component.html',
  styleUrls: ['./large-dialog.component.scss']
})
export class LargeDialogComponent {
  @ViewChild('largeDiagTemplate') modelTemplate: TemplateRef<{}>;
  constructor(public dialog: MatDialog) { }
  openDialog() {
    let dialogRef = this.dialog.open(this.modelTemplate, {
      height: '600px',
      width: '700px',
    });
  }
  onNoClick() {
    this.dialog.closeAll();
  }
}
