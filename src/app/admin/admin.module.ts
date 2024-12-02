import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { AdminComponent } from "./admin.component"
import { AdminRoutingModule } from './admin-routing.module';
import { AdminheaderComponent } from './shared/adminheader/adminheader.component';
import { AdminfooterComponent } from './shared/adminfooter/adminfooter.component';
import { AdminsidebarComponent } from './shared/adminsidebar/adminsidebar.component';
import { ManageuserComponent } from './pages/manageuser/manageuser.component';
import { MatAutocompleteModule, MatSortModule, MatSort } from '@angular/material';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatStepperModule } from '@angular/material/stepper';
import { MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule, MatInputModule } from '@angular/material';
import { ManagetagsComponent } from './pages/managetags/managetags.component';
import { PaymenttransactionsComponent } from './pages/paymenttransactions/paymenttransactions.component';
import { AdminmembershipplanComponent } from './pages/adminmembershipplan/adminmembershipplan.component';
import { AdminblogComponent } from './pages/adminblog/adminblog.component';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { AdmindashboardComponent } from './pages/admindashboard/admindashboard.component';
import { UploadDocumentComponent } from './pages/upload-document/upload-document.component';
import { ProvidercarouselComponent } from './pages/providercarousel/providercarousel.component';
import { MatTooltipModule } from '@angular/material/tooltip';
// import { ImageCropperModule } from 'ng2-img-cropper';
import { MatIconModule } from '@angular/material/icon';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { AddnewuserComponent } from './pages/addnewuser/addnewuser.component';
import { InActiveBlogsComponent } from './pages/in-active-blogs/in-active-blogs.component';
import { NgxPaginationModule } from 'ngx-pagination';
import { AddmembershipplanComponent } from './pages/addmembershipplan/addmembershipplan.component';
import { AdminannoucementsComponent } from './pages/adminannoucements/adminannoucements.component';
import { AdminfeaturedtherapistComponent } from './pages/adminfeaturedtherapist/adminfeaturedtherapist.component';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material';
import { SharedModuleModule } from '../SharedModule/shared-module/shared-module.module';
import { AdminFullBlogComponent } from './pages/admin-full-blog/admin-full-blog.component';
import { NgxCarouselModule } from 'ngx-carousel';
import { NgxEditorModule } from 'ngx-editor';
import { FroalaEditorModule, FroalaViewModule } from 'angular-froala-wysiwyg';
import { BulkUploadUsersComponent } from './pages/bulk-upload-users/bulk-upload-users.component';
import { InactiveusersComponent } from './pages/inactiveusers/inactiveusers.component';
import { ImageCropperModule } from 'ngx-image-cropper';
import { ListservComponent } from './pages/listserv/listserv.component';
import { ChangeProviderPasswordComponent } from './pages/change-provider-password/change-provider-password.component';
import { AppointmentCodeInjectionComponent } from './pages/appointment-code-injection/appointment-code-injection.component';
import {MatSlideToggleModule} from '@angular/material/slide-toggle';
import { AdminFullAnnouncementsComponent } from './pages/admin-full-announcements/admin-full-announcements.component';
import { AddStripeCouponsComponent } from './pages/add-stripe-coupons/add-stripe-coupons.component';
import { AdminGroupsandLinkComponent } from './pages/admin-groupsand-link/admin-groupsand-link.component';
import {MatRadioModule} from '@angular/material/radio';
import { MembershipagreementsComponent } from './pages/membershipagreements/membershipagreements.component';

@NgModule({
  imports: [
    CommonModule,
    SharedModuleModule,
    AdminRoutingModule,
    MatButtonModule,
    MatInputModule,
    MatSelectModule,
    MatCheckboxModule,
    FormsModule,
    ReactiveFormsModule,
    ImageCropperModule,
    NgxPaginationModule,
    MatTableModule,
    MatPaginatorModule,
    NgxCarouselModule,
    NgxEditorModule,
    FroalaEditorModule.forRoot(),
     FroalaViewModule.forRoot(),
     MatDialogModule,
     MatSortModule,
     MatIconModule,
     MatSlideToggleModule,
     MatRadioModule
  ],
  declarations: [AdminComponent, AdminheaderComponent, AdminfooterComponent, AdminsidebarComponent, ManageuserComponent, ManagetagsComponent, PaymenttransactionsComponent, AdminmembershipplanComponent, AdminblogComponent, AdmindashboardComponent, UploadDocumentComponent, ProvidercarouselComponent, AddnewuserComponent, InActiveBlogsComponent, AddmembershipplanComponent, AdminannoucementsComponent, AdminfeaturedtherapistComponent, AdminFullBlogComponent, BulkUploadUsersComponent, InactiveusersComponent, ListservComponent, ChangeProviderPasswordComponent, AppointmentCodeInjectionComponent, AdminFullAnnouncementsComponent, AddStripeCouponsComponent, AdminGroupsandLinkComponent, MembershipagreementsComponent]
})
export class AdminModule { }
