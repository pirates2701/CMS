import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgModule } from '@angular/core';
import { MatButtonModule } from '@angular/material';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgxCarouselModule } from 'ngx-carousel';
import { AppSettingsService } from './Services/App-settings.Service';
import { AuthenticationService } from './Services/Authentication.Service';
import { HttpModule } from '@angular/http';
import { AppComponent } from './app.component';
import { HttpClient } from '@angular/common/http';
import { HttpClientModule } from '@angular/common/http';
import { ProviderService } from './Services/Provider.Service';
import { Ng4LoadingSpinnerModule } from 'ng4-loading-spinner';
import { ToastrModule } from 'ngx-toastr';
import { SharedModuleModule } from './SharedModule/shared-module/shared-module.module';
import { MushomeComponent } from './pages/mushome/mushome.component';
import { MusreadmorecontentComponent } from './pages/musreadmorecontent/musreadmorecontent.component';
import { MusServiceService } from './mus/services/mus-service.service';
import { MusreadmorevideosComponent } from './pages/musreadmorevideos/musreadmorevideos.component';
import { MusreadmoredocumentComponent } from './pages/musreadmoredocument/musreadmoredocument.component';
import { MusreadmoreblogsComponent } from './pages/musreadmoreblogs/musreadmoreblogs.component';
import { MussiteunderconstructionComponent } from './pages/mussiteunderconstruction/mussiteunderconstruction.component';
import { SeoserviceService } from './Services/seoservice.service';
import { MushomepageRoutingModule } from './mushomepage-routing.module';

@NgModule({
  declarations: [
    // AppComponent,
    // MushomeComponent,
    // MusreadmorecontentComponent,
    // MusreadmorevideosComponent,
    // MusreadmoredocumentComponent,
    // MusreadmoreblogsComponent,
    // MussiteunderconstructionComponent
  ],
  imports: [
    BrowserAnimationsModule,
    NgxCarouselModule,
    MushomepageRoutingModule,
    MatButtonModule,
    FormsModule,
    ReactiveFormsModule,
    HttpModule,
    HttpClientModule,
    Ng4LoadingSpinnerModule.forRoot(),
    ToastrModule.forRoot(),
    SharedModuleModule,
  ],
  providers: [
    HttpClient,
    AppSettingsService,
    AuthenticationService,
    ProviderService,
    MusServiceService,
    SeoserviceService
  ],
  bootstrap: [AppComponent]
})
export class MushomepageModule { }



