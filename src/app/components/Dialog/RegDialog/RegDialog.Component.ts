import { Component, Inject, ViewChild, TemplateRef } from '@angular/core';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material';
@Component({
    selector: 'RegDialogComponent',
    templateUrl: 'RegDialog.Component.html',
    styleUrls: ['RegDialog.Component.scss'],
})
export class RegDialogComponent {
    @ViewChild('RegDiagTemplate') modelTemplate: TemplateRef<{}>;
    constructor(public dialog: MatDialog) { }

    openDialog() {
        let dialogRef = this.dialog.open(this.modelTemplate, {
            // height: '560px',
            width: '350px',
            disableClose: true
        });
    }
    closeDialog() {
        this.dialog.closeAll();
    }
}