
import { NgModule, ModuleWithProviders } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { SuperadminComponent } from './superadmin.component';
import { SuperadminheaderComponent } from './shared/superadminheader/superadminheader.component';
import { SuperadminfooterComponent } from './shared/superadminfooter/superadminfooter.component';
import { SuperadminsidebarComponent } from './shared/superadminsidebar/superadminsidebar.component';
import { SuperadmindashboardComponent } from './pages/superadmindashboard/superadmindashboard.component';
import { AddadminstratorComponent } from './pages/addadminstrator/addadminstrator.component';
import { AdmineditprofileComponent } from './pages/admineditprofile/admineditprofile.component';
import { AdminregisterComponent } from './pages/adminregister/adminregister.component';


export const routes: Routes = [
 	{path: '', component: SuperadminComponent, 
    children: [
        { path: 'superadminheader', component: SuperadminheaderComponent },
		{ path: 'superadminfooter', component: SuperadminfooterComponent },
		{ path: 'superadminsidebar', component: SuperadminsidebarComponent },
		{ path: 'superadmindashboard', component: SuperadmindashboardComponent },
		{ path: 'addadminstrator', component: AddadminstratorComponent },
		{ path: 'admineditprofile', component: AdmineditprofileComponent },
		{ path: 'adminregister', component: AdminregisterComponent }


		],
	}
];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SuperadminRoutingModule { }








