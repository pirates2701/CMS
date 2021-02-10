import { Injectable } from '@angular/core';
import { FormControl } from '@angular/forms';
import { ValidatorFn, AbstractControl } from '@angular/forms';
import { FormGroup } from '@angular/forms';

@Injectable()
export class CustomValidationService {

  constructor() { }

  passwordPatternValidator(): ValidatorFn {
    return (control: AbstractControl): { [key: string]: any } => {
      if (!control.value) {
        return null;
      }
      // const regex = new RegExp('^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9]).{8,}$');
      const regex = new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[$@$!%*?&#~^])[A-Za-z\d$@$!%*?&#~^].{7,}$');
      
      const valid = regex.test(control.value);
      return valid ? null : { invalidPassword: true };
    };
  }

  public patternValidator(control: FormControl) {
    const EmailRegex: any = /^([\w-\.]+@([\w-]+\.)+[\w-]{2,4})?$/;
    if (!EmailRegex.test(control.value)) {
      return { ValidateEmail: true };
    };
    return null;
  }

  public ConfirmPassword(control: FormControl) {
    if (control.parent != undefined) {
      const Password = control.parent.controls["password"].value;
      const ConfirmPassword = control.parent.controls["confirmpassword"].value;
      if (Password != undefined && (ConfirmPassword != undefined && ConfirmPassword != '')) {
        if (Password != ConfirmPassword||ConfirmPassword!=Password) {
          return { ComparePassword: true }
        }
      }
      return null;
    }
    return null;
  }
  public ConfirmEmail(control: FormControl) {
    if (control.parent != undefined) {
      const Email = control.parent.controls["email"].value;
      const ConfirmEmail = control.parent.controls["confirmemail"].value;
      if (Email != undefined && (ConfirmEmail != undefined && ConfirmEmail != '')) {
        if (Email != ConfirmEmail) {
          return { CompareEmail: true }
        }
      }
      return null;
    }
    return null;
  }
}
