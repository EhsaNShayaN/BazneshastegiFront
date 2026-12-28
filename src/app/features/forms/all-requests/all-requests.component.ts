import {Component, OnInit} from '@angular/core';
import {BaseComponent} from '../../../base-component';
import {MatTableDataSource} from '@angular/material/table';
import {AllRequestsForPortal, AllRequestsForPortalResponse} from '../../../core/models/AllRequestsForPortalResponse';
import {RestApiService} from '../../../core/rest-api.service';
import * as moment from 'jalali-moment';
import {PrintResponse} from '../../../core/models/PrintResponse';

@Component({
  selector: 'app-pays-list',
  templateUrl: './all-requests.component.html',
  styleUrl: '../forms.scss',
  standalone: false
})
export class AllRequestsComponent extends BaseComponent implements OnInit {
  columns = [
    {key: 'row', name: 'ردیف'},
    {key: 'requestTypeNameFa', name: 'نوع درخواست'},
    {key: 'requestDate', name: 'تاریخ درخواست'},
    {key: 'stateName', name: 'وضعیت'},
    {key: 'print', name: 'پرینت'},
  ];
  displayedColumns: string[] = this.columns.map(s => s.key);
  dataSource = new MatTableDataSource<AllRequestsForPortal>([]);

  constructor(private restApiService: RestApiService) {
    super();
  }

  ngOnInit() {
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

  private setData(result: AllRequestsForPortal[]) {
    this.dataSource = new MatTableDataSource<AllRequestsForPortal>(result);
  }

  print(requestID: any) {
    this.restApiService.getPrint(requestID).subscribe((res: PrintResponse) => {
      const x = res.data;
      console.log(x);
    });
  }
}
