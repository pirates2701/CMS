import { NgModule, ModuleWithProviders } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { DbmoduleComponent } from './dbmodule.component';
import { DbheaderComponent } from './shared/dbheader/dbheader.component';
import { DbfooterComponent } from './shared/dbfooter/dbfooter.component';
import { DbsidebarComponent } from './shared/dbsidebar/dbsidebar.component';
import { DbbasicinfoComponent } from './pages/dbbasicinfo/dbbasicinfo.component';
import { DbmembershipplanComponent } from './pages/dbmembershipplan/dbmembershipplan.component';
import { DbblogarticleComponent } from './pages/dbblogarticle/dbblogarticle.component';
import { DbAppointmentComponent } from './pages/db-appointment/db-appointment.component';
import { DbAddressComponent } from './pages/db-address/db-address.component';
import { DbPhotoVideoComponent } from './pages/db-photo-video/db-photo-video.component';
import { DbEducationComponent } from './pages/db-education/db-education.component';
import { DbProblemSkillInsuranceComponent } from './pages/db-problem-skill-insurance/db-problem-skill-insurance.component';
import { DbAvailUrgencyComponent } from './pages/db-avail-urgency/db-avail-urgency.component';
import { DbResetPasswordComponent } from './pages/db-reset-password/db-reset-password.component';
import { DbmainComponent } from './pages/dbmain/dbmain.component';
import { DbBlogfulldetailComponent } from './pages/db-blogfulldetail/db-blogfulldetail.component';
import { DbhelpComponent } from './pages/dbhelp/dbhelp.component';
import { DbcontactformComponent } from './shared/dbcontactform/dbcontactform.component';
import { DbEhrComponent } from './pages/db-ehr/db-ehr.component';
import { DbViewMyPageComponent } from './pages/db-view-my-page/db-view-my-page.component';
import { DbAnnouncementsComponent } from './pages/db-announcements/db-announcements.component';
import { DbInsuranceComponent } from './pages/db-insurance/db-insurance.component';
import { DbstaticpageComponent } from './pages/dbstaticpage/dbstaticpage.component';
import { DbFinancesComponent } from './pages/db-finances/db-finances.component';
import { DbuploadpdfComponent } from './pages/dbuploadpdf/dbuploadpdf.component';
import { MusdashboardComponent } from './MUS/musdashboard/musdashboard.component';
import { CreatenewsiteComponent } from './MUS/createnewsite/createnewsite.component';
import { DbusernamepasswordComponent } from './pages/dbusernamepassword/dbusernamepassword.component';
import { ProviderFullAnnouncementsComponent } from './pages/provider-full-announcements/provider-full-announcements.component';
import { DbContractsAndHipaaassurancesComponent } from './pages/db-contracts-and-hipaaassurances/db-contracts-and-hipaaassurances.component';
import { ProviderFullContractsComponent } from './pages/provider-full-contracts/provider-full-contracts.component';
import { DbBannerbackgroundcolourComponent } from './pages/db-bannerbackgroundcolour/db-bannerbackgroundcolour.component';
import { BlogHelpComponent } from './pages/blog-help/blog-help.component';
import { SocialmediaComponent } from './pages/socialmedia/socialmedia.component';
import { MembershipagreementsviewComponent } from './pages/membershipagreementsview/membershipagreementsview.component';
export const routes: Routes = [
	{
		path: '', component: DbmoduleComponent,
		children: [
			{ path: 'dbheader', component: DbheaderComponent },
			{ path: 'dbfooter', component: DbfooterComponent },
			{ path: 'dbsidebar', component: DbsidebarComponent },
			{ path: 'dbbasicinfo', component: DbbasicinfoComponent },
			{ path: 'dbmembershipplan', component: DbmembershipplanComponent },
			{ path: 'dbblogarticle', component: DbblogarticleComponent },
			{ path: 'dbAppointment', component: DbAppointmentComponent },
			{ path: 'dbAddress', component: DbAddressComponent },
			{ path: 'dbPhotoVideo', component: DbPhotoVideoComponent },
			{ path: 'dbEducation', component: DbEducationComponent },
			{ path: 'dbProblemSkillInsurance', component: DbProblemSkillInsuranceComponent },
			{ path: 'dbAvailUrgency', component: DbAvailUrgencyComponent },
			{ path: 'dbResetPassword', component: DbResetPasswordComponent },
			{ path: 'dbmain', component: DbmainComponent },
			{ path: 'dbhelp', component: DbhelpComponent },
			{ path: 'dbblogfulldetail', component: DbBlogfulldetailComponent },
			{ path: 'dbcontactform', component: DbcontactformComponent },
			{ path: 'dbehr', component: DbEhrComponent },
			{ path: 'dbviewmypage', component: DbViewMyPageComponent },
			{ path: 'dbannouncement', component: DbAnnouncementsComponent },
			{ path: 'dbinsurance', component: DbInsuranceComponent },
			{ path: 'dbstatic', component: DbstaticpageComponent },
			{ path: 'dbannouncements', component: DbAnnouncementsComponent },
			{ path: 'dbFinances', component: DbFinancesComponent },
			{ path: 'dbuploadpdf', component: DbuploadpdfComponent },
			{ path: 'musdashboard', component: MusdashboardComponent },
			{ path: 'dbusernamepassword', component: DbusernamepasswordComponent },
			{ path: 'ProviderFullAnnouncements', component: ProviderFullAnnouncementsComponent },
			{ path: 'DbContractsAndHipaaassurances', component: DbContractsAndHipaaassurancesComponent },
			{ path: 'ProviderFullContracts', component: ProviderFullContractsComponent },
			{ path: 'dbbannerbackgroundcolour', component: DbBannerbackgroundcolourComponent },
			{ path: 'bloghelp', component: BlogHelpComponent },
			{ path: 'socialmedia', component: SocialmediaComponent},
			{path: 'membershipagreementslist', component:MembershipagreementsviewComponent}
		],
	}
];

@NgModule({
	imports: [RouterModule.forChild(routes)],
	exports: [RouterModule]
})

//export const routing: ModuleWithProviders = RouterModule.forRoot(routes);

export class DbmoduleRoutingModule { }
