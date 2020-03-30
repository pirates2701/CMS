import { Component, OnInit,ViewChild, TemplateRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormControl, FormsModule,FormGroupDirective } from '@angular/forms';
import { AddBlogModel,ProviderBlogShareModel } from '../../Models/Provider/ProviderModel';
import { ProviderService } from '../../Services/Provider.Service';
import { AppSettingsService } from '../../Services/App-settings.Service';
import { ToastrService } from 'ngx-toastr';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { ConsumerService } from '../../Services/ConsumerService';
import { LargeDialogComponent} from '../../components/Dialog/large-dialog/large-dialog.component';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material';
import { ProviderModelForGettingInfo } from '../../Models/ConsumerModel';
import { Router, ActivatedRoute } from '@angular/router';
@Component({
  selector: 'app-shareblogform',
  templateUrl: './shareblogform.component.html',
  styleUrls: ['./shareblogform.component.scss']
})
export class ShareblogformComponent implements OnInit {
   //variables for sharing data for Blog
  shareBlogform: FormGroup;
  ShareBlogData: ProviderBlogShareModel={};
  BlogId:string;
  sendtofriend=false;
  ProviderModelForGettingInfo:ProviderModelForGettingInfo;
  @ViewChild('shareBlogTemplate') modelTemplate: TemplateRef<{}>;

  constructor(private fb: FormBuilder,private ProviderService:ProviderService,private setting: AppSettingsService, private toastr: ToastrService,
    private ConsumerService: ConsumerService,private spinnerService: Ng4LoadingSpinnerService,public dialog: MatDialog ,private route: ActivatedRoute, private router: Router) { 
      this.ProviderModelForGettingInfo = {
        Id : null,
        URL : null
      }
      // this.ProviderModelForGettingInfo.Id = localStorage.getItem("ProviderInfoId")
      // if(this.ProviderModelForGettingInfo.Id==null){
         
        this.route.queryParams.subscribe(params => {
          this.ProviderModelForGettingInfo.Id = "00000000-0000-0000-0000-000000000000";
          this.ProviderModelForGettingInfo.URL = this.route.snapshot.params.Id;
        });
        if(this.ProviderModelForGettingInfo.URL==undefined)
        {
         this.ProviderModelForGettingInfo.URL = localStorage.getItem("URL");
        }
        else if(this.ProviderModelForGettingInfo.URL==null)
        {
         this.ProviderModelForGettingInfo.URL = localStorage.getItem("URL");
        }
    //  Form initialization:
      this.shareBlogform = this.fb.group({
           'TheirName' : [null, Validators.compose([Validators.required, Validators.maxLength(20)])],
           'TheirEmail' : [null, Validators.compose([Validators.required, Validators.maxLength(100),,Validators.pattern("[^ @]*@[^ @]*")])],
           'ShareBlogEmail' : [null, Validators.compose([Validators.required, Validators.maxLength(100),Validators.pattern("[^ @]*@[^ @]*")])],
           'SenderName' : [null, Validators.compose([Validators.required, Validators.maxLength(50)])],
           'IsRobot' : [false],
           'Message':[null, Validators.compose([Validators.required, Validators.maxLength(500)])],
       });
  } 

  ngOnInit() {
     

  }

   openDialog(BlogId: string) {
    this.shareBlogform.setValue({
     TheirName:null,TheirEmail:null,ShareBlogEmail:null,SenderName:null,IsRobot:false,Message:null
    });
    this.BlogId=BlogId;
    let dialogRef = this.dialog.open(this.modelTemplate, {
      height: '600px',
      width: '700px',
    });
  }
  openSendToFriendDialog() {
    this.sendtofriend=true;
    let dialogRef = this.dialog.open(this.modelTemplate, {
      height: '600px',
      width: '700px',
    });
  }
  onNoClick() {
    this.dialog.closeAll();
  }

onShareBlog(data, formDirective : FormGroupDirective){
 

    this.spinnerService.show(); 
    this.ShareBlogData=data;
    this.ShareBlogData.BlogId=this.BlogId;
    this.ShareBlogData.UserId=localStorage.getItem("LoginUserId")=="" || null?"00000000-0000-0000-0000-000000000000":localStorage.getItem("LoginUserId");
    this.ShareBlogData.ProviderUserId=localStorage.getItem("providerUserId")==""|| null?"00000000-0000-0000-0000-000000000000":localStorage.getItem("providerUserId");
   if(this.sendtofriend!=true)
   {
    this.ProviderService.ShareBlogWithUserData(this.setting.getBaseUrl() + 'ConsumerHome/ShareBlogWithUserData',this.ShareBlogData).subscribe(
    data => { 
      formDirective.resetForm();
      this.shareBlogform.reset();
      this.spinnerService.show();
      if (data.StatusCode== 200 ) { 
        this.toastr.success("Blog Shared Successfully!");
        this.dialog.closeAll();
        this.spinnerService.hide();
      }else {
        this.spinnerService.hide();
        this.toastr.error("Error!!!");
      }},
    error => {
    });
  }
  else{
    if(this.ProviderModelForGettingInfo.URL==undefined)
    {
     this.ProviderModelForGettingInfo.URL = localStorage.getItem("URL");
    }
    else if(this.ProviderModelForGettingInfo.URL==null)
    {
     this.ProviderModelForGettingInfo.URL = localStorage.getItem("URL");
    }
    // this.ConsumerService.SendToFriendEmail(this.setting.getBaseUrl() + 'ConsumerHome/SendToFriendEmail?Email='+this.ShareBlogData.TheirEmail+'&Id='+this.ProviderModelForGettingInfo.URL
    this.ShareBlogData.URL=this.ProviderModelForGettingInfo.URL;
    this.ConsumerService.SendToFriendEmail(this.setting.getBaseUrl() + 'ConsumerHome/SendToFriendEmail',this.ShareBlogData
  ).subscribe(data => {
    if (data.StatusCode == 200) {
      this.spinnerService.hide();
      //this.link=this.href+"/"+this.BlogId
      this.toastr.success("Email Sent");
      this.dialog.closeAll();;
    }
    else{
      this.spinnerService.hide();
      this.toastr.error("Error occured");
    }
  })
  }
}


ClosePopup(){
  this.shareBlogform.reset();
   this.dialog.closeAll();
}


}
