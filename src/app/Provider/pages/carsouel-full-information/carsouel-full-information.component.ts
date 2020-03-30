import { Component, OnInit } from '@angular/core';
import { AdminService } from '../../../Services/AdminService';
import { AppSettingsService } from '../../../Services/App-settings.Service';
 import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Component({
  selector: 'app-carsouel-full-information',
  templateUrl: './carsouel-full-information.component.html',
  styleUrls: ['./carsouel-full-information.component.scss']
})
export class CarsouelFullInformationComponent implements OnInit {
  ProviderCarouselinfo:any;
  constructor(private AdminService:AdminService,private setting: AppSettingsService) { 
    this.GetCarsouel();
  }

  ngOnInit() {
  }
//   transform(html: string): SafeHtml {
//     return this.domSanitizer.bypassSecurityTrustHtml(html);
//  }
  GetCarsouel()
  {
    let CarouselId=localStorage.getItem('CarouselId');
    this.AdminService.GetProviderCarouselById(this.setting.getBaseUrl() + 'StaticPages/GetProviderCarouselById?CarouselId='+CarouselId).subscribe(response => {
      this.ProviderCarouselinfo=response.data.ProviderCarouselById
      this.ProviderCarouselinfo.PhotoPath=this.setting.getImageUrl() +"/"+this.ProviderCarouselinfo.PhotoPath
  });
}
printpage() {
  let printContents, popupWin;
  printContents = document.getElementById('printinfopage').innerHTML;
  popupWin = window.open('', '_blank', '');
  popupWin.document.open();
  popupWin.document.write(`
        <html>
          <head>
            <title></title>
            <style>
            //........Customized style.......
            </style>
          </head>
      <body onload="window.print();window.close()">${printContents}</body>
        </html>`
  );
  popupWin.document.close();
}
}
