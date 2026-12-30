import {Component, OnInit, ViewChild} from '@angular/core';
import {RestApiService} from '../../../core/rest-api.service';
import {GetRequestHistoryByRequestNO, GetRequestHistoryByRequestNOResponse} from '../../../core/models/GetRequestHistoryByRequestNOResponse';
import {MatTableDataSource} from '@angular/material/table';
import {MatPaginator} from '@angular/material/paginator';
import {MatSort} from '@angular/material/sort';
import {BaseComponent} from '../../../base-component';
import {Helpers} from '../../../core/helpers';
import * as moment from 'jalali-moment';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {AllRequestsForPortal, AllRequestsForPortalResponse} from '../../../core/models/AllRequestsForPortalResponse';
import {PrintResponse} from '../../../core/models/PrintResponse';

@Component({
  selector: 'app-track',
  standalone: false,
  templateUrl: './track.html',
  styleUrl: './track.scss'
})
export class Track extends BaseComponent implements OnInit {
  requestsColumns = [
    {key: 'row', name: 'ردیف'},
    {key: 'requestTypeNameFa', name: 'نوع درخواست'},
    {key: 'requestDate', name: 'تاریخ درخواست'},
    {key: 'stateName', name: 'وضعیت'},
    {key: 'print', name: 'پرینت'},
  ];
  requestsDisplayedColumns: string[] = this.requestsColumns.map(s => s.key);
  requestsDataSource = new MatTableDataSource<AllRequestsForPortal>([]);
  @ViewChild(MatPaginator)
  set paginator(value: MatPaginator | undefined) {
    if (this.dataSource) this.dataSource.paginator = value ?? null;
  }
  @ViewChild(MatSort, {static: true}) sort: MatSort | null = null;
  dataSource: MatTableDataSource<GetRequestHistoryByRequestNO> | null = null;
  columnsToDisplay = [
    {key: 'rowNumber', name: 'ردیف'},
    {key: 'firstName', name: 'کاربر'},
    {key: 'roleName', name: 'نقش'},
    {key: 'date', name: 'تاریخ'},
    {key: 'stateName', name: 'مرحله'},
    {key: 'accept', name: 'وضعیت'},
  ];
  currentColumnsToDisplay: string[] = this.columnsToDisplay.map(s => s.key);
  totalCount = 0;
  form!: FormGroup;

  constructor(private restApiService: RestApiService,
              private helpers: Helpers,
              private fb: FormBuilder) {
    super();
    this.helpers.setPaginationLang();
    this.form = this.fb.group({
      requestNO: [null, Validators.required],
    });
  }

  ngOnInit() {
    this.track('0045723702140546');
    this.restApiService.getAllRequestsForPortal().subscribe((res: AllRequestsForPortalResponse) => {
      res.data.forEach((e: AllRequestsForPortal) => {
        e.requestDate = this.convertToPersianDate(e.requestDate ?? '');
      })
      this.setData(res.data);
    });
  }

  convertToPersianDate(date: string) {
    if (!date) return '';
    return moment.from(date, 'YYYY-MM-DD')
      .locale('fa')          // switch to Persian locale
      .format('jYYYY/jMM/jDD'); // use "j" for Jalali calendar
  }

  setData(result: AllRequestsForPortal[]) {
    this.requestsDataSource = new MatTableDataSource<AllRequestsForPortal>(result);
  }

  print(requestID: any) {
    this.restApiService.getPrint(requestID).subscribe((res: PrintResponse) => {
      const x = res.data;
      console.log(x);
    });
  }

  initDataSource(res: GetRequestHistoryByRequestNO[]) {
    this.totalCount = res.length;
    if (this.dataSource) {
      this.dataSource.paginator?.firstPage();
      this.dataSource.data = res;
      return;
    }
    this.dataSource = new MatTableDataSource<GetRequestHistoryByRequestNO>(res);
    this.dataSource.sort = this.sort;
  }

  track(requestNO: string) {
    this.initDataSource([]);
    this.restApiService.getRequestHistoryByRequestNO(requestNO).subscribe((g: GetRequestHistoryByRequestNOResponse) => {
      this.initDataSource(g.data);
    });
  }

  submit() {
    console.log(this.form.getRawValue());
    if (this.form.valid) {
      this.track(this.form.get('requestNO')!.value);
    }
  }
}
