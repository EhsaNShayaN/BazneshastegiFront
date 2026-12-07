import {Component, OnInit} from '@angular/core';
import {MatTableDataSource} from '@angular/material/table';
import {BaseComponent} from '../../../../base-component';
import {PayListForPortal, PayListForPortalResponse} from '../../../../core/models/PayResponse';
import {RestApiService} from '../../../../core/rest-api.service';
import * as moment from 'jalali-moment';

@Component({
  selector: 'app-pays-list',
  templateUrl: './pays-list.component.html',
  styleUrl: '../../forms.scss',
  standalone: false
})
export class PaysListComponent extends BaseComponent implements OnInit {
  earningsColumns = [
    {key: 'row', name: 'ردیف'},
    {key: 'payAmount', name: 'مبلغ قابل پرداخت'},
    {key: 'payDebitAmount', name: 'جمع کسور'},
    {key: 'payCreditAmount', name: 'جمع حقوق و مزایا'},
    {key: 'payDate', name: 'تاریخ پرداخت'},
    {key: 'period', name: 'دوره'},
    {key: 'details', name: 'جزئیات'},
  ];
  earningsDisplayedColumns: string[] = this.earningsColumns.map(s => s.key);
  earningsDataSource = new MatTableDataSource<PayListForPortal>([]);

  payslip: PayListForPortal | null = null;

  constructor(private restApiService: RestApiService) {
    super();
  }

  ngOnInit(): void {
    this.restApiService.getPayListForPortal().subscribe((res: PayListForPortalResponse) => {
      const result = res.data.sort((a, b) => {
        const yearDiff = (b.currentYear ?? 0) - (a.currentYear ?? 0);

        if (yearDiff !== 0) return yearDiff;

        return (b.currentMonth ?? 0) - (a.currentMonth ?? 0);
      });
      result.forEach((e: PayListForPortal) => {
        e.payDebitAmount = Math.abs(e.payDebitAmount ?? 0);
        e.payDate = this.convertToPersianDate(e.payDate ?? '');
      })
      console.log(result);
      this.setData(result);
    });
  }

  convertToPersianDate(date: string) {
    if (!date) return '';
    return moment.from(date, 'YYYY-MM-DD')
      .locale('fa')          // switch to Persian locale
      .format('jYYYY/jMM/jDD'); // use "j" for Jalali calendar
  }

  private setData(result: PayListForPortal[]) {
    this.payslip = result[0];
    this.earningsDataSource = new MatTableDataSource<PayListForPortal>(result);
  }
}
