import { NullAstVisitor } from '@angular/compiler';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { SocialMediaModel } from '../../../../Models/Provider/ProviderModel';
import { ProviderService } from '../../../../Services/Provider.Service';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { AppSettingsService } from '../../../../Services/App-settings.Service';

@Component({
  selector: 'app-socialmedia',
  templateUrl: './socialmedia.component.html',
  styleUrls: ['./socialmedia.component.scss']
})
export class SocialmediaComponent implements OnInit {

  SocialMediaForm: FormGroup;
  socialMediaModel: SocialMediaModel = {};
  providerId = localStorage.getItem("providerUserId");
  constructor(private fb: FormBuilder, private providerService: ProviderService,
    private toasterService: ToastrService,
    private spinnerService: Ng4LoadingSpinnerService,
    private appSettingService: AppSettingsService) {
    this.SocialMediaForm = this.fb.group({
      facebookLink: [null],
      twitterLink: [null],
      linkedinLink: [null]
    });
  }

  ngOnInit() {
    this.getSocialMediaDetails();
  }

  getSocialMediaDetails() {
    debugger
    this.spinnerService.show();
    this.providerService.getSocialMediaDetails(this.appSettingService.getBaseUrl() + 'GetSocialMediaDetails?ProviderId=' + this.providerId).subscribe(response => {
      debugger
      this.SocialMediaForm = this.fb.group({
        facebookLink: [response.responseData.FacebookLink],
        twitterLink: [response.responseData.TwitterLink],
        linkedinLink: [response.responseData.LinkedinLink]
      });
      this.spinnerService.hide();
    }, err => {
      this.toasterService.error('Something went wrong');
      this.spinnerService.hide();
    });
  }

  save() {
    debugger
    this.spinnerService.show();
    this.socialMediaModel.ProviderUserId = this.providerId;
    this.socialMediaModel.FacebookLink = this.SocialMediaForm.value.facebookLink;
    this.socialMediaModel.TwitterLink = this.SocialMediaForm.value.twitterLink;
    this.socialMediaModel.LinkedinLink = this.SocialMediaForm.value.linkedinLink;

    this.providerService.SaveSocialMediaDetails(this.appSettingService.getBaseUrl() + 'SaveSocialMediaDetails', this.socialMediaModel).subscribe(response => {
      if (response.StatusCode == 200) {
        this.toasterService.success('Details updated successfully');
        this.spinnerService.hide();
      }
      else {
        this.toasterService.error('Something went wrong');
        this.spinnerService.hide();
      }
    });

  }

}
