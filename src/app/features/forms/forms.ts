import {Component, OnDestroy, OnInit} from '@angular/core';
import {PureComponent} from '../../pure-component';
import {PersonInfo, PersonInfoResponse} from '../../core/models/PersonInfoResponse';
import {RestApiService} from '../../core/rest-api.service';
import {RequestType, RequestTypeResponse} from '../../core/models/RequestTypeResponse';
import {NavigationEnd, Router} from '@angular/router';
import {GetRequestTypeGuide, GetRequestTypeGuideResponse} from '../../core/models/GetRequestTypeGuideResponse';
import {MatDialog} from '@angular/material/dialog';
import {DialogContentComponent} from '../dialog-content/dialog-content.component';
import {BaseFormComponent} from './base-form-component';
import {filter} from 'rxjs';

@Component({
  selector: 'app-forms',
  templateUrl: './forms.html',
  standalone: false
})
export class Forms extends PureComponent implements OnInit, OnDestroy {
  sub: any;
  message: string = '';
  personInfo: PersonInfo | null = null;
  requestTypes: RequestType[] = [];
  selectedRequestTypeId: string = '';
  requestTypeGuide?: GetRequestTypeGuide | null = null;

  constructor(private router: Router,
              private restApiService: RestApiService,
              private dialog: MatDialog) {
    super();
    this.restApiService.getPersonInfo().subscribe((b: PersonInfoResponse) => {
      this.personInfo = b.data;
    });
    const pathArray = window.location.pathname.split('/');
    if (pathArray.length === 4) {
      this.selectedRequestTypeId = pathArray[3];
    }
    this.sub = this.restApiService.formSubmittedSubject.subscribe(msg => {
      this.message = msg;
    });
  }

  ngOnInit() {
    this.restApiService.getRequestTypes().subscribe((a: RequestTypeResponse) => {
      this.requestTypes = a.data;
    });
    this.openInitDialog(window.location.pathname);
    this.router.events.pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this.openInitDialog(event.urlAfterRedirects);
      });
  }

  selectForm($event: string) {
    const requestType = this.requestTypes.find(s => s.requestTypeID === $event);
    if (requestType) {
      this.restApiService.formSubmittedSubject.next('');
      const url = `/forms/${requestType.page.toLowerCase()}/${requestType.requestTypeID}`;
      this.router.navigate([url]).then(() => {
      });
    }
  }

  openInitDialog(url: string) {
    const invalidFixUrls = ['/', '/forms/all-requests', '/forms/pays', '/forms/retirement-statements'];
    const invalidUrls = ['/pay/', '/retirement-statement/'];
    if (invalidFixUrls.find(s => s === url)) return;
    if (invalidUrls.some(u => url.includes(u))) return;
    this.dialog.open(DialogContentComponent, {
      width: '400px',
      data: {title: 'توجه', content: 'لطفاً راهنما را مطالعه فرمایید.'}
    });
  }

  openHelpDialog() {
    this.dialog.open(DialogContentComponent, {
      width: '400px',
      data: {title: this.requestTypeGuide?.requestTypeName, content: this.requestTypeGuide?.guideText}
    });
  }

  componentAdded(cmp: BaseFormComponent) {
    this.restApiService.formSubmittedSubject.next('');
    this.restApiService.getRequestTypeGuide(this.selectedRequestTypeId).subscribe((g: GetRequestTypeGuideResponse) => {
      this.requestTypeGuide = null;
      if (g.data.length > 0) {
        this.requestTypeGuide = g.data[0];
      }
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }
}
