import { Component, OnInit, ViewChild } from '@angular/core';
import { NgxCarousel } from 'ngx-carousel';
import { ProviderService } from '../../../Services/Provider.Service';
import { AppSettingsService } from '../../../Services/App-settings.Service';
import { BlogsResult } from '../../../Models/ConsumerModel';
import { Router, ActivatedRoute } from '@angular/router';
import { AdminService } from '../../../Services/AdminService';
import { DialogContentExample } from '../../../components/Dialog/Dialog.Component';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { ToastrService } from 'ngx-toastr';
import { ConsumerService } from '../../../Services/ConsumerService';
import { ShareblogformComponent } from '../../../components/shareblogform/shareblogform.component'
import { SignupPopupComponent } from '../../../components/signup-popup/signup-popup.component';
import { environment } from '../../../../environments/environment.prod';

@Component({
  selector: 'app-providerhome',
  templateUrl: './providerhome.component.html',
  styleUrls: ['./providerhome.component.scss']
})
export class ProviderhomeComponent implements OnInit {
  public carouselTileOneItems: Array<any> = [];
  public carouselTileOne: NgxCarousel;
  public carouselTileTwo: NgxCarousel;
  BlogseData: BlogsResult[];
  BlogsResult = [];
  imgags: any[];
  CarouselList = [];
  BlogId: any;
  ShareBlogEmail: any;
  public href: string = "";
  public link: string = "";
  pagecontentid: string = null;
  pageid: string = null;
  @ViewChild('TemplateShare') diagForgetPass: ShareblogformComponent;
  @ViewChild('signupPopup') diagSignup: SignupPopupComponent;
  constructor(private AdminService: AdminService, private ProviderService: ProviderService, private setting: AppSettingsService,
    private router: Router, private spinnerService: Ng4LoadingSpinnerService, private toastr: ToastrService, private ConsumerService: ConsumerService) {
    this.ProviderService.GetHomeData(this.setting.getBaseUrl() + 'ProviderHome/HomeLandingData').subscribe(response => {
      response.data.BlogData.forEach(element => {
        this.BlogseData = response.data.BlogData;
        this.BlogsResult.push(
          {
            Name: element.Name,
            degreename: element.degreename,
            PostedDate: element.PostedDate,
            Title: element.Title,
            Description: element.Description,
            ImagePath: this.setting.getImageUrl() + "/" + element.ImagePath,
            Id: element.Id,
            providerImage: this.setting.getImageUrl() + "/" + element.providerImage,
            ProviderUrl: this.setting.webUrl() + "providerinfo" + "/" + element.URL,
            emptyImage: element.ImagePath == null ? true : false
          }

        )
      });
    });
    this.GetCarsouel();
  }

  ngOnInit() {

    this.imgags = [{ img: 'assets/img/advertisement-picture.jpg', text: 'Practice advertisement' },
    { img: 'assets/img/member-announcement.jpg', text: 'New Member Announcement' },
    { img: 'assets/img/online-know-picture.jpg', text: 'Online Training CE' },
    { img: 'assets/img/live-traning-picture.jpg', text: 'Live Training CE' },
    { img: 'assets/img/confrence-picture.jpg', text: 'Conference' },
    { img: 'assets/img/community-event-picture.jpg', text: 'Community Events' },
    { img: 'assets/img/blog-editor-picture.jpg', text: 'Blog Editor' },
    { img: 'assets/img/marketing-picture.jpg', text: 'Marketing' },
    { img: 'assets/img/support-group-picture.jpg', text: 'Support Groups' },
    { img: 'assets/img/group-therapy-picture.jpg', text: 'Group Therapy' },
    { img: 'assets/img/screening-picture.jpg', text: 'Screening' },
    { img: 'assets/img/progress-measure-picture.jpg', text: 'Progress Measures' },
    { img: 'assets/img/alliance-measures-picture.jpg', text: 'Alliance Measures' },
    { img: 'assets/img/outecome-picture.jpg', text: 'Outcomes' },
    { img: 'assets/img/practice-indi-asso-picture.jpg', text: 'Independent Practice Associations' },
    { img: 'assets/img/office-space-pic.jpg', text: 'Office space' },
    { img: 'assets/img/job-anouce-picture.jpg', text: 'Job annoucement' },
    ];
    this.carouselTileTwo = {
      grid: { xs: 1, sm: 2, md: 2, lg: 2, all: 0 },
      speed: 1500,
      interval: 450000,
      point: {
        visible: true,
        pointStyles: `
          .ngxcarouselPoint {
            list-style-type: none;
            text-align: center;
            padding: 12px;
            margin: 0;
            white-space: nowrap;
            overflow: auto;
            box-sizing: border-box;
          }
          .ngxcarouselPoint li {
            display: inline-block;
            border-radius: 50%;
            background: #6b6b6b;
            padding: 5px;
            margin: 0 3px;
            transition: .4s;
          }
          .ngxcarouselPoint li.active {
              border: 2px solid rgba(0, 0, 0, 0.55);
              transform: scale(1.2);
              background: transparent;
            }
        `
      },
      load: 1,
      loop: true,
      touch: true,
      easing: 'ease',
      animation: 'lazy'
    };


    this.carouselTileOne = {
      grid: { xs: 2, sm: 3, md: 4, lg: 4, all: 0 },
      speed: 1500,
      interval: 450000,
      point: {
        visible: true,
        pointStyles: `
          .ngxcarouselPoint {
            list-style-type: none;
            text-align: center;
            padding: 12px;
            margin: 0;
            white-space: nowrap;
            overflow: auto;
            box-sizing: border-box;
          }
          .ngxcarouselPoint li {
            display: inline-block;
            border-radius: 50%;
            background: #6b6b6b;
            padding: 5px;
            margin: 0 3px;
            transition: .4s;
          }
          .ngxcarouselPoint li.active {
              border: 2px solid rgba(0, 0, 0, 0.55);
              transform: scale(1.2);
              background: transparent;
            }
        `
      },
      load: 1,
      loop: true,
      touch: true,
      easing: 'ease',
      animation: 'lazy'
    };
    this.carouselTileOneLoad();
  }
  // Share(id){
  //   this.href = window.location.href;
  //   localStorage.setItem("BlogId", id);
  //   this.link=this.href+"/"+id
  // //this.router.navigate([]);
  // this.diagForgetPass.openDialog();
  // }

  Share(id) {

    //  this.initialize();
    this.href = window.location.href;
    localStorage.setItem("BlogId", id);
    this.link = this.href + "/" + id;

    //  this.shareBlogform.setValue({
    //    FirstName:null,LastName:null,ShareBlogEmail:null,SenderName:null,IsRobot:true,Message:null
    //   });
    //this.router.navigate([]);

    this.diagForgetPass.openDialog(id);

  }
  OpenSignupURL() {
    //this.diagSignup.openDialog();
    window.open(environment.webUrl + "prosignup", "_blank");
  }

  OpenSignupPopup() {
    this.diagSignup.openDialog();
  }

  SendEmail() {
    this.spinnerService.show();
    this.BlogId = localStorage.getItem("BlogId");
    this.ConsumerService.SendBlogEmail(this.setting.getBaseUrl() + 'ConsumerHome/BlogShareProviderSendEmail?Email=' + this.ShareBlogEmail + '&BlogId=' + this.BlogId
    ).subscribe(data => {
      if (data.StatusCode == 200) {
        this.spinnerService.hide();
        //this.link=this.href+"/"+this.BlogId
        this.toastr.success("Email Sent");
        this.diagForgetPass.onNoClick();
      }
      // if (data.StatusCode == 500) {
      //   //this.spinnerService.hide();
      //   //this.toastr.error("Something went wrong.");
      // }
      // if (data.Message == "Email address is not registered.") {
      //   //this.spinnerService.hide();
      //   //this.showEmailErrorMessage = true;
      // }
      else {
        this.toastr.error("Error occured");
        this.spinnerService.hide();
      }
    })
  }

  Close() {
    this.diagForgetPass.onNoClick();
  }

  public carouselTileOneLoad() {
    const len = this.carouselTileOneItems.length;
    if (len <= 30) {
      for (let i = len; i < len + 15; i++) {
        this.carouselTileOneItems.push(
          this.imgags[Math.floor(Math.random() * this.imgags.length)]
        );
      }
    }
  }
  FullBlog(id, Title) {
    var DashTitle = Title.replace(/\s/g, "-");
    localStorage.setItem("BlogId", id);
    this.router.navigate(['/blogdetail/' + id + '/' + DashTitle]);
  }
  // OpenStaticPage(PageContent)
  // {
  //   localStorage.setItem('PageContent',PageContent);
  //   this.router.navigate(['/StaticPage']);
  // }

  OpenStaticPage(PageContent) {
    // localStorage.setItem('PageContent',PageContent);
    // let url: string = "ConsumerStaticpage/" + PageContent;
    // this.router.navigateByUrl(url);
    this.pageid = this.getPageContentId(PageContent);
    //localStorage.setItem('PageContent', PageContent);
    localStorage.setItem('PageContent', this.pageid);
    let url: string = "StaticPage/" + PageContent;
    this.router.navigateByUrl(url);
    //window.location.reload();
  }
  getPageContentId(PageContent) {
    this.pagecontentid = null;
    switch (PageContent) {

      case 'Healthplan-Provider-Contracts':
        this.pagecontentid = '8';
        break;
      case 'Supervision':
        this.pagecontentid = '9';
        break;
      case 'Peer-consultation':
        this.pagecontentid = '10';
        break;
      case 'Training-opportunities':
        this.pagecontentid = '11';
        break;
      case 'Promote-referrals':
        this.pagecontentid = '12';
        break;
      case 'Market-practice':
        this.pagecontentid = '13';
        break;
      case 'Topic-list-serves':
        this.pagecontentid = '14';
        break;
      default: 0;
    }
    return this.pagecontentid;
  }


  GetCarsouel() {
    this.AdminService.GetProviderCarousel(this.setting.getBaseUrl() + 'StaticPages/GetProviderCarousel').subscribe(response => {
      response.data.ProviderCarouselModel.forEach(element => {

        this.CarouselList.push(
          {
            Title: element.Title,
            Id: element.Id,
            Details: element.Details,
            PhotoPath: this.setting.getImageUrl() + "/" + element.PhotoPath,
          }

        )
      });

    });

  }
  FullCarsouelInfo(id) {
    localStorage.setItem("CarouselId", id);
    this.router.navigate(['/CarouslFullInfo']);
  }
}
