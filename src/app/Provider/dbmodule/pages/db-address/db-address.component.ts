import { Component, OnInit,ViewChild,ElementRef,NgZone } from '@angular/core';
import { ProviderService } from '../../../../Services/Provider.Service';
import { ToastrService } from 'ngx-toastr';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { ConsumerService } from '../../../../Services/ConsumerService';
import { AppSettingsService } from '../../../../Services/App-settings.Service';
import { AuthenticationService } from '../../../../Services/Authentication.Service';
import { FormBuilder, FormGroup, Validators, FormControl } from '@angular/forms';
import { MasterTags } from '../../../../Enum/Enums';
import { ProviderLocation } from '../../../../Models/Provider/ProviderModel';
import { AgmCoreModule, MapsAPILoader } from '@agm/core';
@Component({
  selector: 'app-db-address',
  templateUrl: './db-address.component.html',
  styleUrls: ['./db-address.component.scss']
})

export class DbAddressComponent implements OnInit {
  public mask = ['(', /[1-9]/, /\d/, /\d/, ')', ' ', /\d/, /\d/, /\d/, '-', /\d/, /\d/, /\d/, /\d/]
  providerUserId = localStorage.getItem("providerUserId");
  providerInformation: any = {};
  MasterTagResult = [];
  addressInfo: FormGroup;
  addressModel: ProviderLocation;
  StateList = [];
  public latitude: number;
  public longitude: number;
  public searchControl: FormControl;
  public zoom: number;
  public location:any;
  @ViewChild("search") searchElementRef: ElementRef;
  constructor(private providerService: ProviderService, private toasterService: ToastrService, private spinnerService: Ng4LoadingSpinnerService, private consumerService: ConsumerService, private appSettingService: AppSettingsService, private authenticationService: AuthenticationService, private formBuilder: FormBuilder, private mapsAPILoader: MapsAPILoader,private ngZone: NgZone) {
    this.initialize();
    this.spinnerService.show();
    this.providerService.GetProviderDetails(this.appSettingService.getBaseUrl() + 'GetCurrentLoginProviderDetails?providerUserId=' + this.providerUserId).subscribe(response => {
       
      this.providerInformation = response.data.CurrentLoginProviderViewModel[0];
      this.createAdressForm();
      this.spinnerService.hide();
    });
    this.consumerService.MasterTagList(this.appSettingService.getBaseUrl() + 'GetMasterTagForProvSignup').subscribe(response => {
      response.data.MasterData.forEach(element => {
        this.MasterTagResult.push({
          TypeCode: element.TypeCode,
          TypeName: element.TypeName,
          MasterName: element.MasterName,
          MasterCode: element.MasterCode
        })
      });
    });
    this.consumerService.StateList(this.appSettingService.getBaseUrl() + 'GetStateForProvSignUp').subscribe(response => {
       
      response.data.StateViewModel.forEach(element => {
        this.StateList.push(element);
      });;
    })
  }
  initialize() {
    this.addressInfo = this.formBuilder.group({
      address1: [''],
      state1: this.formBuilder.control(''),
      city1: [''],
      zip1: [''],
      phoneNumber1: [''],
      fax1: [''],
      address2: [''],
      state2: [''],
      city2: [''],
      zip2: [''],
      phoneNumber2: [''],
      fax2: [''],
      location:['']
    });
    this.addressModel = {
      Address1: null,
      Address2: null,
      Zip2: null,
      Zip1: null,
      FaxNumber1: null,
      FaxNumber2: null,
      PhoneNumber2: null,
      PhoneNumber1: null,
      State2Id: null,
      State1Id: null,
      City2: null,
      City1: null,
      Latitude: null,
      Longitude: null,
      Location:null,
    }
  }
  createAdressForm() {
     
    this.addressInfo = this.formBuilder.group({
      address1: [this.providerInformation.Address1, Validators.required],
      state1: this.formBuilder.control(this.providerInformation.State1Id, Validators.required),
      city1: [this.providerInformation.City1, Validators.required],
      zip1: [this.providerInformation.Zip1, Validators.required],
      phoneNumber1: [this.providerInformation.PhoneNumber1, Validators.required],
      fax1: [this.providerInformation.Fax1],
      address2: [this.providerInformation.Address2],
      state2: this.formBuilder.control(this.providerInformation.State2Id),
      city2: [this.providerInformation.City2],
      zip2: [this.providerInformation.Zip2],
      phoneNumber2: [this.providerInformation.PhoneNumber2],
      fax2: [this.providerInformation.Fax2],
      Latitude: [this.providerInformation.Latitude],
      Longitude: [this.providerInformation.Longitude],
      location:[this.providerInformation.Location]
    })
  }
  ngOnInit() {
     //create search FormControl
     this.searchControl = new FormControl();

     //set current position
     //this.setCurrentPosition();
 
     //load Places Autocomplete
     this.mapsAPILoader.load().then(() => {
       // let autocomplete = new google.maps.places.Autocomplete(this.searchElementRef.nativeElement, {
       //   types: ["address"]
       // });
       let autocomplete = new google.maps.places.Autocomplete(this.searchElementRef.nativeElement);
       autocomplete.addListener("place_changed", () => {
         this.ngZone.run(() => {
           //get the place result
            
           let place: google.maps.places.PlaceResult = autocomplete.getPlace();
 
           //verify result
           if (place.geometry === undefined || place.geometry === null) {
             return;
           }
 
           //set latitude, longitude and zoom
           this.latitude = place.geometry.location.lat();
           this.longitude = place.geometry.location.lng();
           this.location=place.formatted_address;
           this.zoom = 12;
         });
       });
     });
  }
  SaveAddressInfo() {
    if (this.addressInfo.status == 'VALID') {
      this.addressModel.Address1 = this.addressInfo.value.address1;
      this.addressModel.Address2 = this.addressInfo.value.address2;
      this.addressModel.City1 = this.addressInfo.value.city1;
      this.addressModel.City2 = this.addressInfo.value.city2;
      this.addressModel.State1Id = this.addressInfo.value.state1;
      this.addressModel.State2Id = this.addressInfo.value.state2;
      this.addressModel.PhoneNumber1 = this.addressInfo.value.phoneNumber1;
      this.addressModel.PhoneNumber2 = this.addressInfo.value.phoneNumber2;
      this.addressModel.FaxNumber1 = this.addressInfo.value.fax1;
      this.addressModel.FaxNumber2 = this.addressInfo.value.fax2;
      this.addressModel.Zip1 = this.addressInfo.value.zip1;
      this.addressModel.Zip2 = this.addressInfo.value.zip2;
      this.addressModel.Latitude=this.latitude;
      this.addressModel.Longitude=this.longitude;
      this.addressModel.Location=this.location;
      this.spinnerService.show();
      this.providerService.PostCurrentLoginProviderLocation(this.appSettingService.getBaseUrl() + 'SaveCurrentLoginProviderLocation?providerUserId=' + this.providerUserId, this.addressModel).subscribe(response => {
        if (response.Message = "Success") {
          this.spinnerService.hide();
          this.toasterService.success('Updated successfully');
        }
        else {
          this.spinnerService.hide();
          this.toasterService.error('Something went wrong');
        }
      });
    }
  }
}
