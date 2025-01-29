import { Component, OnInit } from '@angular/core';
import { AppSettingsService } from '../../../../Services/App-settings.Service';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { ToastrService } from 'ngx-toastr';
import { ProviderService } from '../../../../Services/Provider.Service';

@Component({
  selector: 'app-membershipagreementsview',
  templateUrl: './membershipagreementsview.component.html',
  styleUrls: ['./membershipagreementsview.component.scss']
})
export class MembershipagreementsviewComponent implements OnInit {

  Pdflist: any = [];
  constructor(private setting: AppSettingsService, private spinnerService: Ng4LoadingSpinnerService, private toasterService: ToastrService, private providerService: ProviderService) {
    this.spinnerService.show();
    this.GetMembershipAgreementsPdf();
  }

  ngOnInit() {
  }

  GetMembershipAgreementsPdf() {
    this.providerService.GetMembershipAgreementsPdf(this.setting.getBaseUrl() + 'StaticPages/GetMembershipAgreementsPdf').subscribe(response => {
      this.Pdflist = [];
      response.data.MembershipAgreementsPdflist.forEach(element => {
        this.Pdflist.push({ PdfName: element.PdfName, PdfPath: element.PdfPath, PdfId: element.PdfID });
      });
      this.spinnerService.hide();
    });
  }

}
