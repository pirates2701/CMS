import { Component, OnInit } from '@angular/core';
import { MusServiceService } from '../../services/mus-service.service';
import { AppSettingsService } from '../../../Services/App-settings.Service';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-seemoredocument',
  templateUrl: './seemoredocument.component.html',
  styleUrls: ['./seemoredocument.component.scss']
})
export class SeemoredocumentComponent implements OnInit {

  Pdflist: any = [];
  constructor(private musService: MusServiceService,
    private router: Router,
    private setting: AppSettingsService,
    private spinnerService: Ng4LoadingSpinnerService, 
    private toastr: ToastrService) { }

  ngOnInit() {
    this.spinnerService.show();
    this.GetPdfList();
  }

  GetPdfList() {
    this.musService.GetPdfList(this.setting.getBaseUrl() + 'MUS/GetPdfList?musSiteId=' + localStorage.getItem('musSiteId')).subscribe(response => {
      response.responseData.forEach(element => {
        this.Pdflist.push({ PdfId: element.PdfId, PdfName: element.PdfName, PdfPath: element.PdfPath, isNew: false });
      });
      this.spinnerService.hide();
    }, error => {
      this.spinnerService.hide();
      this.toastr.error('Something went wrong');
    });
  }

  onBackClick() {
    this.router.navigate(['/mus-module/viewpage']);
  }

}
