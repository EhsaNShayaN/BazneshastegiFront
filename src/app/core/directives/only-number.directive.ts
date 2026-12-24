import {Directive, ElementRef, forwardRef, HostListener, Input, OnDestroy, OnInit} from '@angular/core';
import {AbstractControl, NG_VALIDATORS, Validator} from '@angular/forms';


@Directive({
  selector: 'input[onlyNumber]',
  standalone: false,
  providers: [{provide: NG_VALIDATORS, useExisting: forwardRef(() => OnlyNumberDirective), multi: true}]
})
export class OnlyNumberDirective implements OnInit, OnDestroy, Validator {
  @Input() allowPersianDigits = true;
  @Input() onlyNumber: '' | 'date' | 'currency' = '';
  private readonly input: HTMLInputElement;

  constructor(element: ElementRef<HTMLInputElement>) {
    this.input = element.nativeElement;
  }

  ngOnInit() {
    if (!this.input.inputMode && this.onlyNumber !== 'date') this.input.inputMode = 'numeric';
    // Capture before Angular's value accessor reads the input, including paste and autofill.
    this.input.addEventListener('input', this.normalize, true);
  }

  ngOnDestroy() {
    this.input.removeEventListener('input', this.normalize, true);
  }

  private digits(value: string): string {
    return this.allowPersianDigits
      ? value.replace(/[۰-۹٠-٩]/g, digit => String(digit.charCodeAt(0) & 15))
      : value;
  }

  private normalize = () => {
    const input = this.input;
    const clean = (value: string) => this.onlyNumber ? this.digits(value) : this.digits(value).replace(/[^0-9]/g, '');
    const value = clean(input.value);
    if (value === input.value) return;
    const cursor = input.selectionStart;
    const offset = cursor === null ? null : clean(input.value.slice(0, cursor)).length;
    input.value = value;
    if (offset !== null) input.setSelectionRange(offset, offset);
  };

  @HostListener('beforeinput', ['$event'])
  beforeInput(event: InputEvent) {
    if (!event.data || event.isComposing || this.onlyNumber === 'date') return;
    const digits = this.digits(event.data);
    if (/\D/.test(digits)) {
      event.preventDefault();
    } else if (this.input.type === 'number' && digits !== event.data && event.cancelable) {
      event.preventDefault();
      this.input.value += digits;
      this.input.dispatchEvent(new Event('input', {bubbles: true}));
    }
  }

  validate(control: AbstractControl) {
    const value = control.value;
    if (this.onlyNumber || value == null || value === '') return null;
    const text = String(value);
    const limit = this.input.maxLength;
    return /^\d+$/.test(text) && (limit < 0 || text.length <= limit) ? null : {onlyNumber: true};
  }
}
