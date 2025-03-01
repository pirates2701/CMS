import { Component, OnInit, NgZone, ElementRef, ViewChild, Inject } from '@angular/core';
import { NgxCarousel } from 'ngx-carousel';
import { FormControl } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { ConsumerService } from '../../Services/ConsumerService';
import { AppSettingsService } from '../../Services/App-settings.Service';
import 'rxjs/add/operator/debounceTime';
import 'rxjs/add/operator/map';
import { } from 'googlemaps';
import { AgmCoreModule, MapsAPILoader } from '@agm/core';
import { element } from 'protractor';
import { Observable } from 'rxjs/Observable';
import { startWith } from 'rxjs/operators/startWith';
import { map } from 'rxjs/operators/map';
import { state } from '@angular/animations';
import { MasterTagResult, BlogsResult } from '../../Models/ConsumerModel';
import { MasterTags } from '../../Enum/Enums';
import { DialogContentExample } from '../../components/Dialog/Dialog.Component';
import { Validators, FormGroup, FormBuilder } from '@angular/forms';
import { marker } from '../../Models/ConsumerModel';
import { parse } from 'url';
import { AdminService } from '../../Services/AdminService';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { ToastrService } from 'ngx-toastr';
import { ShareblogformComponent } from '../../components/shareblogform/shareblogform.component';
import { SignupPopupComponent } from '../../components/signup-popup/signup-popup.component';
import { DOCUMENT } from '@angular/platform-browser';
import { Meta, Title } from '@angular/platform-browser';
import { environment } from '../../../environments/environment';
//import { scrollTo } from 'ng2-utils';
@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  //#region "Scroll"
  @ViewChild("searchmap")
  public searchElementRefMap: ElementRef;
  // lat: number = 51.678418;
  // lng: number = 7.809007;
  lat: number = 45.5122;
  lng: number = -122.6587;
  // lat = [];
  // lng = [];
  zoom: number = 6.8;
  // markers: marker[];
  // lat: number = 51.673858;
  // lng: number = 7.815982;
  id = 's1';
  @ViewChild("search")
  public searchElementRef: ElementRef;
  public latitude: number;
  public longitude: number;
  public searchControl: FormControl;
  public searchMapControl = new FormControl();
  // hid = 'h1'; wid='w1';
  scrollTo(selector, parentSelector, horizontal) {
    //  scrollTo(
    //    selector,       // scroll to this
    //    parentSelector, // scroll within (null if window scrolling)
    //    horizontal,     // is it horizontal scrolling
    //    0               // distance from top or left
    //  );
  }

  //  scrollEvent(e){
  //  }
  //#endregion

  InsuranceModel;
  MasterTagseData: MasterTagResult[];
  ProblemListData: FormControl = new FormControl();
  InsuranceListData: FormControl = new FormControl();
  MasterTagResult = [];
  ProblemList = [];
  Insurance = [];
  imgags: any[];
  MasterNameModel: any;
  public carouselTileOne: NgxCarousel;
  public carouselTileOneItems: Array<any> = [];
  filteredProblems: Observable<any[]>;
  insuranceDropdown: Observable<any[]>;
  BlogseData: BlogsResult[];
  BlogsResult = [];
  ShareBlogEmail: any;
  QuickSearch: FormGroup;
  public href: string = "";
  public link: string = "";
  BlogId: any;
  TherapistList = [];
  ProblemMasterCodeID = [];
  InsuranceMasterCodeID = [];
  pagecontentid: string = null;
  pageid: string = null;
  @ViewChild('TemplateScreeningWithoutCode') diagScreening: DialogContentExample;
  @ViewChild('TemplateShare') diagForgetPass: ShareblogformComponent;
  @ViewChild('signupPopup') diagSignup: SignupPopupComponent;

  constructor(@Inject(DOCUMENT) private document: Document, private ConsumerService: ConsumerService, private setting: AppSettingsService, private router: Router, private mapsAPILoader: MapsAPILoader,
    private ngZone: NgZone, private fb: FormBuilder, private AdminService: AdminService, private spinnerService: Ng4LoadingSpinnerService, private toastr: ToastrService, private meta: Meta, private title: Title) {

    localStorage.setItem("ProblemMasterCode", "")
    localStorage.setItem("InsuranceMasterCode", "")
    localStorage.setItem("latitude", "")
    localStorage.setItem("longitude", "")
    localStorage.setItem("ProvideOnlineAppointment", "")
    localStorage.setItem("ProblemMasterName", "")
    localStorage.setItem("InsuranceMasterName", "")
    localStorage.setItem("Zipcode", "")
    localStorage.setItem("QSearchFirstName", "");
    localStorage.setItem("QSearchLastName", "")
    this.ConsumerService.MasterTagList(this.setting.getBaseUrl() + 'ConsumerHome/HomeLandingData').subscribe(response => {
      response.data.MasterData.forEach(element => {
        this.MasterTagseData = response.data.MasterData;
        this.MasterTagResult.push({
          TypeCode: element.TypeCode,
          TypeName: element.TypeName,
          MasterName: element.MasterName,
          MasterCode: element.MasterCode
        })
        if (element.TypeCode == MasterTags.CommonProblems) {
          this.ProblemList.push(element);
        }
        if (element.TypeCode == MasterTags.Insurance) {
          this.Insurance.push(element);
        }

      })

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
            letters: element.letters,
            ProviderUrl: this.setting.webUrl() + "providerinfo" + "/" + element.URL,
            emptyImage: element.ImagePath == null ? true : false
          }


        )
      });

    });
    this.ConsumerService.GetLatitudelongitude(this.setting.getBaseUrl() + 'ConsumerHome/GetProvidersLatitudeLongitude').subscribe(response => {
      response.data.ProviderLocationModel.forEach(element => {
        //this.lat.push(element.Latitude);
        //this.lng.push(element.Longitude);
        this.initialize();
        this.markers.push({
          lat: parseFloat(element.Latitude),
          lng: parseFloat(element.Longitude),
          label: element.Address1 + ' ' + element.City1 + ' ' + element.State,
          providerName: element.ProviderName,
          providerId: element.ProviderId,
          providerURL: element.URL,
          draggable: true
        });
      });
    });

    this.filteredProblems = this.ProblemListData.valueChanges
      .pipe(
        startWith(''),
        map(prblm => prblm ? this.filterStates(prblm) : this.ProblemList.slice())
      );
    this.insuranceDropdown = this.InsuranceListData.valueChanges
      .pipe(
        startWith(''),
        map(prblm => prblm ? this.filterInsuranceDropdown(prblm) : this.Insurance.slice())
      );
    this.QuickSearch = this.fb.group({
      ZipCode: [null],
      InsuranceModel: [null],
      MasterNameModel: [null],
      FirstName: [null],
      LastName: [null]
    });
    this.GetAllActiveFeatureTherapist();
    let url = this.document.location.href;

    // this.meta.addTags([
    //   {name: 'description', content: 'Home page of SEO friendly app'},
    //   {name: 'author', content: 'buttercms'},
    //   {name: 'keywords', content: 'Angular, ButterCMS'}
    // ]);
    // this.setTitle('Home Page');
  }
  public setTitle(newTitle: string) {
    this.title.setTitle(newTitle);
  }
  filterInsuranceDropdown(MasterName: string) {
    return this.Insurance.filter(ins =>
      ins.MasterName.toLowerCase().indexOf(MasterName.toLowerCase()) === 0);
  }
  filterStates(MasterName: string) {


    return this.ProblemList.filter(prbl =>
      prbl.MasterName != null && prbl.MasterName.toLowerCase().indexOf(MasterName.toLowerCase()) === 0);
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
  OpenSignupPopup() {
    this.diagSignup.openDialog();
  }
  SendEmail() {
    this.spinnerService.show();
    this.BlogId = localStorage.getItem("BlogId");
    this.ConsumerService.SendBlogEmail(this.setting.getBaseUrl() + 'ConsumerHome/BlogShareSendEmail?Email=' + this.ShareBlogEmail + '&BlogId=' + this.BlogId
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
        this.toastr.success("Error occured");
        this.spinnerService.hide();
      }
    })
  }
  initialize() {
    // this.markers = {
    //   lat: null,
    //   lng: null,
    //   label: null,
    //   draggable: null,
    // }
    // this.markers.forEach(element=>{
    //   element.draggable=null,
    //   element.label=null,
    //   element.lat=null,
    //   element.lng
    // });
  }
  ngOnInit() {

    //set current position
    //this.setCurrentPosition();

    //load Places Autocomplete
    this.mapsAPILoader.load().then(() => {

      let autocomplete = new google.maps.places.Autocomplete(this.searchElementRefMap.nativeElement, {
        types: ["address"]
      });
      autocomplete.addListener("place_changed", () => {
        this.ngZone.run(() => {
          //get the place result
          let place: google.maps.places.PlaceResult = autocomplete.getPlace();

          //verify result
          if (place.geometry === undefined || place.geometry === null) {
            return;
          }

          //set latitude, longitude and zoom
          this.lat = place.geometry.location.lat();
          this.lng = place.geometry.location.lng();
          this.zoom = 18;
        });
      });
    });
    this.InsuranceModel = "";

    this.imgags = [{ img: 'assets/img/ban-provider-1.png', text: 'Satisfaction & Outcomes' },
    { img: 'assets/img/ban-provider-2.png', text: 'Patient Satisfaction' },
    { img: 'assets/img/ban-provider-3.png', text: 'Featured Therapist' },
    { img: 'assets/img/ban-provider-4.png', text: 'No-cost Screening' },
    ];

    this.carouselTileOne = {
      grid: { xs: 1, sm: 3, md: 3, lg: 3, all: 0 },
      speed: 1500,
      interval: 3000,
      loop: true,
      touch: true,
      easing: 'ease',
      animation: 'lazy',
      load: 1,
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
      }
    };
    this.carouselTileOneLoad();


    //create search FormControl
    this.searchControl = new FormControl();

    //set current position
    //this.setCurrentPosition();

    //load Places Autocomplete
    // this.mapsAPILoader.load().then(() => {
    //   let autocomplete = new google.maps.places.Autocomplete(this.searchElementRef.nativeElement, {
    //     types: ["address"]
    //   });
    //   autocomplete.addListener("place_changed", () => {
    //     this.ngZone.run(() => {
    //       //get the place result
    //       let place: google.maps.places.PlaceResult = autocomplete.getPlace();

    //       //verify result
    //       if (place.geometry === undefined || place.geometry === null) {
    //         return;
    //       }
    //       //set latitude, longitude and zoom
    //       this.latitude = place.geometry.location.lat();
    //       this.longitude = place.geometry.location.lng();

    //       this.zoom = 12;
    //     });
    //   });
    // });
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
  // QuickSearch(InsuranceModel, MasterNameModel,ZipCode) {

  //   //if (InsuranceModel != "undefined" || InsuranceModel != "") {
  //     let ProblemMasterCodeID = this.ProblemList.filter(function (element) {
  //       // if (element.TypeCode == 1)
  //       return (element.MasterName === InsuranceModel)
  //     });
  //     let InsuranceMasterCodeID = this.Insurance.filter(function (element) {
  //       return (element.MasterName === MasterNameModel)
  //     });
  //       if(ProblemMasterCodeID.length>0)
  //       localStorage.setItem("ProblemMasterCode",ProblemMasterCodeID[0].MasterCode)
  //       localStorage.setItem("ProblemMasterName",InsuranceModel)
  //       if(InsuranceMasterCodeID.length>0)
  //       localStorage.setItem("InsuranceMasterCode",InsuranceMasterCodeID[0].MasterCode)
  //       localStorage.setItem("InsuranceMasterName",MasterNameModel)
  //       // if(this.latitude!=undefined)
  //       // localStorage.setItem("latitude",(this.latitude).toString())
  //       // if(this.longitude!=undefined)
  //       // localStorage.setItem("longitude",(this.longitude).toString())
  //       if(this.ZipCode!=undefined)
  //       localStorage.setItem("Zipcode",this.ZipCode);
  //       if(this)
  //       this.router.navigate(['/searchresult']);

  //   //}

  // }
  QuickSearchSubmit(model) {


    if (model.InsuranceModel != "") {
      this.ProblemMasterCodeID = this.ProblemList.filter(function (element) {
        // if (element.TypeCode == 1)
        return (element.MasterName === model.InsuranceModel)
      });
    }
    if (model.MasterNameModel != "") {
      this.InsuranceMasterCodeID = this.Insurance.filter(function (element) {
        return (element.MasterName === model.MasterNameModel)
      });
    }
    if (this.ProblemMasterCodeID.length > 0)
      localStorage.setItem("ProblemMasterCode", this.ProblemMasterCodeID[0].MasterCode)
    localStorage.setItem("ProblemMasterName", model.InsuranceModel)
    if (this.InsuranceMasterCodeID.length > 0)
      localStorage.setItem("InsuranceMasterCode", this.InsuranceMasterCodeID[0].MasterCode)
    localStorage.setItem("InsuranceMasterName", model.MasterNameModel)
    if (model.FirstName != null)
      localStorage.setItem("QSearchFirstName", model.FirstName);
    if (model.LastName != null)
      localStorage.setItem("QSearchLastName", model.LastName)
    // if(this.latitude!=undefined)
    // localStorage.setItem("latitude",(this.latitude).toString())
    // if(this.longitude!=undefined)
    // localStorage.setItem("longitude",(this.longitude).toString())
    if (model.ZipCode != undefined)
      localStorage.setItem("Zipcode", model.ZipCode);
    if (this)
      this.router.navigate(['/searchresult']);
  }
  FullBlog(id, Title) {
    var DashTitle = Title.replace(/\s/g, "-");
    // var DashTitle = DashTitle1.split(' ').filter(function(item) {
    //   item = item ? item.replace(/' '/g, ''): item
    //   return item;
    // }).join('-');
    localStorage.setItem("BlogId", id);
    this.router.navigate(['/blogdetail/' + id + '/' + DashTitle]);
  }
  ScreeningWithoutCode() {
    this.diagScreening.openDialog();
  }
  ProvidersWithOnlineApp() {
    localStorage.setItem("ProvideOnlineAppointment", "true")
    this.router.navigate(['/searchresult']);
  }
  markers: marker[] = [
    // {
    //   lat: 51.673858,
    //   lng: 7.815982,
    //   label: 'A',
    //   draggable: true
    // },
    // {
    //   lat: 51.373858,
    //   lng: 7.215982,
    //   label: 'B',
    //   draggable: false
    // },
    // {
    //   lat: 51.723858,
    //   lng: 7.895982,
    //   label: 'C',
    //   draggable: true
    // }
  ]
  OpenStaticPage(PageContent) {
    // localStorage.setItem('PageContent',PageContent);
    // let url: string = "ConsumerStaticpage/" + PageContent;
    // this.router.navigateByUrl(url);
    this.spinnerService.show();
    this.pageid = this.getPageContentId(PageContent);
    //localStorage.setItem('PageContent', PageContent);
    localStorage.setItem('PageContent', this.pageid);
    let url: string = "ConsumerStaticpage/" + PageContent;
    this.router.navigateByUrl(url);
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
      case 'Urgent-Appointments':
        this.pagecontentid = '100';
        break;
      default: 0;
    }
    return this.pagecontentid;
  }
  GetAllActiveFeatureTherapist() {
    this.AdminService.GetAllActiveFeatureTherapist(this.setting.getBaseUrl() + 'StaticPages/GetAllActiveFeatureTherapist').subscribe(response => {
      response.data.FeatureTherapistModel.forEach(element => {

        this.TherapistList.push(
          {
            ProviderUsersId: element.ProviderUsersId,
            Id: element.Id,
            About: element.About,
            Photo: this.setting.getImageUrl() + "/" + element.Photo,
            Name: element.Name,
            Url: element.Url
          }

        )
      });

    });

  }
  Close() {
    this.diagForgetPass.onNoClick();
  }
  FullTherapist(id, url) {
    localStorage.setItem("TherapistId", id);
    this.router.navigate(['/featuredfulldetails/' + id + '/' + url]);
  }
  private setCurrentPosition() {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition((position) => {
        this.lat = position.coords.latitude;
        this.lng = position.coords.longitude;
        this.zoom = 18;
      });
    }
  }

  ShowProviderInformation(id, URL) {
    localStorage.setItem("ProviderInfoId", id)
    let url = "providerinfo/" + URL;
    this.router.navigateByUrl(url);
  }

  // OpenArticleHistory() {
  //   debugger
  //   window.open(environment.webUrl + "SendArticlesToLegislator", "_blank");
  // }


  // public findSelectedLocationMap(){
  //   
  //   this.mapsAPILoader.load().then(() => {

  //      
  //     let autocomplete = new google.maps.places.Autocomplete(this.searchElementRefMap.nativeElement, {
  //       types: ["address"]
  //     });
  //     autocomplete.addListener("place_changed", () => {
  //       this.ngZone.run(() => {
  //         let place: google.maps.places.PlaceResult = autocomplete.getPlace();
  //         if (place.geometry === undefined || place.geometry === null) {
  //           return;
  //         }
  //         this.lat = place.geometry.location.lat();
  //         this.lng = place.geometry.location.lng();
  //         this.zoom = 3;
  //       });
  //     });
  //   });

  // }
}

// interface marker {
//   lat: number;
//   lng: number;
//   label?: string;
//   draggable: boolean;
// }
