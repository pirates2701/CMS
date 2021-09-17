import { Component, OnInit, ViewChild } from '@angular/core';
//import { scrollTo } from 'ng2-utils';
import { DialogContentExample } from '../Dialog/Dialog.Component';
import { HomeComponent } from '../../pages/home/home.component';
import { Router, ActivatedRoute } from '@angular/router';
import { settings } from 'cluster';
import { LargeDialogComponent } from '../Dialog/large-dialog/large-dialog.component';
import { ExtralargeDialogComponent } from '../Dialog/extralarge-dialog/extralarge-dialog.component';
import { AdminService } from '../../Services/AdminService';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { SeoserviceService } from '../../Services/seoservice.service';

declare var $;

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  @ViewChild('extralargeDiagTemplate') ExtralargeDialog: ExtralargeDialogComponent;
  // @ViewChild('extralargeDiagTemplate') ExtralargeDialog: ExtralargeDialogComponent;
  @ViewChild('TemplateArticles') diagArticles: DialogContentExample;
  @ViewChild('TemplateBlog') diagBlog: DialogContentExample;
  @ViewChild('TemplateScreeningWithoutCode') diagScreening: DialogContentExample;
  @ViewChild('TemplateScreeningWithCode') diagScreeningWithCode: DialogContentExample;
  @ViewChild('largeDialog') largeDialog: LargeDialogComponent;


  pagecontentid: string = null;
  pageid: string = null;
  currentURL: string;
  // @ViewChild(HomeComponent) home: HomeComponent;

  constructor(private router: Router, private adminService: AdminService, private spinnerService: Ng4LoadingSpinnerService,
    private seoserviceService: SeoserviceService) {
      //this.router.navigateByUrl("http://localhost:4200/providerinfo/Lisa-Aasheim-LPC-LMHC-WA");
    this.currentURL = window.location.origin;
    debugger
    if (!this.currentURL.includes('providerinfo')) {
      this.seoserviceService.setPageTitle('Oregon Therapy Options: We are offer counseling & therapy services');
      this.seoserviceService.updateDescription('How to Find a Therapist or Counselor· Finding a Therapist or Counselor · No-Cost Screening · Book Initial Appointment Now · Urgent Appointments');
    }
  }

  ScreeningWithCode() {
    this.ExtralargeDialog.openDialog();
  }

  headerClass: any;

  ngOnInit() {
    /*header menu dropdown*/
    $('.dropdown-submenu a').on("click", function (e) {
      var s = $(this).parent('li').children('ul').css('display');
      if (s == 'block') {
        $(this).parent('li').children('ul').css('display', 'none');
      }
      else {
        $(".dropdown-submenu ul").css('display', 'none');
        $(this).next('ul').toggle();
      }
      e.stopPropagation();
      e.preventDefault();
    });

    //	let currentUrl = location.pathname;
    if (location.hash.includes("#/home") || location.hash.endsWith('#/')) {
      this.headerClass = "home_page";
    } else {
      this.headerClass = "blue-hdr";
    }

  }
  Articles() {
    this.diagArticles.openDialog();
  }
  Blog() {
    this.diagBlog.openDialog();
  }
  ScrollToBIA() {
    this.router.navigateByUrl('/home');
    window.scroll(0, 1325);
  }
  ScrollToMA() {
    this.router.navigateByUrl('/home');
    window.scroll(0, 1850);
  }
  StartCQ() {
    this.router.navigateByUrl('/home');
    window.scroll(0, 2400);
  }
  StartAQ() {
    this.router.navigateByUrl('/home');
    window.scroll(0, 2400);
  }
  openLarge() {
    this.largeDialog.openDialog();
  }
  OpenStaticPage(PageContent) {
    debugger;
    this.spinnerService.show();
    this.pageid = this.getPageContentId(PageContent);
    let value = localStorage.getItem('PageContent');
    //localStorage.setItem('PageContent', PageContent);
    localStorage.setItem('PageContent', this.pageid);
    let url: string = "ConsumerStaticpage/" + PageContent;
    this.router.navigateByUrl(url);
    $('li').removeClass("open");
    this.adminService.componentMethodCallSource.next({ Pagename: PageContent });
    // this.router.navigate(['/ConsumerStaticpage']);
    //window.location.reload();
  }


  getPageContentId(PageContent) {
    this.pagecontentid = null;
    switch (PageContent) {

      case 'Finding-a-Therapist':
        this.pagecontentid = '1';
        break;
      case 'No-Cost-Screening':
        this.pagecontentid = '2';
        break;
      case 'Book-Initial-Appointment-Now':
        this.pagecontentid = '3';
        break;
      case 'anxiety':
        this.pagecontentid = '20';
        break;
      case 'depression':
        this.pagecontentid = '21';
        break;
      case 'bipolar':
        this.pagecontentid = '22';
        break;
      case 'interpersonal-sensitivity':
        this.pagecontentid = '23';
        break;
      case 'Obsessive-Personality-Disorder':
        this.pagecontentid = '102';
        break;
      case 'environmental-sensitivity':
        this.pagecontentid = '24';
        break;
      case 'changes-in-behavior':
        this.pagecontentid = '25';
        break;
      case 'changes-personality':
        this.pagecontentid = '26';
        break;
      case 'personality-disorders':
        this.pagecontentid = '27';
        break;
      case 'post-traumatic-stress-disorder-PTSD':
        this.pagecontentid = '28';
        break;
      case 'social-anxiety-disorder':
        this.pagecontentid = '29';
        break;
      case 'social-withdrawal':
        this.pagecontentid = '30';
        break;
      case 'addiction':
        this.pagecontentid = '31';
        break;
      case 'substance-abuse':
        this.pagecontentid = '32';
        break;
      case 'hypochondria':
        this.pagecontentid = '33';
        break;
      case 'aging':
        this.pagecontentid = '34';
        break;
      case 'abuse':
        this.pagecontentid = '35';
        break;
      case 'talking-to-your-Healthplan':
        this.pagecontentid = '36';
        break;
      case 'understanding-benefits':
        this.pagecontentid = '37';
        break;
      case 'whats-covered':
        this.pagecontentid = '38';
        break;
      case 'privacy-confidentiality-security':
        this.pagecontentid = '39';
        break;
      case 'protected-health-information':
        this.pagecontentid = '40';
        break;
      case 'the-talking-cure':
        this.pagecontentid = '41';
        break;
      case 'psychiatric-medications':
        this.pagecontentid = '42';
        break;
      case 'psychiatric-medications':
        this.pagecontentid = '43';
        break;
      case 'healthy-behavior':
        this.pagecontentid = '44';
        break;
      case 'psychotherapy':
        this.pagecontentid = '45';
        break;
      case 'counseling':
        this.pagecontentid = '46';
        break;
      case 'EMDR':
        this.pagecontentid = '47';
        break;
      case 'family-therapy':
        this.pagecontentid = '48';
        break;
      case 'group-therapy':
        this.pagecontentid = '49';
        break;
      case 'hypnotherapy':
        this.pagecontentid = '50';
        break;
      case 'biofeedback':
        this.pagecontentid = '51';
        break;
      case 'psychoeducation':
        this.pagecontentid = '52';
        break;
      case 'support-groups':
        this.pagecontentid = '53';
        break;
      case 'psychiatric-medications':
        this.pagecontentid = '54';
        break;
      case 'cranial-electrotherapy-stimulation-CES':
        this.pagecontentid = '55';
        break;
      case 'debate':
        this.pagecontentid = '56';
        break;
      case 'usefulness':
        this.pagecontentid = '57';
        break;
      case 'harm':
        this.pagecontentid = '58';
        break;
      case 'positive-psychology':
        this.pagecontentid = '59';
        break;
      case 'happiness':
        this.pagecontentid = '60';
        break;
      case 'well-being':
        this.pagecontentid = '61';
        break;
      case 'analysis':
        this.pagecontentid = '62';
        break;
      case 'coaching':
        this.pagecontentid = '63';
        break;
      case 'communication':
        this.pagecontentid = '64';
        break;
      case 'house-rules':
        this.pagecontentid = '65';
        break;
      case 'when-to-get-help':
        this.pagecontentid = '66';
        break;
      case 'fa-abuse':
        this.pagecontentid = '67';
        break;
      case 'relationship-success':
        this.pagecontentid = '68';
        break;
      case 'relationships-communication':
        this.pagecontentid = '69';
        break;
      case 'romantic-love':
        this.pagecontentid = '70';
        break;
      case 'difference-between-men-and-women':
        this.pagecontentid = '71';
        break;
      case 'transgender':
        this.pagecontentid = '72';
        break;
      case 'talking-to-your-physician':
        this.pagecontentid = '73';
        break;
      case 'talking-to-your-therapist':
        this.pagecontentid = '74';
        break;
      case 'talking-to-a-friend':
        this.pagecontentid = '75';
        break;
      case 'talking-to-a-family-member':
        this.pagecontentid = '76';
        break;
      case 'Talking-to-transgender':
        this.pagecontentid = '77';
        break;
      case 'police-911':
        this.pagecontentid = '78';
        break;
      case 'crisis-services':
        this.pagecontentid = '79';
        break;
      case 'crisis-hotline':
        this.pagecontentid = '80';
        break;
      case 'psychiatric-hospitals':
        this.pagecontentid = '81';
        break;
      case 'residential-treatment':
        this.pagecontentid = '82';
        break;
      case 'wilderness-programs':
        this.pagecontentid = '83';
        break;
      case 'adventure-programs':
        this.pagecontentid = '84';
        break;
      case 'outdoor-education':
        this.pagecontentid = '85';
        break;
      case 'boarding-schools':
        this.pagecontentid = '86';
        break;
      case 'military-schools':
        this.pagecontentid = '87';
        break;
      case 'boot-camps':
        this.pagecontentid = '88';
        break;
      case 'residential-treatment':
        this.pagecontentid = '89';
        break;
      case 'residential-treatment-boarding-schools':
        this.pagecontentid = '90';
        break;
      case 'ACI-residential-treatment':
        this.pagecontentid = '91';
        break;
      case 'neuropsychological':
        this.pagecontentid = '92';
        break;
      case 'psychological':
        this.pagecontentid = '93';
        break;
      case 'educational':
        this.pagecontentid = '94';
        break;
      case 'forensic':
        this.pagecontentid = '95';
        break;
      case 'substance-use':
        this.pagecontentid = '96';
        break;
      case 'child-custody':
        this.pagecontentid = '97';
        break;
      case 'competency':
        this.pagecontentid = '98';
        break;
      case 'Urgent-Appointments':
        this.pagecontentid = '100';
        break;

      default: 0;
    }
    return this.pagecontentid;
  }
}

