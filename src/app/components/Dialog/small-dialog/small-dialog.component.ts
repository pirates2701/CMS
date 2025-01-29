import { Component, ViewChild, TemplateRef } from '@angular/core';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material';
/**
 * @title Dialog with header, scrollable content and actions
 */
@Component({
    selector: 'smallDialogComponent',
    templateUrl: './small-dialog.component.html',
    styleUrls: ['./small-dialog.component.scss']
})
export class smallDialogComponent {
    @ViewChild('smallDiagTemplate') modelTemplate: TemplateRef<{}>;
    // @ViewChild('template2') modelTemplate2: TemplateRef<{}>;
    constructor(public dialog: MatDialog) { }
    // , public clDialog: MatDialogRef<MatDialog>
    openDialog(height = '230px', width = '400px', disablePopup = false) {
        let dialogRef = this.dialog.open(this.modelTemplate, {
            height: height,
            width: width,
            disableClose: disablePopup
        });
    }
    onNoClick() {
        this.dialog.closeAll();
    }
}

