import { Component, OnInit } from '@angular/core';
import { CardModel, ViewPageModel } from '../../mus/ViewModel/viewPageModel';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { Router } from '@angular/router';
import { DomSanitizer } from '@angular/platform-browser';
import { AppSettingsService } from '../../Services/App-settings.Service';
import { ProviderService } from '../../Services/Provider.Service';
import { debug } from 'util';
import { SeoserviceService } from '../../Services/seoservice.service';

@Component({
  selector: 'app-mushome',
  templateUrl: './mushome.component.html',
  styleUrls: ['./mushome.component.scss']
})
export class MushomeComponent implements OnInit {

  cardModel: CardModel = {};
  viewPageModel: ViewPageModel = {}
  video: any;
  BlogListResult = [];
  headerImage: any;
  iscontent = false;
  isContent = false;
  isVideo = false;
  isblog = false;
  ispdf = false;
  isheaderContent = false;
  isheaderImage = false;
  musSiteId: string;
  showContent = false;
  backgroundColor: string;
  currentURL: string;
  cssClass: string;
  //isMuslink = false;

  mainDiv: HTMLDivElement;
  constructor(private spinnerService: Ng4LoadingSpinnerService, private router: Router,
    private _DomSanitizer: DomSanitizer, private appSettingService: AppSettingsService,
    private providerService: ProviderService, private seoserviceService: SeoserviceService) {

    this.currentURL = window.location.origin;
    this.currentURL = this.currentURL.replace('https://', '');
    this.currentURL = this.currentURL.replace('http://', '');
    this.currentURL = this.currentURL.replace('https://www.', '');
    this.currentURL = this.currentURL.replace('http://www.', '');
    this.currentURL = this.currentURL.replace('www.', '');
    this.mainDiv = document.createElement('div');

    this.seoserviceService.setPageTitle(this.currentURL);
  }

  ngOnInit() {

    this.spinnerService.show();
    this.GetAllRecordForViewPageByName();

  }

  // GetMusFlagByDomainName() {
  //   this.providerService.GetMusFlagByDomainName(this.appSettingService.getBaseUrl() + 'MUS/GetMusFlagByDomainName?SiteName=' + this.currentURL).subscribe(response => {

  //     if (response.responseData !== null) {
  //       if (response.responseData.isMusLink) {
  //         if (response.responseData.isDomainName) {
  //           this.GetAllRecordForViewPageByName();
  //         }
  //         else {
  //           this.router.navigate(['/mussiteunderconstruction']);
  //           this.spinnerService.hide();
  //         }
  //       }
  //       else {
  //         this.router.navigate(['/mussiteunderconstruction']);
  //         this.spinnerService.hide();
  //       }
  //     }
  //     else {
  //       this.router.navigate(['/mussiteunderconstruction']);
  //       this.spinnerService.hide();
  //     }
  //   }, err => {
  //     this.spinnerService.hide();
  //   });
  // }

  checkSitePermission(response) {
    let flag = true;
    if (response.responseData !== null) {
      if (response.responseData.isMusLink) {
        if (!response.responseData.isDomainName) {
          this.router.navigate(['/mussiteunderconstruction']);
          this.spinnerService.hide();
          flag = false;
        }
      }
      else {
        this.router.navigate(['/mussiteunderconstruction']);
        this.spinnerService.hide();
        flag = false;
      }
    }
    else {
      this.router.navigate(['/mussiteunderconstruction']);
      this.spinnerService.hide();
      flag = false;
    }
    return flag;
  }

  GetAllRecordForViewPageByName() {
    // this.currentURL = 'drmichaelconner.com';
    this.providerService.GetAllRecordForViewPageByName(this.appSettingService.getBaseUrl() + 'MUS/GetAllRecordForViewPageByName?SiteName=' + this.currentURL).subscribe(response => {

      if (!this.checkSitePermission(response)) {
        return;
      }

      this.seoserviceService.setPageTitle(response.responseData.SEOTitle);
      this.seoserviceService.updateDescription(response.responseData.SEODescription);

      this.showContent = true;
      this.viewPageModel = response.responseData;
      this.video = this._DomSanitizer.bypassSecurityTrustHtml(response.responseData.Video);
      this.backgroundColor = response.responseData.PageColor;
      this.isVideo = response.responseData.IsVideoDisplay;
      this.isContent = response.responseData.IsContentDisplay;
      localStorage.setItem('backgroundColor', this.backgroundColor);
      this.musSiteId = response.responseData.MusSiteId;
      this.headerImage = this._DomSanitizer.bypassSecurityTrustHtml(response.responseData.HeaderImage);
      if (this.viewPageModel.HeaderContentText !== null && this.viewPageModel.HeaderContentText !== '' && this.isContent !== false)
        this.isheaderContent = true;
      else
        this.isheaderContent = false;
      // if (response.responseData.Video !== null && response.responseData.Video !== undefined)
      //   this.isVideo = true;
      // else
      //   this.isVideo = false

      if (this.viewPageModel.CardText === null) {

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
                bodyParent.classList.add('basic-content-bdy', 'margin-img-portion-only', 'cstm-content-body');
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

                this.mainDiv.lastChild.appendChild(smallcol);

                // this.mainDiv.appendChild(smallcolrow);

              } else {
                var smallcol = document.createElement("div");
                smallcol.classList.add("col-sm-12", "newclass");

                var card = document.createElement("div");
                card.classList.add("basic-content-bx", "white-bx-shadow", "mt-2", "view-page-content-bx");

                var head = document.createElement("div");
                head.classList.add("basic-content-hdr");

                const bodyParent = document.createElement("div");
                bodyParent.classList.add('basic-content-bdy', 'margin-img-portion-only', 'cstm-content-body')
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
                card.classList.add("basic-content-bx", "white-bx-shadow", "mt-2", "view-page-content-bx");

                var head = document.createElement("div");
                head.classList.add("basic-content-hdr");

                const bodyParent = document.createElement("div");
                bodyParent.classList.add('basic-content-bdy', 'margin-img-portion-only', 'cstm-content-body');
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
                smallcol.classList.add("col-sm-12", "newclass");

                var card = document.createElement("div");
                card.classList.add("basic-content-bx", "white-bx-shadow", "mt-2", "view-page-content-bx");

                var head = document.createElement("div");
                head.classList.add("basic-content-hdr");

                const bodyParent = document.createElement("div");
                bodyParent.classList.add('basic-content-bdy', 'margin-img-portion-only', 'cstm-content-body')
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
              card.classList.add("basic-content-bx", "white-bx-shadow", "mt-2", 'view-page-content-bx');

              var head = document.createElement("div");
              head.classList.add("basic-content-hdr");

              const bodyParent = document.createElement("div");
              bodyParent.classList.add('basic-content-bdy', 'margin-img-portion-only', 'cstm-content-body')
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
              smallcol.classList.add("col-sm-12", "newclass");

              var card = document.createElement("div");
              card.classList.add("basic-content-bx", "white-bx-shadow", "mt-2", 'view-page-content-bx');

              var head = document.createElement("div");
              head.classList.add("basic-content-hdr");

              const bodyParent = document.createElement("div");
              bodyParent.classList.add('basic-content-bdy', 'margin-img-portion-only', 'cstm-content-body')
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
            btnRead.addEventListener('click', (() => this.readmoreContent(elem.ContentId, elem.TitleDash)) as EventListener);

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
      }
      else {
        this.iscontent = true;
        this.mainDiv.innerHTML = this.viewPageModel.CardText;
        this.viewPageModel.ContentList.forEach((elem, i) => {
          setTimeout(() => {
            const btnRead = document.getElementById(elem.ContentId);
            btnRead.addEventListener('click', (() => this.readmoreContent(elem.ContentId, elem.TitleDash)) as EventListener);
          }, 1000);
        });
      }

      // else
      //   this.iscontent = false;

      if (this.viewPageModel.PdfList.length > 0)
        this.ispdf = true;
      else
        this.ispdf = false;

      if (this.viewPageModel.HeaderImage !== null && this.viewPageModel.HeaderImage !== '' && this.viewPageModel.IsImageDisplay !== false)
        this.isheaderImage = true
      else
        this.isheaderImage = false;

      let url = this.appSettingService.getImageUrl();
      //this.headerImage = url + "/" + this.viewPageModel.HeaderImage;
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
              emptyImage: element.ImagePath == null ? true : false
            })
        });
      }
      else {
        this.isblog = false;
      }

      if (this.viewPageModel.CardText === null) {
        this.cardModel.MusSiteId = this.musSiteId;
        this.cardModel.CardText = this.mainDiv.innerHTML;
        this.providerService.UpdateCardText(this.appSettingService.getBaseUrl() + 'MUS/UpdateCardText', this.cardModel).subscribe(response => {
        }, err => {
          this.spinnerService.hide();
        });
      }
      this.spinnerService.hide();
    }, err => {
      this.spinnerService.hide();
    });
  }

  readmoreContent(id, title) {
    localStorage.setItem('isViewPage', 'true');
    if (id !== undefined) {
      localStorage.setItem('contentId', id);
      localStorage.setItem('isContent', 'true');
      // this.router.navigate(['/musreadmorecontent/' + id, title]);
      this.router.navigate(['/content/' + id, title]);
    } else {
      localStorage.setItem('isContent', 'false');
      // this.router.navigate(['/musreadmorecontent/' +id, title]);
      this.router.navigate(['/content/' + id, title]);
    }
  }

  FullBlog(id) {
    localStorage.setItem("MusBlogId", id);
    localStorage.setItem('musSiteId', this.musSiteId);
    this.router.navigate(['/musreadmoreblogs']);
  }

  seeMoreVideos() {
    this.router.navigate(['/musreadmorevideos/' + this.musSiteId]);
  }

  seeMoreDocument() {
    this.router.navigate(['/musreadmoredocument/' + this.musSiteId]);
  }

  // IsFullWidthHeight() {
  //   if (this.viewPageModel.FullWidth === true && this.viewPageModel.FullHeight === true) {

  //     this.cssClass = "basic-content-bx white-bx-shadow view-blg-hdr full-height-width-img";
  //   }
  //   else if (this.viewPageModel.FullWidth === true && this.viewPageModel.FullHeight === false) {

  //     this.cssClass = "basic-content-bx white-bx-shadow view-blg-hdr full-width-img";
  //   }
  //   else if (this.viewPageModel.FullWidth === false && this.viewPageModel.FullHeight === true) {

  //     this.cssClass = "basic-content-bx white-bx-shadow view-blg-hdr full-height-img";
  //   }
  //   else {
  //     this.cssClass = "basic-content-bx white-bx-shadow view-blg-hdr";
  //   }
  // }
}
