import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgModule } from '@angular/core';
import { MatButtonModule, MatInputModule, MatNativeDateModule } from '@angular/material';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { NgwWowModule } from 'ngx-wow';
import { NgxCarouselModule } from 'ngx-carousel';
import { MatAutocompleteModule } from '@angular/material';
import { AppSettingsService } from './Services/App-settings.Service';
import { ConsumerService } from './Services/ConsumerService';
import { CommonService } from './Services/CommonService';
import { AuthenticationService } from './Services/Authentication.Service';
import { HttpModule } from '@angular/http';
import 'hammerjs';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './components/header/header.component';
import { HomeComponent } from './pages/home/home.component';
import { FooterComponent } from './components/footer/footer.component';
import { ContactformComponent } from './components/contactform/contactform.component';
import { SearchresultComponent } from './pages/searchresult/searchresult.component';
import { ProviderinfoComponent } from './pages/providerinfo/providerinfo.component';
import { HttpClient } from '@angular/common/http';
import { HttpClientModule } from '@angular/common/http';
import { ProheaderComponent } from './Provider/components/proheader/proheader.component';
import { ProfooterComponent } from './Provider/components/profooter/profooter.component';
import { ProviderhomeComponent } from './Provider/pages/providerhome/providerhome.component';
import { ProsignupComponent } from './Provider/pages/prosignup/prosignup.component';
import { MatSelectModule } from '@angular/material/select';
import { MatDialogModule } from '@angular/material/dialog';
// import { DialogContentExample } from '../app/components/Dialog/Dialog.Component';
import { Ng2ScrollableModule } from 'ng2-scrollable';
import { BlogdetailComponent } from './Provider/pages/blogdetail/blogdetail.component';
import { NgxPaginationModule } from 'ngx-pagination';
import { AgmCoreModule } from '@agm/core';
import { MatStepperModule } from '@angular/material/stepper';
import { AuthGuard } from './Gaurd/Auth.Gaurd';
import { BookAppointmentComponent } from './pages/book-appointment/book-appointment.component';
// import { DbmoduleComponent } from './Provider/dbmodule/dbmodule.component';
import { ProviderService } from './Services/Provider.Service';
import { AlertService } from './Services/Alert.Service';
/*import { AdminComponent } from './admin/admin.component';*/
import { Ng4LoadingSpinnerModule } from 'ng4-loading-spinner';
import { RegDialogComponent } from './components/Dialog/RegDialog/RegDialog.Component';
import { MatDatepickerModule } from '@angular/material/datepicker';
// import { ImageCropperModule } from 'ng2-img-cropper';
import { MatIconModule } from '@angular/material/icon';
import { BlogsListComponent } from './pages/blogs-list/blogs-list.component';
import { BlogFullDetailComponent } from './pages/blog-full-detail/blog-full-detail.component';
import { ForgetPasswordComponent } from './Provider/pages/forget-password/forget-password.component';
import { TextMaskModule } from 'angular2-text-mask';
import { ScreeningComponent } from './pages/screening/screening.component';
import { ToastrModule } from 'ngx-toastr';
import { StaticPageComponent } from './Provider/pages/static-page/static-page.component';
import { ConsumerStaticpageComponent } from './pages/consumer-staticpage/consumer-staticpage.component';
import { MatTooltipModule } from '@angular/material/tooltip';
// import { LargeDialogComponent } from './components/Dialog/large-dialog/large-dialog.component';
import { AdminService } from './Services/AdminService';
import { ValidateFormComponent } from './components/Dialog/validate-form/validate-form.component';
//import { SendToFriendDialogComponent } from './components/Dialog/send-to-friend-dialog/send-to-friend-dialog.component';
import { CustomValidationService } from './Services/custom-validation.service';
import { FeaturedfulldetailsComponent } from './pages/featuredfulldetails/featuredfulldetails.component';
import { CarsouelFullInformationComponent } from './Provider/pages/carsouel-full-information/carsouel-full-information.component';
import { SharedModuleModule } from './SharedModule/shared-module/shared-module.module';
import { SearchresultnewComponent } from './pages/searchresultnew/searchresultnew.component';
// import { SharedModuleComponent } from './SharedModule/shared-module/shared-module.component';
import { ImageCropperModule } from 'ngx-image-cropper';
import { FroalaEditorModule, FroalaViewModule } from 'angular-froala-wysiwyg';
import { SafeHtmlPipe } from './PIpe/safe-html.pipe';
import { AnonymousQuestionnaireComponent } from './pages/anonymous-questionnaire/anonymous-questionnaire.component';
//import { PipeTransformComponent } from './components/pipe-transform/pipe-transform.component';
import { PasswordStrengthBarModule } from 'ng2-password-strength-bar';
import { PaymentRedirectionComponent } from './pages/payment-redirection/payment-redirection.component';
import { PaymentRedirectionSuccessComponent } from './pages/payment-redirection-success/payment-redirection-success.component';
import { SimplyBookAppointmentComponent } from './pages/simply-book-appointment/simply-book-appointment.component';
import { SignupPopupComponent } from './components/signup-popup/signup-popup.component';
import { EditPdfnameComponent } from './components/edit-pdfname/edit-pdfname.component';
import { MushomeComponent } from './pages/mushome/mushome.component';
import { MusreadmorecontentComponent } from './pages/musreadmorecontent/musreadmorecontent.component';
import { MusServiceService } from './mus/services/mus-service.service';
import { MusreadmorevideosComponent } from './pages/musreadmorevideos/musreadmorevideos.component';
import { MusreadmoredocumentComponent } from './pages/musreadmoredocument/musreadmoredocument.component';
import { MusreadmoreblogsComponent } from './pages/musreadmoreblogs/musreadmoreblogs.component';
import { NewSignUpComponent } from './Provider/pages/new-sign-up/new-sign-up.component';
import { MussiteunderconstructionComponent } from './pages/mussiteunderconstruction/mussiteunderconstruction.component';
import { ProviderListingComponent } from './pages/provider-listing/provider-listing.component';
import { ContractsAndHipaaAssurancesLinkComponent } from './Provider/pages/contracts-and-hipaa-assurances-link/contracts-and-hipaa-assurances-link.component';
import { NguCarouselModule } from '@ngu/carousel';
import { GroupListingComponent } from './pages/group-listing/group-listing.component';
import { SeoserviceService } from './Services/seoservice.service';
import { PagenotfoundComponent } from './pages/pagenotfound/pagenotfound.component';

// Import all Froala Editor plugins.
//  import 'froala-editor/js/plugins.pkgd.min.js';

// // Import a single Froala Editor plugin.
// import 'froala-editor/js/plugins/align.min.js';

// // Import a Froala Editor language file.
//  import 'froala-editor/js/languages/de.js';

// // Import a third-party plugin.
//  import 'froala-editor/js/third_party/font_awesome.min';
//  import 'froala-editor/js/third_party/image_tui.min';
//  import 'froala-editor/js/third_party/spell_checker.min';
//  import 'froala-editor/js/third_party/embedly.min';
// import { EmbedVideo } from 'ngx-embed-video';
@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    HomeComponent,
    FooterComponent,
    ContactformComponent,
    SearchresultComponent,
    ProviderinfoComponent,
    ProheaderComponent,
    ProfooterComponent,
    ProviderhomeComponent,
    ProsignupComponent,
    // DialogContentExample,
    BlogdetailComponent,
    BookAppointmentComponent,
    RegDialogComponent,
    BlogsListComponent,
    BlogFullDetailComponent,
    ForgetPasswordComponent,
    ScreeningComponent,
    StaticPageComponent,
    ConsumerStaticpageComponent,
    // LargeDialogComponent,
    ValidateFormComponent,
    //SendToFriendDialogComponent,
    FeaturedfulldetailsComponent,
    CarsouelFullInformationComponent,
    SearchresultnewComponent,
    AnonymousQuestionnaireComponent,
    PaymentRedirectionComponent,
    PaymentRedirectionSuccessComponent,
    SimplyBookAppointmentComponent,
    SignupPopupComponent,
    EditPdfnameComponent,
    MushomeComponent,
    MusreadmorecontentComponent,
    MusreadmorevideosComponent,
    MusreadmoredocumentComponent,
    MusreadmoreblogsComponent,
    NewSignUpComponent,
    MussiteunderconstructionComponent,
    ProviderListingComponent,
    ContractsAndHipaaAssurancesLinkComponent,
    GroupListingComponent,
    PagenotfoundComponent,
 
    //PipeTransformComponent

    /*SuperadminComponent,*/
    //AdminComponent
    // DbmoduleComponent,
  ],
  imports: [
    BrowserModule.withServerTransition({ appId: 'serverApp' }),
    BrowserAnimationsModule,
    NgxCarouselModule,
    AppRoutingModule,
    MatButtonModule,
    MatAutocompleteModule,
    MatInputModule,
    NgwWowModule,
    MatCheckboxModule,
    FormsModule,
    ReactiveFormsModule,
    HttpModule,
    HttpClientModule,
    MatSelectModule,
    MatDialogModule,
    NgxPaginationModule,
    MatTooltipModule,
    AgmCoreModule.forRoot({
      apiKey: 'AIzaSyDp_LpEaWGhVX4PTp27wXOtOwBkntmNPzU',
      libraries: ["places"]
    }),
    MatStepperModule,
    Ng4LoadingSpinnerModule.forRoot(),
    MatDatepickerModule,
    MatNativeDateModule,
    ImageCropperModule,
    MatIconModule,
    TextMaskModule,
    ToastrModule.forRoot(),
    SharedModuleModule,
    FroalaEditorModule.forRoot(),
    FroalaViewModule.forRoot(),
    PasswordStrengthBarModule,
    NguCarouselModule,
    
    //HttpClientModule, EmbedVideo.forRoot()
  ],
  providers: [
    HttpClient,
    AppSettingsService,
    ConsumerService,
    CommonService,
    AuthenticationService,
    AuthGuard,
    ProviderService,
    AlertService,
    AdminService,
    CustomValidationService,
    MusServiceService,
    SeoserviceService
  ], 
  entryComponents: [
    EditPdfnameComponent
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }


