import { APP_ID, Component, Inject, PLATFORM_ID } from '@angular/core';
import { Router, NavigationStart, NavigationEnd } from "@angular/router";
import { Title } from '@angular/platform-browser';
import { HttpClient } from '@angular/common/http';
import { isPlatformBrowser } from '@angular/common';

declare var WOW;
declare var $;

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  //title = 'app';
  currentURL: string;
  private _language;

  constructor(private router: Router, private title: Title,
    @Inject(PLATFORM_ID) private platformId: Object,
    @Inject(APP_ID) private appId: string, private _http: HttpClient) {

      const platform = isPlatformBrowser(platformId) ?
      'in the browser' : 'on the server';
    console.log(`Running ${platform} with appId=${appId}`);


    this.router.events.subscribe((evt) => {
      if (evt instanceof NavigationEnd) {
        // trick the Router into believing it's last link wasn't previously loaded
        this.router.navigated = false;
        // if you need to scroll back to top, here is the right place
        window.scrollTo(0, 0);
      }
    });
  }
  ngOnInit() {
    //UnComment for MUS start 
    // this.currentURL = window.location.origin;
    // this.currentURL = this.currentURL.replace('https://', '');
    // this.currentURL = this.currentURL.replace('http://', '');
    // this.currentURL = this.currentURL.replace('https://www.', '');
    // this.currentURL = this.currentURL.replace('http://www.', '');
    // this.currentURL = this.currentURL.replace('www.', '');
    //UnComment for MUS end
    if(this.currentURL!=null)
    {
    this.title.setTitle(this.currentURL.toUpperCase());
    }
    new WOW().init();
  }





}



