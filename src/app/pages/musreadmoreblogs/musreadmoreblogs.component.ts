import { Component, OnInit, ViewChild } from '@angular/core';
import { BlogsResult } from '../../Models/ConsumerModel';
import { NgxCarousel } from 'ngx-carousel';
import { ShareblogformComponent } from '../../components/shareblogform/shareblogform.component';
import { MusBlogsModel } from '../../mus/ViewModel/musblog';
import { MusServiceService } from '../../mus/services/mus-service.service';
import { AppSettingsService } from '../../Services/App-settings.Service';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-musreadmoreblogs',
  templateUrl: './musreadmoreblogs.component.html',
  styleUrls: ['./musreadmoreblogs.component.scss']
})
export class MusreadmoreblogsComponent implements OnInit {

  BlogList: BlogsResult[];
  BlogFullDataResult: BlogsResult;
  BlogListResult = [];
  p: number;
  public carouselTileOne: NgxCarousel;
  public carouselTileOneItems: Array<any> = [];
  public href: string = "";
  public link: string = "";
  BlogId: any;
  ShareBlogEmail: any;
  musblogModel: MusBlogsModel = {};
  backgroundColor: string;
  showContent = false;
  @ViewChild('TemplateShare') diagForgetPass: ShareblogformComponent;
  constructor(private musService: MusServiceService, private setting: AppSettingsService
    , private route: ActivatedRoute, private spinnerService: Ng4LoadingSpinnerService, private router: Router) {
    this.spinnerService.show();
    this.BlogId = localStorage.getItem("MusBlogId");
    if (this.BlogId == null) {
      this.route.queryParams.subscribe(params => {
        this.BlogId = this.route.snapshot.params.BlogId;
      });
    }
    this.GetMUSBlogFullDetails();
    this.GetMusBlog();
  }

  ngOnInit() {
    this.backgroundColor =  localStorage.getItem('backgroundColor');
    this.carouselTileOne = {
      grid: { xs: 1, sm: 3, md: 3, lg: 3, all: 0 },
      speed: 1500,
      interval: 3000,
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

  GetMUSBlogFullDetails() {
    this.musService.GetMUSBlogFullDetails(this.setting.getBaseUrl() + 'MUS/GetMUSBlogFullDetails', this.BlogId).subscribe(response => {
      this.BlogFullDataResult = response.responseData;
      this.showContent = true;
      this.BlogFullDataResult.ImagePath = this.setting.getImageUrl() + "/" + response.responseData.ImagePath
      this.BlogFullDataResult.providerImage = this.setting.getImageUrl() + "/" + response.responseData.providerImage
      this.BlogFullDataResult.ProviderUrl = this.setting.webUrl() + "providerinfo" + "/" + response.responseData.URL
    });
  }

  GetMusBlog() {
    this.musblogModel.ProviderId = localStorage.getItem('musSiteId');
    this.musblogModel.MUSSiteId = localStorage.getItem('musSiteId');
    this.musService.GetMusBlog(this.setting.getBaseUrl() + 'MUS/GetMUSBlog', this.musblogModel).subscribe(response => {
      response.responseData.forEach(element => {
        this.BlogListResult.push(
          {
            Name: element.Name,
            degreename: element.degreename,
            PostedDate: element.PostedDate,
            Title: element.Title,
            Description: element.Description,
            ImagePath: this.setting.getImageUrl() + "/" + element.ImagePath,
            Id: element.Id,
            providerImage: this.setting.getImageUrl() + "/" + element.providerImage,
            IsActive: element.IsActive == false ? false : true,
            IsInActive: element.IsActive == true ? false : true,
            emptyImage:element.ImagePath==null?true:false
          })
      });
      this.spinnerService.hide();
    });
  }

  FullBlog(blogdetails, scrollId) {
    this.BlogFullDataResult = null;
    this.BlogFullDataResult = blogdetails;
    this.scroll(scrollId);
  }

  Share(id) {
    this.href = window.location.href;
    localStorage.setItem("BlogId", id);
    this.link = this.href + "/" + id;
    this.diagForgetPass.openDialog(id);
  }

  Close() {
    this.diagForgetPass.onNoClick();
  }

  public carouselTileOneLoad() {
    const len = this.carouselTileOneItems.length;
    if (len <= 30) {
      for (let i = len; i < len + 15; i++) {
        this.carouselTileOneItems.push(
        );
      }
    }
  }

  scroll(el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }

  onBackClick() {
    this.router.navigate(['/']);
  }

}
