import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MatButtonModule, MatInputModule, MatProgressSpinnerModule, MatCheckboxModule, MatPaginatorModule, MatSortModule, MatDialogModule, MatDialogRef, MAT_DIALOG_DATA, MatExpansionModule } from '@angular/material';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { DbmoduleComponent } from './dbmodule.component'
import { DbmoduleRoutingModule } from './dbmodule-routing.module';
import { DbheaderComponent } from './shared/dbheader/dbheader.component';
import { DbfooterComponent } from './shared/dbfooter/dbfooter.component';
import { DbsidebarComponent } from './shared/dbsidebar/dbsidebar.component';
import { DbbasicinfoComponent } from './pages/dbbasicinfo/dbbasicinfo.component';
import { MatSelectModule } from '@angular/material/select';
import { DbblogarticleComponent } from './pages/dbblogarticle/dbblogarticle.component';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { DbAppointmentComponent } from './pages/db-appointment/db-appointment.component';
import { DbAddressComponent } from './pages/db-address/db-address.component';
import { DbPhotoVideoComponent } from './pages/db-photo-video/db-photo-video.component';
import { DbEducationComponent } from './pages/db-education/db-education.component';
import { DbProblemSkillInsuranceComponent } from './pages/db-problem-skill-insurance/db-problem-skill-insurance.component';
import { DbAvailUrgencyComponent } from './pages/db-avail-urgency/db-avail-urgency.component';
import { DbResetPasswordComponent } from './pages/db-reset-password/db-reset-password.component';
import { Ng4LoadingSpinnerModule } from 'ng4-loading-spinner'
// import { ToastrModule } from 'ngx-toastr';
import { DbmainComponent } from './pages/dbmain/dbmain.component';
// import { ImageCropperModule } from 'ng2-img-cropper';
import { DbBlogfulldetailComponent } from './pages/db-blogfulldetail/db-blogfulldetail.component';
import { NgxPaginationModule } from 'ngx-pagination';
import { DbhelpComponent } from './pages/dbhelp/dbhelp.component';
import { DbcontactformComponent } from './shared/dbcontactform/dbcontactform.component';
import { DbEhrComponent } from './pages/db-ehr/db-ehr.component';
import { DbViewMyPageComponent } from './pages/db-view-my-page/db-view-my-page.component';
import { AgmCoreModule } from '@agm/core';
import { DbDialogComponent } from './pages/db-dialog/db-dialog.component';
import { DbAnnouncementsComponent } from './pages/db-announcements/db-announcements.component';
import { DbInsuranceComponent } from './pages/db-insurance/db-insurance.component';
import { DbstaticpageComponent } from './pages/dbstaticpage/dbstaticpage.component';
import { NgxCarouselModule } from 'ngx-carousel';
import { SharedModuleModule } from '../../SharedModule/shared-module/shared-module.module';
//import { DialogContentExample } from '../../components/Dialog/Dialog.Component';
import { TextMaskModule } from 'angular2-text-mask';
import { FroalaEditorModule, FroalaViewModule } from 'angular-froala-wysiwyg';
import { ImageCropperModule } from 'ngx-image-cropper';
import { DbFinancesComponent } from './pages/db-finances/db-finances.component';
import { MatIconModule } from '@angular/material/icon';
import { DbuploadpdfComponent } from './pages/dbuploadpdf/dbuploadpdf.component';
import { NgMultiSelectDropDownModule } from 'ng-multiselect-dropdown';
import { MusdashboardComponent } from './MUS/musdashboard/musdashboard.component';
import { MatTableModule } from '@angular/material/table';
import { CreatenewsiteComponent } from './MUS/createnewsite/createnewsite.component';
import { DbusernamepasswordComponent } from './pages/dbusernamepassword/dbusernamepassword.component';
import { ProviderFullAnnouncementsComponent } from './pages/provider-full-announcements/provider-full-announcements.component';
import { DbContractsAndHipaaassurancesComponent } from './pages/db-contracts-and-hipaaassurances/db-contracts-and-hipaaassurances.component';
import { ProviderFullContractsComponent } from './pages/provider-full-contracts/provider-full-contracts.component';
import { ImportantNoteComponent } from '../../mus/Components/important-note/important-note.component';
import { DbBannerbackgroundcolourComponent } from './pages/db-bannerbackgroundcolour/db-bannerbackgroundcolour.component';
import { MccColorPickerModule } from 'material-community-components';
import { BlogHelpComponent } from './pages/blog-help/blog-help.component';
import { SocialmediaComponent } from './pages/socialmedia/socialmedia.component';
import { MembershipagreementsviewComponent } from './pages/membershipagreementsview/membershipagreementsview.component';
@NgModule({
  imports: [
    CommonModule,
    DbmoduleRoutingModule,
    MatButtonModule,
    MatInputModule,
    MatSelectModule,
    MatIconModule,
    FormsModule,
    ReactiveFormsModule,
    /*MatProgressSpinnerModule,*/
    Ng4LoadingSpinnerModule,
    ImageCropperModule,
    Ng4LoadingSpinnerModule,  
    NgxPaginationModule,
    MatCheckboxModule,
    NgxCarouselModule,
    SharedModuleModule,
    TextMaskModule,
    FroalaEditorModule.forRoot(),
    FroalaViewModule.forRoot(),
    AgmCoreModule.forRoot({
      apiKey: 'AIzaSyDp_LpEaWGhVX4PTp27wXOtOwBkntmNPzU',
      libraries: ["places"]
    }),
    MatDialogModule,
    NgMultiSelectDropDownModule.forRoot(),
    MatDialogModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatExpansionModule,
    MccColorPickerModule.forRoot({
      used_colors: ['#000000', '#FFF555']
    }),
    //  ToastrModule.forRoot()s
  ],
  exports: [DbDialogComponent],

 declarations: [DbheaderComponent, DbfooterComponent, DbsidebarComponent, DbbasicinfoComponent, DbmoduleComponent, DbblogarticleComponent, DbAppointmentComponent, DbAddressComponent, DbPhotoVideoComponent, DbEducationComponent, DbProblemSkillInsuranceComponent, DbAvailUrgencyComponent, DbResetPasswordComponent, DbmainComponent, DbhelpComponent, DbcontactformComponent, DbBlogfulldetailComponent, DbEhrComponent, DbViewMyPageComponent, DbDialogComponent, DbAnnouncementsComponent, DbInsuranceComponent, DbstaticpageComponent, DbFinancesComponent, DbuploadpdfComponent, DbusernamepasswordComponent, MusdashboardComponent, CreatenewsiteComponent, ProviderFullAnnouncementsComponent, DbContractsAndHipaaassurancesComponent, ProviderFullContractsComponent, ImportantNoteComponent, DbBannerbackgroundcolourComponent, BlogHelpComponent, SocialmediaComponent, MembershipagreementsviewComponent],
  providers: [
    { provide: MatDialogRef, useValue: { close: (dialogResult: any) => { } } },
    { provide: MAT_DIALOG_DATA, useValue: [] },
  ],
  entryComponents: [
    CreatenewsiteComponent,
    ImportantNoteComponent
  ],
})
export class DbmoduleModule { }
