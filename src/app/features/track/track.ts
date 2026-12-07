import {Component, ViewChild} from '@angular/core';
import {RestApiService} from '../../core/rest-api.service';
import {GetRequestHistoryByRequestNO, GetRequestHistoryByRequestNOResponse} from '../../core/models/GetRequestHistoryByRequestNOResponse';
import {MatTableDataSource} from '@angular/material/table';
import {MatPaginator} from '@angular/material/paginator';
import {MatSort} from '@angular/material/sort';
import {BaseComponent} from '../../base-component';
import {Helpers} from '../../core/helpers';
import * as moment from 'jalali-moment';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';

@Component({
  selector: 'app-track',
  standalone: false,
  templateUrl: './track.html',
  styleUrl: './track.scss'
})
export class Track extends BaseComponent {
  @ViewChild(MatPaginator, {static: true}) paginator: MatPaginator | null = null;
  @ViewChild(MatSort, {static: true}) sort: MatSort | null = null;
  dataSource: MatTableDataSource<GetRequestHistoryByRequestNO> | null = null;
  columnsToDisplay = [
    {key: 'row', name: 'کاربر'},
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
    //this.track('0045723702140546');
    this.helpers.setPaginationLang();
    this.form = this.fb.group({
      requestNO: [null, Validators.required],
    });
  }

  initDataSource(res: GetRequestHistoryByRequestNO[]) {
    this.totalCount = res.length;
    this.dataSource = new MatTableDataSource<GetRequestHistoryByRequestNO>(res);
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  track(requestNO: string) {
    this.initDataSource([]);
    this.restApiService.getRequestHistoryByRequestNO(requestNO).subscribe((g: GetRequestHistoryByRequestNOResponse) => {
      this.initDataSource(g.data);
    });
  }

  convertToPersianDate(date: string) {
    if (!date) return '';
    return moment.from(date, 'YYYY-MM-DD')
      .locale('fa')          // switch to Persian locale
      .format('jYYYY/jMM/jDD'); // use "j" for Jalali calendar
  }

  submit() {
    console.log(this.form.getRawValue());
    if (this.form.valid) {
      this.track(this.form.get('requestNO')!.value);
    }
  }
}
