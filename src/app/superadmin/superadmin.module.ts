import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MatButtonModule, MatInputModule, MatNativeDateModule, MatSortModule } from '@angular/material';

import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SuperadminRoutingModule } from './superadmin-routing.module';
import { SuperadminComponent } from './superadmin.component';
import { SuperadminheaderComponent } from './shared/superadminheader/superadminheader.component';
import { SuperadminfooterComponent } from './shared/superadminfooter/superadminfooter.component';
import { SuperadminsidebarComponent } from './shared/superadminsidebar/superadminsidebar.component';
import { SuperadmindashboardComponent } from './pages/superadmindashboard/superadmindashboard.component';
import { AddadminstratorComponent } from './pages/addadminstrator/addadminstrator.component';
import { AdmineditprofileComponent } from './pages/admineditprofile/admineditprofile.component';
import { MatSelectModule } from '@angular/material/select';
import { AdminregisterComponent } from './pages/adminregister/adminregister.component';
// import { ImageCropperModule } from 'ng2-img-cropper';
import { TextMaskModule } from 'angular2-text-mask';
import { MatIconModule } from '@angular/material/icon';
import { MatCheckboxModule } from '@angular/material/checkbox'
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material';

import { SharedModuleModule } from '../SharedModule/shared-module/shared-module.module';
import { ImageCropperModule } from 'ngx-image-cropper';
@NgModule({
  imports: [
    CommonModule,
    SharedModuleModule,
    SuperadminRoutingModule,
    MatButtonModule,
    MatInputModule,
    MatSelectModule,
    ImageCropperModule,
    FormsModule,
    ReactiveFormsModule,
    TextMaskModule,
    MatIconModule,
    MatCheckboxModule,
    MatPaginatorModule,
    MatTableModule,
    MatSortModule
  ],
  declarations: [SuperadminComponent, SuperadminheaderComponent, SuperadminfooterComponent, SuperadminsidebarComponent, SuperadmindashboardComponent, AddadminstratorComponent, AdmineditprofileComponent, AdminregisterComponent]
})
export class SuperadminModule { }
