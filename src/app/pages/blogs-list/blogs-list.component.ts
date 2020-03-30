import { Component, OnInit,ViewChild } from '@angular/core';
import { BlogsResult } from '../../Models/ConsumerModel';
import { ConsumerService } from '../../Services/ConsumerService';
import { AppSettingsService } from '../../Services/App-settings.Service';
import { Router, ActivatedRoute } from '@angular/router';
import { DialogContentExample } from '../../components/Dialog/Dialog.Component';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { ToastrService } from 'ngx-toastr';
import { ShareblogformComponent} from '../../components/shareblogform/shareblogform.component'

@Component({
  selector: 'app-blogs-list',
  templateUrl: './blogs-list.component.html',
  styleUrls: ['./blogs-list.component.scss']
})
export class BlogsListComponent implements OnInit {
  BlogListData: BlogsResult;
  BlogListResult = [];
  p:number;
  BlogId:any;
 ShareBlogEmail:any;
 public href: string = "";
 public link:string="";
 @ViewChild('TemplateShare') diagForgetPass: ShareblogformComponent;
  constructor(private ConsumerService: ConsumerService,private setting: AppSettingsService,private router: Router,
    private spinnerService: Ng4LoadingSpinnerService, private toastr: ToastrService) {
      
      this.GetBlogFullData();
  }
  GetBlogFullData()
  {
    this.ConsumerService.MasterTagList(this.setting.getBaseUrl() + 'ConsumerHome/HomeLandingData').subscribe(response => {
 
 
      response.data.BlogData.forEach(element => {
        this.BlogListData = response.data.BlogData;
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
      });

    });
  }
  ngOnInit() {
    
  }
  FullBlog(id,Title)
  {
    var DashTitle=Title.replace(/\s/g , "-");
    localStorage.setItem("BlogId", id);
    this.BlogId=id;
    this.router.navigateByUrl('/blogdetail/'+id+'/'+DashTitle);
    this.GetBlogFullData();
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
        this.toastr.error("Error occured");
        this.spinnerService.hide();
      }
    })
  }
  
  Close()
  {
    this.diagForgetPass.onNoClick();
  }

}
