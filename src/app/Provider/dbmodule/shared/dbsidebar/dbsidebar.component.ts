import { Component, OnInit } from '@angular/core';
import { Script } from 'vm';
import { Router, ActivatedRoute } from '@angular/router';
import { ProviderService } from '../../../../Services/Provider.Service';
import { AppSettingsService } from '../../../../Services/App-settings.Service';
@Component({
  selector: 'app-dbsidebar',
  templateUrl: './dbsidebar.component.html',
  styleUrls: ['./dbsidebar.component.scss']
})
export class DbsidebarComponent implements OnInit {

  isMusLink = false;
  PdfPath: string;
  isPdfPathDis = false;
  constructor(private router: Router, private providerService: ProviderService, private setting: AppSettingsService) {
    this.GetMembershipAgreementsPdf();
  }

  ngOnInit() {
    this.GetMusFlag();
  }
  remainopen(e) {
    e.stopPropagation();
  }
  OpenHelpPage(PageContent) {
    localStorage.setItem('PageContent', PageContent);
    this.router.navigate(['/dbmodule/dbhelp']);
  }

  musdashboard() {
    this.router.navigate(['/dbmodule/musdashboard']);
  }

  GetMusFlag() {
    this.providerService.GetMusFlag(this.setting.getBaseUrl() + 'GetMusFlag?ProviderId=' + localStorage.getItem("providerUserId")).subscribe(response => {
      this.isMusLink = response.responseData.isMusLink;
    });
  }

  openEHRLink() {
    window.open('https://lightq.co/Login/Login', '_blank');
  }

  GetMembershipAgreementsPdf() {
    this.providerService.GetMembershipAgreementsPdf(this.setting.getBaseUrl() + 'StaticPages/GetMembershipAgreementsPdf').subscribe(response => {
      if (response.data.MembershipAgreementsPdflist.length > 0) {
        this.isPdfPathDis = true;
        this.PdfPath = response.data.MembershipAgreementsPdflist[0].PdfPath;
      } else {
        this.isPdfPathDis = false;
      }
    });
  }

}
