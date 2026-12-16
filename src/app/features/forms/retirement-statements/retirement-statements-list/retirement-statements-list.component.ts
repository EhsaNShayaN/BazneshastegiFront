import {Component, OnInit} from '@angular/core';
import {BaseComponent} from '../../../../base-component';
import {RestApiService} from '../../../../core/rest-api.service';
import {RetirementStatementListForPortal, RetirementStatementListForPortalResponse} from '../../../../core/models/RetirementStatementListForPortalResponse';
import {MatTableDataSource} from '@angular/material/table';
import * as moment from 'jalali-moment';

@Component({
  selector: 'app-retirement-statements-list',
  templateUrl: './retirement-statements-list.component.html',
  styleUrl: '../../forms.scss',
  standalone: false
})
export class RetirementStatementsListComponent extends BaseComponent implements OnInit {
  earningsColumns = [
    {key: 'row', name: 'ردیف'},
    {key: 'retirementStatementNo', name: 'retirementStatementNo'},
    {key: 'retirementStatementTypeName', name: 'retirementStatementTypeName'},
    {key: 'retirementStatementRunDate', name: 'retirementStatementRunDate'},
    {key: 'retirementStatementIssueDate', name: 'retirementStatementIssueDate'},
    {key: 'details', name: 'جزئیات'},
  ];
  earningsDisplayedColumns: string[] = this.earningsColumns.map(s => s.key);
  earningsDataSource = new MatTableDataSource<RetirementStatementListForPortal>([]);

  constructor(private restApiService: RestApiService) {
    super();
  }

  ngOnInit() {
    this.restApiService.getRetirementStatementListForPortal().subscribe((res: RetirementStatementListForPortalResponse) => {
      console.log(res);
    });
    this.restApiService.getRetirementStatementListForPortal().subscribe((res: RetirementStatementListForPortalResponse) => {
      res.data.forEach((e: RetirementStatementListForPortal) => {
        //e.payDebitAmount = Math.abs(e.payDebitAmount ?? 0);
        e.retirementStatementRunDate = this.convertToPersianDate(e.retirementStatementRunDate ?? '');
        e.retirementStatementIssueDate = this.convertToPersianDate(e.retirementStatementIssueDate ?? '');
      })
      console.log(res.data);
      this.setData(res.data);
    });
  }

  convertToPersianDate(date: string) {
    if (!date) return '';
    return moment.from(date, 'YYYY-MM-DD')
      .locale('fa')          // switch to Persian locale
      .format('jYYYY/jMM/jDD'); // use "j" for Jalali calendar
  }

  private setData(result: RetirementStatementListForPortal[]) {
    this.earningsDataSource = new MatTableDataSource<RetirementStatementListForPortal>(result);
  }
}
