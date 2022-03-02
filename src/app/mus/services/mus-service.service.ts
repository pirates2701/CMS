import { Injectable } from '@angular/core';
import { Http } from '@angular/http';
import { AddMusBlogModel, MusBlogsModel } from '../ViewModel/musblog';
import { MUSImageVideoModel, MUSBasicContentModel, UploadHeaderImage, AddContentsModel, UpdateContentModel, DeleteContentModel, ActiveDeActiveModel, SequanceChangeModel, HeaderContentModel, SelectedColorModel, MUSModelForTitle, SEODetailModel } from '../ViewModel/uploadPhotoVideo';
import { MusUploadPdfModel, DeletePdfRecordModel, UpdatePdfModel } from '../ViewModel/uploadPdf';
import { Subject } from 'rxjs';
import { HttpHeaders, HttpClient } from '@angular/common/http';


@Injectable()
export class MusServiceService {

  public componentMethodCallSource = new Subject<any>();
  // Observable string streams
  componentMethodCalled$ = this.componentMethodCallSource.asObservable();
  constructor(private http: Http, private httpclient: HttpClient) { }

  GetMusBlog(url: any, musblog: MusBlogsModel) {
    //var obj = { Id: musblog };
    return this.http.post(url, musblog).map(res => {
      return res.json()
    });
  }

  AddMusBlog(url: any, addblog: AddMusBlogModel) {
    return this.http.post(url, addblog).map(res => {
      return res.json()
    });
  }

  DeleteMUSBlog(url: any, MUSBlogId: any) {
    var obj = { Id: MUSBlogId };
    return this.http.post(url, obj).map(res => {
      return res.json()
    });
  }

  SaveMUSImageVideo(url: any, model: MUSImageVideoModel) {
    return this.http.post(url, model).map(res => {
      return res.json()
    });
  }

  GetMUSImageVideo(url: any) {
    return this.http.get(url).map(res => {
      return res.json()
    });
  }

  GetMUSContents(url: any) {
    return this.http.get(url,).map(res => {
      return res.json()
    });
  }

  GetMUSContentsById(url: any) {
    return this.http.get(url).map(res => {
      return res.json()
    });
  }

  GetMUSContentsByTitle( title:string) {
    return this.http.get(title).map(res => {
      return res.json()
    });
  }

  AddMUSContents(url: any, model: AddContentsModel) {
    return this.http.post(url, model).map(res => {
      return res.json()
    });
  }

  UpdateMUSContents(url: any, model: UpdateContentModel) {
    return this.http.post(url, model).map(res => {
      return res.json()
    });
  }

  DeleteMUSContents(url: any, model: DeleteContentModel) {
    return this.http.post(url, model).map(res => {
      return res.json()
    });
  }

  CopyBasicContent(url: any, model: DeleteContentModel) {
    return this.http.post(url, model).map(res => {
      return res.json()
    });
  }

  ActiveDeActiveContents(url: any, model: ActiveDeActiveModel) {
    return this.http.post(url, model).map(res => {
      return res.json()
    });
  }

  GetMUSBlogFullDetails(url: any, MusBlogId: any) {
    var obj = { Id: MusBlogId };
    return this.http.post(url, obj).map(res => {
      return res.json()
    });
  }

  UploadHeaderImage(url: any, model: UploadHeaderImage) {
    return this.http.post(url, model).map(res => {
      return res.json()
    });
  }

  GetHeaderImage(url: any) {
    return this.http.get(url).map(res => {
      return res.json()
    });
  }

  GetPdfList(url: any) {
    return this.http.get(url).map(res => {
      return res.json()
    });
  }

  SaveMusPdfs(url: any, model: MusUploadPdfModel) {
    return this.http.post(url, model).map(res => {
      return res.json()
    });
  }

  DeleteMusPdf(url: any, model: DeletePdfRecordModel) {
    return this.http.post(url, model).map(res => {
      return res.json()
    });
  }

  UpdateMusPdfName(url: any, model: UpdatePdfModel) {
    return this.http.post(url, model).map(res => {
      return res.json()
    });
  }

  SequenceChangeOfContent(url: any, model: SequanceChangeModel) {
    return this.http.post(url, model).map(res => {
      return res.json()
    });
  }

  GetAllRecordForViewPageById(url: any) {
    return this.http.get(url).map(res => {
      return res.json()
    });
  }

  GetAllRecordForViewPageByName(url: any,model: MUSModelForTitle) {
    return this.http.get(url).map(res => {
      return res.json()
    });
  }

  GetHeaderContentDetail(url: any) {
    return this.http.get(url).map(res => {
      return res.json()
    });
  }

  AddHeaderContent(url: any, model: HeaderContentModel) {
    return this.http.post(url, model).map(res => {
      return res.json()
    });
  }

  SaveSelectedColor(url: any, model: SelectedColorModel) {
    return this.http.post(url, model).map(res => {
      return res.json()
    });
  }

  GetSelectedColor(url: any) {
    return this.http.get(url).map(res => {
      return res.json()
    });
  }

  GetSEODetail(url: any) {
    return this.http.get(url).map(res => {
      return res.json()
    });
  }

  UpdateSEODetail(url: any, model: SEODetailModel) {
    return this.http.post(url, model).map(res => {
      return res.json()
    });
  }


  // domain(url: any) {
  //   return this.http.patch("https://api.godaddy.com/v1/domains/{domain}/records").map(res => {
  //     return res.json()
  //   });
  // }

  domain(idInvite: number, paymentdata) {

    let myHeaders = new HttpHeaders();
    myHeaders.append('Content-Type', 'application/json');     
    let url = `https://api.godaddy.com/v1/domains/{domain}/records`;
    let body = paymentdata;
    return this.httpclient.patch(url, body,{headers: myHeaders}).pipe(
      //catchError(this.handleError)
    );
  }

  GetMusHelpDetails(url: any) {
    return this.http.get(url).map(res => {
      return res.json()
    });
  }


}
