import { NgModule, ModuleWithProviders } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { AdminComponent } from './admin.component';
import { AdminheaderComponent } from './shared/adminheader/adminheader.component';
import { AdminfooterComponent } from './shared/adminfooter/adminfooter.component';
import { AdminsidebarComponent } from './shared/adminsidebar/adminsidebar.component';
import { ManageuserComponent } from './pages/manageuser/manageuser.component';
import { ManagetagsComponent } from './pages/managetags/managetags.component';
import { PaymenttransactionsComponent } from './pages/paymenttransactions/paymenttransactions.component';
import { AdminmembershipplanComponent } from './pages/adminmembershipplan/adminmembershipplan.component';
import { AdminblogComponent } from './pages/adminblog/adminblog.component';
import { AdmindashboardComponent } from './pages/admindashboard/admindashboard.component';
import { UploadDocumentComponent } from './pages/upload-document/upload-document.component';
import { ProvidercarouselComponent } from './pages/providercarousel/providercarousel.component';
import { AddnewuserComponent } from './pages/addnewuser/addnewuser.component';
import { InActiveBlogsComponent } from './pages/in-active-blogs/in-active-blogs.component';
import { AddmembershipplanComponent } from './pages/addmembershipplan/addmembershipplan.component';
import { AdminannoucementsComponent } from './pages/adminannoucements/adminannoucements.component';
import { AdminfeaturedtherapistComponent } from './pages/adminfeaturedtherapist/adminfeaturedtherapist.component';
import { AdminFullBlogComponent } from './pages/admin-full-blog/admin-full-blog.component';
import { BulkUploadUsersComponent } from './pages/bulk-upload-users/bulk-upload-users.component';
import { InactiveusersComponent } from './pages/inactiveusers/inactiveusers.component';
import { ListservComponent } from './pages/listserv/listserv.component';
import{ChangeProviderPasswordComponent} from './pages/change-provider-password/change-provider-password.component';
import{AppointmentCodeInjectionComponent} from './pages/appointment-code-injection/appointment-code-injection.component';
import { AdminFullAnnouncementsComponent } from './pages/admin-full-announcements/admin-full-announcements.component';
import { AddStripeCouponsComponent } from './pages/add-stripe-coupons/add-stripe-coupons.component';
import { AdminGroupsandLinkComponent } from './pages/admin-groupsand-link/admin-groupsand-link.component';
import { MembershipagreementsComponent } from './pages/membershipagreements/membershipagreements.component';

export const routes: Routes = [
 	{path: '', component: AdminComponent, 
    children: [
        {  path: 'adminheader', component: AdminheaderComponent },
		{ path: 'adminfooter', component: AdminfooterComponent },
		{ path: 'adminsidebar', component: AdminsidebarComponent },
		{ path: 'manageuser', component: ManageuserComponent},
		{ path: 'managetags', component: ManagetagsComponent},
		{ path: 'paymenttransactions', component: PaymenttransactionsComponent},
		{ path: 'adminmembershipplan', component: AdminmembershipplanComponent},
		{ path: 'adminblog', component: AdminblogComponent},
		{ path: 'admindashboard', component: AdmindashboardComponent},
		{ path: 'upload-document', component: UploadDocumentComponent},
		{ path: 'providercarousel', component: ProvidercarouselComponent},
		{ path: 'addnewuser', component: AddnewuserComponent},
		{ path: 'addmembershipplan', component: AddmembershipplanComponent},
		{ path: 'InActiveBlogs', component: InActiveBlogsComponent},
		{ path: 'adminannoucements', component: AdminannoucementsComponent},
		{ path: 'adminfeaturedtherapist', component: AdminfeaturedtherapistComponent},
		{ path: 'AdminFullBlog', component: AdminFullBlogComponent},
		// { path: 'AdminFullBlog/:BlogId', component: AdminFullBlogComponent},
		{ path: 'BulkUploadUser', component: BulkUploadUsersComponent},
		{ path: 'Inactiveusers', component: InactiveusersComponent},
		{ path: 'Listserv', component:ListservComponent},
		{path:'ChangeProviderPassword',component:ChangeProviderPasswordComponent},
		{path:'AppointmentCodeInjection',component:AppointmentCodeInjectionComponent},
		{path:'AdminFullAnnouncements',component:AdminFullAnnouncementsComponent},
		{path:'AddStripeCoupons',component:AddStripeCouponsComponent},
		{path:'AdminGroupsandLink',component:AdminGroupsandLinkComponent},
		{path:'membershipagreements',component:MembershipagreementsComponent}
		],
	}
];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }








