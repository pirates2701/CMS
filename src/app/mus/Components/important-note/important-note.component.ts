import { Component, OnInit, Inject } from '@angular/core';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material';
import { AppSettingsService } from '../../../Services/App-settings.Service';
import { ProviderService } from '../../../Services/Provider.Service';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { DoNotDisplayAgain } from '../../../Provider/dbmodule/MUS/viewModel/musmodel';

@Component({
  selector: 'app-important-note',
  templateUrl: './important-note.component.html',
  styleUrls: ['./important-note.component.scss']
})
export class ImportantNoteComponent implements OnInit {
  donotdisplayagain: DoNotDisplayAgain = {};
 
  siteId: string;
  constructor(public dialogRef: MatDialogRef<ImportantNoteComponent>, private setting: AppSettingsService, private providerService: ProviderService, @Inject(MAT_DIALOG_DATA) public data: any, private spinnerService: Ng4LoadingSpinnerService, private toaster: ToastrService, private router: Router) {
      debugger
      this.siteId = data.siteId;
  }

  ngOnInit() {
    
  }

  closePopup() {
    this.dialogRef.close();
  }

  UpdateIsImportant() {
    debugger
    this.spinnerService.show();
    this.providerService.UpdateIsImportant(this.setting.getBaseUrl() + 'UpdateIsImportant?Id='+ this.siteId).subscribe(response =>{
      if(response.StatusCode == 200){
      
          this.toaster.success('Message will not be Dispalyed again.');
          
          this.spinnerService.hide();
      }
      else {
        this.toaster.error('Something went wrong');
        this.spinnerService.hide();
      }
    });
  }
 
}
