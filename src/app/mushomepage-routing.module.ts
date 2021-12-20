import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { MushomeComponent } from './pages/mushome/mushome.component';
import { MusreadmorecontentComponent } from './pages/musreadmorecontent/musreadmorecontent.component';
import { MusreadmorevideosComponent } from './pages/musreadmorevideos/musreadmorevideos.component';
import { MusreadmoredocumentComponent } from './pages/musreadmoredocument/musreadmoredocument.component';
import { MusreadmoreblogsComponent } from './pages/musreadmoreblogs/musreadmoreblogs.component';
import { MussiteunderconstructionComponent } from './pages/mussiteunderconstruction/mussiteunderconstruction.component';

const routes: Routes = [
    {path: '', component: MushomeComponent},
    { path: 'mushome', component: MushomeComponent },
    { path: 'content/:Id/:Title', component: MusreadmorecontentComponent },
    { path: 'musreadmorevideos/:SiteId', component: MusreadmorevideosComponent },
    { path: 'musreadmoredocument/:SiteId', component: MusreadmoredocumentComponent },
    { path: 'musreadmoreblogs', component: MusreadmoreblogsComponent },
    { path: 'mussiteunderconstruction', component: MussiteunderconstructionComponent },
];

@NgModule({
    imports: [RouterModule.forRoot(routes, { onSameUrlNavigation: 'reload' })],
    exports: [RouterModule]
})
export class MushomepageRoutingModule { }
