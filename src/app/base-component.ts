import {Directive} from '@angular/core';
import {PureComponent} from './pure-component';

@Directive()
export class BaseComponent extends PureComponent {
  constructor() {
    super();
  }
}
