import { Routes, RouterModule } from "@angular/router";
import { MusComponent } from "./mus.component";
import { NgModule } from "@angular/core";
import { MusdashboardComponent } from "./Components/musdashboard/musdashboard.component";
import { MusblogComponent } from "./Components/musblog/musblog.component";
import { UploadphotovideoComponent } from "./Components/uploadphotovideo/uploadphotovideo.component";
import { BasicContentComponent } from "./Components/basic-content/basic-content.component";
import { ReadmoreblogComponent } from "./Components/readmoreblog/readmoreblog.component";
import { UploadpdfComponent } from "./Components/uploadpdf/uploadpdf.component";
import { UploadheaderimageComponent } from "./Components/uploadheaderimage/uploadheaderimage.component";
import { ReadmorecontentComponent } from "./Components/readmorecontent/readmorecontent.component";
import { ViewpageComponent } from "./Components/viewpage/viewpage.component";
import { HeadercontentComponent } from "./Components/headercontent/headercontent.component";
import { SeemorevideosComponent } from "./Components/seemorevideos/seemorevideos.component";
import { SeemoredocumentComponent } from "./Components/seemoredocument/seemoredocument.component";
import { PagebackgroundcolorComponent } from "./Components/pagebackgroundcolor/pagebackgroundcolor.component";
import { MushelpComponent } from "./Components/mushelp/mushelp.component";
import { SeodetailsComponent } from "./Components/seodetails/seodetails.component";

const routes: Routes = [
    {
        path: '', component: MusComponent,
        children: [
            { path: 'musdasbhoard', component: MusdashboardComponent },
            { path: 'musdasbhoard/:id', component: MusdashboardComponent },
            { path: 'musblog', component: MusblogComponent },
            { path: 'uploadphotovideo', component: UploadphotovideoComponent },
            { path: 'basic-content', component: BasicContentComponent },
            { path: 'readmoreblog', component: ReadmoreblogComponent },
            { path: 'uploadpdf', component: UploadpdfComponent },
            { path: 'uploadheaderimage', component: UploadheaderimageComponent },
            // { path: 'readmorecontent/:Id', component: ReadmorecontentComponent },
            { path: 'readmorecontent/:Id/:Title', component: ReadmorecontentComponent },
            { path: 'viewpage', component: ViewpageComponent },
            { path: 'headercontent', component: HeadercontentComponent },
            { path: 'seemorevideos', component: SeemorevideosComponent },
            { path: 'seemoredocument', component: SeemoredocumentComponent },
            { path: 'pagebackgroundcolor', component: PagebackgroundcolorComponent },
            {path: 'mushelp', component: MushelpComponent},
            {path: 'seodetails', component: SeodetailsComponent}

        ],
    }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class MusRoutingModule { }
