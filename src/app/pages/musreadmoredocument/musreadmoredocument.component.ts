import { Component, OnInit } from '@angular/core';
import { MusServiceService } from '../../mus/services/mus-service.service';
import { Router, ActivatedRoute } from '@angular/router';
import { AppSettingsService } from '../../Services/App-settings.Service';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';

@Component({
  selector: 'app-musreadmoredocument',
  templateUrl: './musreadmoredocument.component.html',
  styleUrls: ['./musreadmoredocument.component.scss']
})
export class MusreadmoredocumentComponent implements OnInit {

  musSiteId: string;
  Pdflist: any = [];
  showContent = false;
  backgroundColor: string;
  constructor(private route: ActivatedRoute, private musService: MusServiceService, private router: Router, private setting: AppSettingsService, private spinnerService: Ng4LoadingSpinnerService) {
    this.route.params.subscribe(params => {
      this.musSiteId = params['SiteId'];
    });
  }

  ngOnInit() {
    this.spinnerService.show();
    this.GetPdfList();
    this.backgroundColor =  localStorage.getItem('backgroundColor');
  }

  GetPdfList() {
    this.musService.GetPdfList(this.setting.getBaseUrl() + 'MUS/GetPdfList?musSiteId=' + this.musSiteId).subscribe(response => {
      
      this.showContent = true;
      response.responseData.forEach(element => {
        this.Pdflist.push({ PdfId: element.PdfId, PdfName: element.PdfName, PdfPath: element.PdfPath, isNew: false });
      });
      this.spinnerService.hide();
    });
  }

  onBackClick() {
    // this.router.navigate(['/mushome'], );
    this.router.navigate(['/'], );
  }

}
