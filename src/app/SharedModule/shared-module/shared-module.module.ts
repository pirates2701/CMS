import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import{smallDialogComponent} from '../../components/Dialog/small-dialog/small-dialog.component'
import { SharedModuleComponent } from './shared-module.component';
import { DialogContentExample } from '../../../app/components/Dialog/Dialog.Component';
import { SendToFriendDialogComponent } from '../../components/Dialog/send-to-friend-dialog/send-to-friend-dialog.component';
import{ LargeDialogComponent } from '../../components/Dialog/large-dialog/large-dialog.component';
import{ ShareblogformComponent } from '../../components/shareblogform/shareblogform.component'
import {MatDialogModule} from "@angular/material";
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatCheckboxModule} from '@angular/material/checkbox';
import { FormsModule, ReactiveFormsModule  }   from '@angular/forms';
import { MatInputModule} from '@angular/material';
import { MatButtonModule} from '@angular/material';
import { ExtralargeDialogComponent } from '../../components/Dialog/extralarge-dialog/extralarge-dialog.component';
import { PipeTransformComponent } from '../.././components/pipe-transform/pipe-transform.component';
import { SafeHtmlPipe } from '../../PIpe/safe-html.pipe';
import { DbmembershipplanComponent } from '../../Provider/dbmodule/pages/dbmembershipplan/dbmembershipplan.component';

@NgModule({
  imports: [
    CommonModule,
    MatDialogModule,
    MatFormFieldModule,
    MatCheckboxModule,
    ReactiveFormsModule,
    MatInputModule,
    MatButtonModule,
    FormsModule       
  ],
  declarations: [
    smallDialogComponent,
    SharedModuleComponent,
    DialogContentExample,
    SendToFriendDialogComponent,
    LargeDialogComponent,
    ShareblogformComponent,
    ExtralargeDialogComponent,
    PipeTransformComponent,
    SafeHtmlPipe,
    DbmembershipplanComponent,
    
  
  ],
  exports: [
    smallDialogComponent,
    DialogContentExample,
    SendToFriendDialogComponent,
    LargeDialogComponent,
    ShareblogformComponent,
    ExtralargeDialogComponent,
    PipeTransformComponent,
    SafeHtmlPipe,
    DbmembershipplanComponent
  ],
    
})
export class SharedModuleModule { }
