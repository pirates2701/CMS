import { Component, OnInit, ViewChild, TemplateRef } from '@angular/core';
import { MatDialog } from '@angular/material';

@Component({
  selector: 'app-send-to-friend-dialog',
  templateUrl: './send-to-friend-dialog.component.html',
  styleUrls: ['./send-to-friend-dialog.component.scss']
})
export class SendToFriendDialogComponent implements OnInit {
  @ViewChild('sendToFriend') modelTemplate: TemplateRef<{}>;
  constructor(public dialog: MatDialog) { }

  openDialog() {
    let dialogRef = this.dialog.open(this.modelTemplate, {
      width: '400px',
      height:'200px'
    });
  }
  closeDialog() {
    this.dialog.closeAll();
  }
  ngOnInit() {

  }
}
