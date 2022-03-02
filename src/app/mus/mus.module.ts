import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MusComponent } from './mus.component';
import { SidebarComponent } from './shared/sidebar/sidebar.component';
import { HeaderComponent } from './shared/header/header.component';
import { FooterComponent } from './shared/footer/footer.component';
import { MusRoutingModule } from './mus-routing.module';
import { MusdashboardComponent } from './Components/musdashboard/musdashboard.component';
import { MusblogComponent } from './Components/musblog/musblog.component';
import { DbDialogComponent } from '../Provider/dbmodule/pages/db-dialog/db-dialog.component';
import { MatButtonModule, MatInputModule, MatSelectModule, MatIconModule, MatCheckboxModule, MatDialogModule, MatTableModule, MatPaginatorModule, MatSortModule, MatExpansionModule } from '@angular/material';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Ng4LoadingSpinnerModule } from 'ng4-loading-spinner';
import { ImageCropperModule } from 'ngx-image-cropper';
import { NgxPaginationModule } from 'ngx-pagination';
import { NgxCarouselModule } from 'ngx-carousel';
import { SharedModuleModule } from '../SharedModule/shared-module/shared-module.module';
import { TextMaskModule } from 'angular2-text-mask';
import { FroalaEditorModule, FroalaViewModule } from 'angular-froala-wysiwyg';
import { AgmCoreModule } from '@agm/core';
import { MusServiceService } from './services/mus-service.service';
import { UploadphotovideoComponent } from './Components/uploadphotovideo/uploadphotovideo.component';
import { BasicContentComponent } from './Components/basic-content/basic-content.component';
import { ReadmoreblogComponent } from './Components/readmoreblog/readmoreblog.component';
import { UploadpdfComponent } from './Components/uploadpdf/uploadpdf.component';
import { UploadheaderimageComponent } from './Components/uploadheaderimage/uploadheaderimage.component';
import { EditpdfnameComponent } from './Components/editpdfname/editpdfname.component';
import { ReadmorecontentComponent } from './Components/readmorecontent/readmorecontent.component';
import { DragulaModule } from 'ng2-dragula';
import { ViewpageComponent } from './Components/viewpage/viewpage.component';
import { HeadercontentComponent } from './Components/headercontent/headercontent.component';
import { SeemorevideosComponent } from './Components/seemorevideos/seemorevideos.component';
import { SeemoredocumentComponent } from './Components/seemoredocument/seemoredocument.component';
import { PagebackgroundcolorComponent } from './Components/pagebackgroundcolor/pagebackgroundcolor.component';
import { MccColorPickerModule } from 'material-community-components';
import {MatRadioModule} from '@angular/material/radio';
import {MatSlideToggleModule} from '@angular/material/slide-toggle';
import { MushelpComponent } from './Components/mushelp/mushelp.component';
import { ImportantNoteComponent } from './Components/important-note/important-note.component';
import { SeodetailsComponent } from './Components/seodetails/seodetails.component';

@NgModule({
  imports: [
    CommonModule,
    MusRoutingModule,
    MatButtonModule,
    MatInputModule,
    MatSelectModule,
    MatIconModule,
    FormsModule,
    ReactiveFormsModule,
    /*MatProgressSpinnerModule,*/
    Ng4LoadingSpinnerModule,
    ImageCropperModule,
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
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatExpansionModule,
    MatRadioModule,
    MatSlideToggleModule,
    MccColorPickerModule.forRoot({
      used_colors: ['#000000', '#FFF555']
    }),
    DragulaModule.forRoot()
  ],
  //exports: [DbDialogComponent],
  declarations: [
    MusComponent,
    SidebarComponent,
    HeaderComponent,
    FooterComponent,
    MusdashboardComponent,
    MusblogComponent,
    UploadphotovideoComponent,
    BasicContentComponent,
    ReadmoreblogComponent,
    UploadpdfComponent,
    UploadheaderimageComponent,
    EditpdfnameComponent,
    ReadmorecontentComponent,
    ViewpageComponent,
    HeadercontentComponent,
    SeemorevideosComponent,
    SeemoredocumentComponent,
    PagebackgroundcolorComponent,
    MushelpComponent,
    SeodetailsComponent,
    //DbDialogComponent
  ],
  providers: [
    MusServiceService
  ],
  entryComponents: [
    EditpdfnameComponent
  ],
})
export class MusModule { }
