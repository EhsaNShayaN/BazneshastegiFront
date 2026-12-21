import {Directive, HostListener, Input} from '@angular/core';

@Directive({
  selector: 'input[onlyNumber]',
  standalone: false
})
export class OnlyNumberDirective {
  @Input() allowPersianDigits = true;

  constructor() {
  }

  @HostListener('keypress', ['$event']) onInputChange(e: any) {
    const allowed = this.allowPersianDigits ? /^[0-9۰-۹]$/ : /^[0-9]$/;
    if (!allowed.test(String.fromCharCode(e.which))) {
      e.preventDefault();
      return false;
    }
    return true;
  }
}
