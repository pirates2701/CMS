import { Component, OnInit } from '@angular/core';
import { ProviderService } from '../../Services/Provider.Service';
import { AppSettingsService } from '../../Services/App-settings.Service';
import { ContactReasonsModel,ContactUsModel } from '../../Models/Provider/ProviderModel';
import { Validators, FormGroup, FormBuilder } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
@Component({
  selector: 'app-contactform',
  templateUrl: './contactform.component.html',
  styleUrls: ['./contactform.component.scss']
})



export class ContactformComponent implements OnInit {
  public mask = ['(',/[1-9]/, /\d/, /\d/,')', ' ', /\d/, /\d/, /\d/, '-', /\d/, /\d/, /\d/, /\d/]
  ContactForm: FormGroup;
  Myclass:boolean=false;
  Count: number = 0
  ContactReasonsData: ContactReasonsModel[];
  ContactReasonsResult = [];
  constructor(private ProviderService: ProviderService, private setting: AppSettingsService,private fb: FormBuilder,private toastr: ToastrService,private spinnerService: Ng4LoadingSpinnerService) { 
    this.ProviderService.GetContactReasons(this.setting.getBaseUrl() + 'ProviderHome/GetContactReason').subscribe(response => {
     
      response.data.MasterContactUsReasonModel.forEach(element => {
        this.ContactReasonsData = response.data.MasterContactUsReasonModel;
        this.ContactReasonsResult.push(element)
       
      })

    });
    this.ContactForm = this.fb.group({
      FirstName: [null, Validators.compose([Validators.required, Validators.minLength(1), Validators.maxLength(20)])],
      LastName: [null, Validators.compose([Validators.required, Validators.minLength(1), Validators.maxLength(20)])],
      Email: [null, Validators.compose([Validators.required,Validators.email])],
      PhoneNo: [null, Validators.compose([Validators.required,Validators.minLength(1), Validators.maxLength(20)])],
      Reason: [null, Validators.compose([Validators.required,Validators.minLength(1), Validators.maxLength(200)])],
      Message: [null, Validators.compose([Validators.required,Validators.minLength(1)])]
    });
  }

  ngOnInit() {
  
  }

  AddAndRemoveClass(){
    this.Count = this.Count + 1;
    if (this.Count % 2 == 0) {
      this.Myclass=false;
    }
    else {
     this.Myclass=true;
    }
  }
  
  ContactFormSubmit(model) {
    this.spinnerService.show();
    var obj: any = {};
   if(this.ContactForm.valid==true) 
   {
    var ContactUsInfo: ContactUsModel = {
      FirstName: model.FirstName,
      LastName: model.LastName,
     Email:model.Email,
     ReasonId:model.Reason,
     PhoneNo:model.PhoneNo,
     Message:model.Message
    };
    this.ProviderService.ContactUs(this.setting.getBaseUrl() + "ProviderHome/ContactUs", ContactUsInfo).subscribe(
      data => {
        if (data.StatusCode== 200) //Success
        {
          this.spinnerService.hide();
          this.toastr.success("Contacted to admin successfully");
          this.ContactForm.reset();
          this.Myclass=false;
        }

        else {
          this.toastr.error("Something went wrong!!!");
          this.spinnerService.hide();
        }
      },
      error => {
      }
    );
  }
   }


}


