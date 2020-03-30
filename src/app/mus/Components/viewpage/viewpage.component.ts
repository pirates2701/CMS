import { Component, OnInit,ViewEncapsulation } from '@angular/core';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { AppSettingsService } from '../../../Services/App-settings.Service';
import { MusServiceService } from '../../services/mus-service.service';
import { ViewPageModel } from '../../ViewModel/viewPageModel';
import { DomSanitizer } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-viewpage',
  templateUrl: './viewpage.component.html',
  styleUrls: ['./viewpage.component.scss'],
//  encapsulation: ViewEncapsulation.None
})
export class ViewpageComponent implements OnInit {

  viewPageModel: ViewPageModel = {}
  video: any;
  BlogListResult = [];
  headerImage: any;
  iscontent = false;
  isVideo = false;
  isblog = false;
  ispdf = false;
  isDisplay = false;
  isImgDisplay = false;
  isContent = false;
  isheaderContent = false;
  isheaderImage = false;
  backgroundColor: string;
  title: string;
  cssClass :string;
  mainDiv: HTMLDivElement;
  constructor(private spinnerService: Ng4LoadingSpinnerService,
    private router: Router,
    private _DomSanitizer: DomSanitizer,
    private appSettingService: AppSettingsService,
    private musService: MusServiceService,
    private toastr: ToastrService) { }

  ngOnInit() {
    this.spinnerService.show();
    this.mainDiv = document.createElement('div');
    this.GetAllRecordForViewPageById();
  }

  GetAllRecordForViewPageById() {
    debugger
    this.musService.GetAllRecordForViewPageById(this.appSettingService.getBaseUrl() + 'MUS/GetAllRecordForViewPageById?siteId=' + localStorage.getItem('musSiteId')).subscribe(response => {

      this.viewPageModel = response.responseData;
      this.video = this._DomSanitizer.bypassSecurityTrustHtml(response.responseData.Video);
      this.backgroundColor = response.responseData.PageColor;
      this.isVideo = response.responseData.IsVideoDisplay;
      this.isContent = response.responseData.IsContentDisplay;
      this.musService.componentMethodCallSource.next({ color: this.backgroundColor });
      this.headerImage = this._DomSanitizer.bypassSecurityTrustHtml(response.responseData.HeaderImage);

      if (this.viewPageModel.HeaderContentText !== null && this.viewPageModel.HeaderContentText !== '' && this.isContent !== false)
        this.isheaderContent = true;
      else
        this.isheaderContent = false;

      // if (response.responseData.Video !== null && response.responseData.Video !== undefined)
      //   this.isVideo = true;
      // else
      //   this.isVideo = false;


      if (this.viewPageModel.ContentList.length > 0)
       this.iscontent = true;
        this.viewPageModel.ContentList.forEach((elem, i) => {
          if (i > 0) {
        
            if (elem.ShowColumn == this.viewPageModel.ContentList[i - 1].ShowColumn) {
              if (elem.ShowColumn == 2) {
  
                var smallcol = document.createElement("div");
                smallcol.classList.add("col-sm-6");
  
                var card = document.createElement("div");
                card.classList.add("basic-content-bx", "white-bx-shadow", "mt-2", "view-page-content-bx");
  
                var head = document.createElement("div");
                head.classList.add("basic-content-hdr");
  
                const bodyParent = document.createElement("div");
                bodyParent.classList.add('basic-content-bdy', 'margin-img-portion-only' , 'cstm-content-body');
                bodyParent.style.height = elem.Height;
                bodyParent.style.paddingLeft = elem.LeftMargin;
                bodyParent.style.paddingRight = elem.RightMargin;
  
                var body = document.createElement("div");
                body.classList.add("fr-view");

                var ftr = document.createElement("div");
                ftr.classList.add("bx-read-more-ftr");
                var SpanFull = document.createElement('span');
                SpanFull.innerHTML = "See Full Page";
                SpanFull.id = elem.ContentId;
                ftr.appendChild(SpanFull);
  
                const heading = document.createElement("h6");
                heading.innerText = elem.Title;
                head.appendChild(heading);
  
                body.innerHTML = elem.ContentText;
  
                bodyParent.appendChild(body);
                card.appendChild(head);
                card.appendChild(bodyParent);
                card.appendChild(ftr);
                smallcol.appendChild(card);
  
                this.mainDiv.lastChild.appendChild(smallcol);
  
                // this.mainDiv.appendChild(smallcolrow);
  
              } else {
                var smallcol = document.createElement("div");
                smallcol.classList.add("col-sm-12","newclass");
  
                var card = document.createElement("div");
                card.classList.add("basic-content-bx", "white-bx-shadow", "mt-2", "view-page-content-bx");
  
                var head = document.createElement("div");
                head.classList.add("basic-content-hdr");
  
                const bodyParent = document.createElement("div");
                bodyParent.classList.add('basic-content-bdy', 'margin-img-portion-only','cstm-content-body')
                bodyParent.style.height = elem.Height;
                bodyParent.style.paddingLeft = elem.LeftMargin;
                bodyParent.style.paddingRight = elem.RightMargin;
  
                var body = document.createElement("div");
                body.classList.add("fr-view");

                var ftr = document.createElement("div");
                ftr.classList.add("bx-read-more-ftr");
                var SpanFull = document.createElement('span');
                SpanFull.id = elem.ContentId;
                SpanFull.innerHTML = "See Full Page";
                ftr.appendChild(SpanFull);
  
                const heading = document.createElement("h6");
                heading.innerText = elem.Title
                head.appendChild(heading);
                body.innerHTML = elem.ContentText;
                this.mainDiv.lastChild.appendChild(smallcol);
  
                bodyParent.appendChild(body);
                card.appendChild(head);
                card.appendChild(bodyParent);
                card.appendChild(ftr);
                smallcol.appendChild(card);
  
              }
            } else {
              let smallcolrow = document.createElement('div');
              smallcolrow.classList.add('row');
              if (elem.ShowColumn == 2) {
                var smallcol = document.createElement("div");
                smallcol.classList.add("col-sm-6");
  
                var card = document.createElement("div");
                card.classList.add("basic-content-bx", "white-bx-shadow", "mt-2","view-page-content-bx");
  
                var head = document.createElement("div");
                head.classList.add("basic-content-hdr");
  
                const bodyParent = document.createElement("div");
                bodyParent.classList.add('basic-content-bdy', 'margin-img-portion-only','cstm-content-body');
                bodyParent.style.height = elem.Height;
                bodyParent.style.paddingLeft = elem.LeftMargin;
                bodyParent.style.paddingRight = elem.RightMargin;
  
                var body = document.createElement("div");
                body.classList.add("fr-view");
  
                var ftr = document.createElement("div");
                ftr.classList.add("bx-read-more-ftr");
                var SpanFull = document.createElement('span');
                SpanFull.id = elem.ContentId;
                SpanFull.innerHTML = "See Full Page";
                ftr.appendChild(SpanFull);

                const heading = document.createElement("h6");
                heading.innerText = elem.Title;
                head.appendChild(heading);
  
                body.innerHTML = elem.ContentText;
                bodyParent.appendChild(body);
                card.appendChild(head);
                card.appendChild(bodyParent);
                card.appendChild(ftr);
                smallcol.appendChild(card);
                smallcolrow.appendChild(smallcol);
  
              } else {
                var smallcol = document.createElement("div");
                smallcol.classList.add("col-sm-12","newclass");
  
                var card = document.createElement("div");
                card.classList.add("basic-content-bx", "white-bx-shadow", "mt-2","view-page-content-bx");
  
                var head = document.createElement("div");
                head.classList.add("basic-content-hdr");
  
                const bodyParent = document.createElement("div");
                bodyParent.classList.add('basic-content-bdy', 'margin-img-portion-only','cstm-content-body')
                bodyParent.style.height = elem.Height;
                bodyParent.style.paddingLeft = elem.LeftMargin;
                bodyParent.style.paddingRight = elem.RightMargin;
  
                var body = document.createElement("div");
                body.classList.add("fr-view");

                var ftr = document.createElement("div");
                ftr.classList.add("bx-read-more-ftr");
                var SpanFull = document.createElement('span');
                SpanFull.id = elem.ContentId;
                SpanFull.innerHTML = "See Full Page";
                ftr.appendChild(SpanFull);
  
                const heading = document.createElement("h6");
                heading.innerText = elem.Title
                head.appendChild(heading);
                body.innerHTML = elem.ContentText;
  
                bodyParent.appendChild(body);
                card.appendChild(head);
                card.appendChild(bodyParent);
                card.appendChild(ftr);
                smallcol.appendChild(card);
                smallcolrow.appendChild(smallcol);
  
              }
              this.mainDiv.appendChild(smallcolrow);
              
            }
  
          } else {
            let smallcolrow = document.createElement("div");
            smallcolrow.classList.add('row');
            if (elem.ShowColumn == 2) {
              var smallcol = document.createElement("div");
              smallcol.classList.add("col-sm-6");
            
              var card = document.createElement("div");
              card.classList.add("basic-content-bx", "white-bx-shadow", "mt-2",'view-page-content-bx');
  
              var head = document.createElement("div");
              head.classList.add("basic-content-hdr");
  
              const bodyParent = document.createElement("div");
              bodyParent.classList.add('basic-content-bdy', 'margin-img-portion-only','cstm-content-body')
              bodyParent.style.height = elem.Height;
              bodyParent.style.paddingLeft = elem.LeftMargin;
              bodyParent.style.paddingRight = elem.RightMargin;
  
              var body = document.createElement("div");
              body.classList.add("fr-view");

              var ftr = document.createElement("div");
              ftr.classList.add("bx-read-more-ftr");
              var SpanFull = document.createElement('span');
              SpanFull.id = elem.ContentId;
              SpanFull.innerHTML = "See Full Page";
              ftr.appendChild(SpanFull);
  
              // title heading class
              const heading = document.createElement("h6");
              heading.innerText = elem.Title;
              head.appendChild(heading);
  
              body.innerHTML = elem.ContentText;
              bodyParent.appendChild(body);
              card.appendChild(head);
              card.appendChild(bodyParent);
              card.appendChild(ftr);
              smallcol.appendChild(card);
  
              smallcolrow.appendChild(smallcol);
            } else {
              var smallcol = document.createElement("div");
              smallcol.classList.add("col-sm-12","newclass");
  
              var card = document.createElement("div");
              card.classList.add("basic-content-bx", "white-bx-shadow", "mt-2",'view-page-content-bx');
  
              var head = document.createElement("div");
              head.classList.add("basic-content-hdr");
  
              const bodyParent = document.createElement("div");
              bodyParent.classList.add('basic-content-bdy', 'margin-img-portion-only','cstm-content-body')
              bodyParent.style.height = elem.Height;
              bodyParent.style.paddingLeft = elem.LeftMargin;
              bodyParent.style.paddingRight = elem.RightMargin;
  
              var body = document.createElement("div");
              body.classList.add("fr-view");
  
              var ftr = document.createElement("div");
              ftr.classList.add("bx-read-more-ftr");
              var SpanFull = document.createElement('span');
              SpanFull.id = elem.ContentId;
              SpanFull.innerHTML = "See Full Page";
              ftr.appendChild(SpanFull);

              const heading = document.createElement("h6");
              heading.innerText = elem.Title;
              head.appendChild(heading);
              body.innerHTML = elem.ContentText;
              bodyParent.appendChild(body);
              card.appendChild(head);
              card.appendChild(bodyParent);
              card.appendChild(ftr);
              smallcol.appendChild(card);
              smallcolrow.appendChild(smallcol);
  
            }
            this.mainDiv.appendChild(smallcolrow);
          }
         
          setTimeout(() => {
            const btnRead = document.getElementById(elem.ContentId);
            btnRead.addEventListener('click', (() => this.readmoreContent(elem.ContentId,elem.TitleDash)) as EventListener);
  
          }, 1000);
  
        })
       
        Array.from(this.mainDiv.childNodes).forEach((element, i) => {
          if (element.childNodes.length == 1 && element.childNodes[0].parentElement.firstElementChild.className == 'col-sm-6') {
            element.childNodes[0].parentElement.classList.add('extraclass');
  
          }
          else if (element.childNodes.length > 1 && element.childNodes[0].parentElement.firstElementChild.className == 'col-sm-6') {
            element.childNodes[0].parentElement.classList.add('coloumn-css');
          }
        });
      
      // else
      //   this.iscontent = false;

        // if(this.isContent === true && this.viewPageModel.ContentList.)

        if (this.isVideo === true)
        this.isDisplay = true;

      //  if(this.IsContentDisplay === true)
      //   this.isDisplay = true;
      // else
      //   this.isDisplay = false;

      if (this.viewPageModel.PdfList.length > 0)
        this.ispdf = true;
      else
        this.ispdf = false;

      if (this.viewPageModel.HeaderImage !== null && this.viewPageModel.HeaderImage !== '' && this.viewPageModel.IsImageDisplay !== false)
        this.isheaderImage = true
      
      else
        this.isheaderImage = false;
 
      let url = this.appSettingService.getImageUrl();
      if (response.responseData.Bloglist.length > 0) {
        this.isblog = true;
        response.responseData.Bloglist.forEach(element => {
          this.BlogListResult.push(
            {
              Name: element.Name,
              degreename: element.degreename,
              PostedDate: element.PostedDate,
              Title: element.Title,
              Description: element.Description,
              ImagePath: url + "/" + element.ImagePath,
              Id: element.Id,
              providerImage: url + "/" + element.providerImage,
              IsActive: element.IsActive == false ? false : true,
              IsInActive: element.IsActive == true ? false : true,
              emptyImage:element.ImagePath==null?true:false
            })
        });
      }
      else {
        this.isblog = false;
      }

      this.spinnerService.hide();
    }, err => {
      this.toastr.error('Something went wrong');
      this.spinnerService.hide();
    });
  }

  readmoreContent(id, title) {
   
    localStorage.setItem('isViewPage', 'true');
    if (id !== undefined) {
      localStorage.setItem('contentId', id);
      localStorage.setItem('isContent', 'true');
      this.router.navigate(['/mus-module/readmorecontent/'  +id, title]);
    } else {
      localStorage.setItem('isContent', 'false');
      this.router.navigate(['/mus-module/readmorecontent/' +id, title]);
    }
  }

  FullBlog(id) {
    localStorage.setItem("MusBlogId", id);
    this.router.navigate(['/mus-module/readmoreblog']);
  }

  seeMoreVideos() {
    this.router.navigate(['/mus-module/seemorevideos']);
  }

  seeMoreDocument() {
    this.router.navigate(['/mus-module/seemoredocument']);
  }
  
  // IsFullWidthHeight(){
  //   if(this.viewPageModel.FullWidth === true && this.viewPageModel.FullHeight === true){
  //     this.cssClass = "basic-content-bx white-bx-shadow view-blg-hdr full-height-width-img"; 
  //   }
  //   else if(this.viewPageModel.FullWidth === true && this.viewPageModel.FullHeight === false){
  //     this.cssClass ="basic-content-bx white-bx-shadow view-blg-hdr full-width-img";
  //   }
  //   else if(this.viewPageModel.FullWidth === false && this.viewPageModel.FullHeight === true){
  //     this.cssClass = "basic-content-bx white-bx-shadow view-blg-hdr full-height-img" ;
  //   }
  //   else{
  //     this.cssClass = "basic-content-bx white-bx-shadow view-blg-hdr";
  //   }
  // }
}
