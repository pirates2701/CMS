import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { HomeComponent } from './pages/home/home.component';
import { FooterComponent } from './components/footer/footer.component';
import { ContactformComponent } from './components/contactform/contactform.component';
import { SearchresultComponent } from './pages/searchresult/searchresult.component';
import { ProviderinfoComponent } from './pages/providerinfo/providerinfo.component';
import { ProheaderComponent } from './Provider/components/proheader/proheader.component';
import { ProfooterComponent } from './Provider/components/profooter/profooter.component';
import { ProviderhomeComponent } from './Provider/pages/providerhome/providerhome.component';
import { ProsignupComponent } from './Provider/pages/prosignup/prosignup.component';
import { BlogdetailComponent } from './Provider/pages/blogdetail/blogdetail.component';
import { BookAppointmentComponent } from './pages/book-appointment/book-appointment.component';
import { AuthGuard } from './Gaurd/Auth.Gaurd';
import { BlogsListComponent } from './pages/blogs-list/blogs-list.component';
import { BlogFullDetailComponent } from './pages/blog-full-detail/blog-full-detail.component';
import { ForgetPasswordComponent } from './Provider/pages/forget-password/forget-password.component';
import { ScreeningComponent } from './pages/screening/screening.component';
import { StaticPageComponent } from './Provider/pages/static-page/static-page.component';
import { ConsumerStaticpageComponent } from './pages/consumer-staticpage/consumer-staticpage.component';
import { FeaturedfulldetailsComponent } from './pages/featuredfulldetails/featuredfulldetails.component';
import { CarsouelFullInformationComponent } from './Provider/pages/carsouel-full-information/carsouel-full-information.component';
import { SearchresultnewComponent } from './pages/searchresultnew/searchresultnew.component';
// import {DbmoduleModule} from './Provider/dbmodule/dbmodule.module'
import { AnonymousQuestionnaireComponent } from './pages/anonymous-questionnaire/anonymous-questionnaire.component';
import { PaymentRedirectionComponent } from './pages/payment-redirection/payment-redirection.component';
import { PaymentRedirectionSuccessComponent } from './pages/payment-redirection-success/payment-redirection-success.component';
import { SimplyBookAppointmentComponent } from './pages/simply-book-appointment/simply-book-appointment.component';
import { MushomeComponent } from './pages/mushome/mushome.component';
import { MusreadmorecontentComponent } from './pages/musreadmorecontent/musreadmorecontent.component';
import { MusreadmorevideosComponent } from './pages/musreadmorevideos/musreadmorevideos.component';
import { MusreadmoredocumentComponent } from './pages/musreadmoredocument/musreadmoredocument.component';
import { MusreadmoreblogsComponent } from './pages/musreadmoreblogs/musreadmoreblogs.component';
import { NewSignUpComponent } from './Provider/pages/new-sign-up/new-sign-up.component';
import { MussiteunderconstructionComponent } from './pages/mussiteunderconstruction/mussiteunderconstruction.component';
import { ProviderListingComponent } from './pages/provider-listing/provider-listing.component';
import { ContractsAndHipaaAssurancesLinkComponent } from './Provider/pages/contracts-and-hipaa-assurances-link/contracts-and-hipaa-assurances-link.component';
import { GroupListingComponent } from './pages/group-listing/group-listing.component';
import { PagenotfoundComponent } from './pages/pagenotfound/pagenotfound.component';
import { LegislatorsenthistoryComponent } from './pages/legislatorsenthistory/legislatorsenthistory.component';
const routes: Routes = [

    // {path: '', component: MushomeComponent},//Uncomment for MUS
    // { path: 'mushome', component: MushomeComponent },
    { path: '', component: HomeComponent },//Comment for MUS
    { path: 'home', component: HomeComponent },
    { path: 'header', component: HeaderComponent },
    { path: 'footer', component: FooterComponent },
    { path: 'contactform', component: ContactformComponent },
    { path: 'searchresult', component: SearchresultComponent },
    { path: 'providerinfo', component: ProviderinfoComponent },
    { path: 'searchresult/:pTypeCode/:pMasterCode/:iTypeCode/:iMasterCode', component: SearchresultComponent },
    { path: 'proheader', component: ProheaderComponent },
    { path: 'profooter', component: ProfooterComponent },
    { path: 'providerhome', component: ProviderhomeComponent },
    { path: 'prosignup', component: ProsignupComponent },
    { path: 'blogdetail', component: BlogdetailComponent },
    { path: 'bookappointment', component: BookAppointmentComponent },
    { path: 'bloglist', component: BlogsListComponent },
    { path: 'forgetpassword/:userid', component: ForgetPasswordComponent },
    { path: 'blogfulldetail', component: BlogFullDetailComponent },
    { path: 'blogfulldetail/:BlogId', component: BlogFullDetailComponent },
    { path: 'blogfulldetail/:BlogId/:Title', component: BlogFullDetailComponent },
    { path: 'featuredfulldetails', component: FeaturedfulldetailsComponent },
    { path: 'CarouslFullInfo', component: CarsouelFullInformationComponent },
    { path: 'bloglist/:Id', component: BlogsListComponent },
    { path: 'blogdetail/:BlogId', component: BlogdetailComponent },
    { path: 'blogdetail/:BlogId/:Title', component: BlogFullDetailComponent },
    { path: 'searchresultnew', component: SearchresultnewComponent },
    { path: 'providerinfo/:Id', component: ProviderinfoComponent },
    { path: 'featuredtheapist', component: HomeComponent },
    { path: 'mainhome', component: HomeComponent },
    { path: 'screeningandoutcomes', component: HomeComponent },
    { path: 'BookInitialappointment', component: HomeComponent },
    { path: 'ManageAppointments', component: HomeComponent },
    { path: 'featuredtheapist', component: HomeComponent },
    // {path: 'musreadmorecontent/:Id/:Title', component: MusreadmorecontentComponent},
    { path: 'content/:Id/:Title', component: MusreadmorecontentComponent },
    { path: 'musreadmorevideos/:SiteId', component: MusreadmorevideosComponent },
    { path: 'musreadmoredocument/:SiteId', component: MusreadmoredocumentComponent },
    { path: 'musreadmoreblogs', component: MusreadmoreblogsComponent },
    { path: 'mussiteunderconstruction', component: MussiteunderconstructionComponent },
    { path: 'newsignup', component: NewSignUpComponent },
    { path: 'providerlisting', component: ProviderListingComponent },
    { path: 'SendArticlesToLegislator', component: LegislatorsenthistoryComponent },
    { path: 'featuredfulldetails/:Id/:Title', component: FeaturedfulldetailsComponent },
    {
        path: 'dbmodule',
        loadChildren: './Provider/dbmodule/dbmodule.module#DbmoduleModule',
        canActivate: [AuthGuard]
    },

    /*{
        path: 'admin',
        loadChildren: './admin/admin.module#AdminModule',*/
    /*canActivate: [AuthGuard]*/

    {
        path: 'admin',
        loadChildren: './admin/admin.module#AdminModule',
        canActivate: [AuthGuard]
    },
    {
        path: 'superadmin',
        loadChildren: './superadmin/superadmin.module#SuperadminModule',
        canActivate: [AuthGuard]
    },
    /**/
    { path: 'Screening', component: ScreeningComponent },
    { path: 'StaticPage', component: StaticPageComponent },
    { path: 'StaticPage/:PageContent', component: StaticPageComponent },
    { path: 'ConsumerStaticpage', component: ConsumerStaticpageComponent },
    { path: 'ConsumerStaticpage/:PageContent', component: ConsumerStaticpageComponent },
    { path: 'AnonymousQuestionnaire', component: AnonymousQuestionnaireComponent },
    { path: 'AnonymousQuestionnaire/:QuestionnaireName', component: AnonymousQuestionnaireComponent },
    { path: 'PaymentRedirection', component: PaymentRedirectionComponent },
    { path: 'PaymentRedirectionSuccess', component: PaymentRedirectionSuccessComponent },
    { path: 'PaymentRedirection/:token', component: PaymentRedirectionComponent },
    { path: 'PaymentRedirectionSuccess/:token', component: PaymentRedirectionSuccessComponent },
    { path: 'SimplyBookAppointment', component: SimplyBookAppointmentComponent },
    { path: 'ContractsAndHipaaAssurances', component: ContractsAndHipaaAssurancesLinkComponent },
    //{ path: 'ContractsAndHipaaAssurances/:userid',component:ContractsAndHipaaAssurancesLinkComponent},
    { path: 'ContractsAndHipaaAssurances/:pageFlag', component: ContractsAndHipaaAssurancesLinkComponent },
    { path: 'GroupListing', component: GroupListingComponent },
    {
        path: 'mus-module',
        loadChildren: './mus/mus.module#MusModule',
        canActivate: [AuthGuard]
    },
    {
        path: "**",
        component: PagenotfoundComponent
    }
];

@NgModule({
    imports: [RouterModule.forRoot(routes, { onSameUrlNavigation: 'reload' })],
    exports: [RouterModule]
})
export class AppRoutingModule { }
