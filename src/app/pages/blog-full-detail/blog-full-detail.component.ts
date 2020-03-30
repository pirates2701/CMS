
import { Component, OnInit, ViewChild } from '@angular/core';
import { ConsumerService } from '../../Services/ConsumerService';
import { AppSettingsService } from '../../Services/App-settings.Service';
import { BlogsResult } from '../../Models/ConsumerModel';
import { element } from 'protractor';
import { Router, ActivatedRoute } from '@angular/router';
import { NgxCarousel } from 'ngx-carousel';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { ToastrService } from 'ngx-toastr';
import { DialogContentExample } from '../../components/Dialog/Dialog.Component';
import { ShareblogformComponent} from '../../components/shareblogform/shareblogform.component'
import { AdminService } from '../../Services/AdminService';
@Component({
  selector: 'app-blog-full-detail',
  templateUrl: './blog-full-detail.component.html',
  styleUrls: ['./blog-full-detail.component.scss']
})
export class BlogFullDetailComponent implements OnInit {
  BlogList: BlogsResult[];
  BlogFullDataResult:BlogsResult;
  BlogListResult = [];
  public carouselTileOne: NgxCarousel;
  public carouselTileOneItems: Array<any> = [];
  p:number;  
  public link:string="";
  BlogId:any;
  ShareBlogEmail:any;
  public href: string = "";
  @ViewChild('TemplateShare') diagForgetPass: ShareblogformComponent;
  constructor(private ConsumerService: ConsumerService, private setting: AppSettingsService, private router: Router
    ,private route: ActivatedRoute,private spinnerService: Ng4LoadingSpinnerService, private toastr: ToastrService,private adminService: AdminService) {
    this.BlogId=localStorage.getItem("BlogId");
    if(this.BlogId==null){
       
      this.route.queryParams.subscribe(params => {
        this.BlogId = this.route.snapshot.params.BlogId;
      });
    }
    this.GetBlogFullData();

  }
  GetBlogFullData()
  {
    this.BlogListResult=[];
    this.spinnerService.show();
    this.ConsumerService.GetFullBlogInfo(this.setting.getBaseUrl() + 'ConsumerBlog/BlogFullData',this.BlogId).subscribe(response => {
      
      response.data.BlogData.forEach(element => {
        this.BlogList = response.data.BlogData;
       // this.BlogListResult.push(element)
       this.BlogListResult.push(
        {
         Name: element.Name,
         degreename: element.degreename,
         PostedDate: element.PostedDate,
         Title: element.Title,
         Description:element.Description,
         ImagePath:this.setting.getImageUrl() +"/"+element.ImagePath,
         Id:element.Id,
         providerImage:this.setting.getImageUrl() +"/"+element.providerImage,
         ProviderUrl:this.setting.webUrl() +"providerinfo"+"/"+element.URL,
         emptyImage:element.ImagePath==null?true:false
       }

       )
      })
      this.BlogFullDataResult = response.data.BlogFullData;
      this.BlogFullDataResult.ImagePath=this.setting.getImageUrl()+"/"+response.data.BlogFullData.ImagePath
      this.BlogFullDataResult.providerImage=this.setting.getImageUrl()+"/"+response.data.BlogFullData.providerImage
      this.BlogFullDataResult.ProviderUrl=this.setting.webUrl() +"providerinfo"+"/"+response.data.BlogFullData.URL
      this.spinnerService.hide();
    })
    
  }
  ngOnInit() {
  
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
  FullBlog(id,Title)
  {
    debugger;
    var DashTitle=Title.replace(/\s/g , "-");
    localStorage.setItem("BlogId", id);
    this.BlogId=id;
    this.router.navigateByUrl('/blogdetail/'+id+'/'+DashTitle);
    this.GetBlogFullData();
    //this.adminService.componentMethodCallSource.next({Pagename: id});
    //window.location.reload();
  }
  // Share(id){
  //   this.href = window.location.href;
  //   localStorage.setItem("BlogId", id);
  //   this.link=this.href+"/"+id
  // //this.router.navigate([]);
  // this.diagForgetPass.openDialog();
  // }

  Share(id){
     
      //  this.initialize();
    this.href = window.location.href;
    localStorage.setItem("BlogId", id);
    this.link=this.href+"/"+id;

  //  this.shareBlogform.setValue({
  //    FirstName:null,LastName:null,ShareBlogEmail:null,SenderName:null,IsRobot:true,Message:null
  //   });
  //this.router.navigate([]);
    
  this.diagForgetPass.openDialog(id);
  
  }

  SendEmail() {
    this.spinnerService.show();
    this.BlogId=localStorage.getItem("BlogId");
    this.ConsumerService.SendBlogEmail(this.setting.getBaseUrl() + 'ConsumerHome/BlogShareSendEmail?Email='+this.ShareBlogEmail+'&BlogId='+this.BlogId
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
      else{
        this.toastr.success("Error occured");
        this.spinnerService.hide();
      }
    })
  }
    Close()
  {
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
}

