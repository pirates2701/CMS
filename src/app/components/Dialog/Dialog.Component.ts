import { Component, ViewChild, TemplateRef } from '@angular/core';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material';
/**
 * @title Dialog with header, scrollable content and actions
 */
@Component({
    selector: 'dialog-content-example',
    templateUrl: 'Dialog.Component.html',
    styleUrls: ['Dialog.Component.scss'],
})
export class DialogContentExample {
    @ViewChild('template') modelTemplate: TemplateRef<{}>;
    // @ViewChild('template2') modelTemplate2: TemplateRef<{}>;
    constructor(public dialog: MatDialog) { }
    // , public clDialog: MatDialogRef<MatDialog>
    openDialog() {
        let dialogRef = this.dialog.open(this.modelTemplate, {
            height: '560px',
            width: '400px',
            // disableClose: true
        });
    }

    openDialogBox(width, height) {
        let dialogRef = this.dialog.open(this.modelTemplate, {
            height: height,
            width: width,
            // disableClose: true
        });
    }

    onNoClick() {
        this.dialog.closeAll();
    }
}

