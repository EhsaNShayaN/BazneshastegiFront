import {Component, OnDestroy, OnInit} from '@angular/core';
import {BaseComponent} from '../../../../base-component';
import {RestApiService} from '../../../../core/rest-api.service';
import {Pay, PayItem, PayResponse} from '../../../../core/models/PayResponse';
import {ActivatedRoute} from '@angular/router';
import {MatTableDataSource} from '@angular/material/table';

@Component({
  selector: 'app-pay-details',
  templateUrl: './pay-details.component.html',
  styleUrl: '../../forms.scss',
  standalone: false
})
export class PayDetailsComponent extends BaseComponent implements OnInit, OnDestroy {
  private sub: any;
  pay: Pay | null = null;
  // جدول حقوق و مزایا
  earningsColumns = [
    {key: 'row', name: 'ردیف'},
    {key: 'payItemTypeName', name: 'حقوق و مزایا'},
    {key: 'payItemAmount', name: 'مبلغ (ریال)'},
  ];
  earningsDisplayedColumns: string[] = this.earningsColumns.map(s => s.key);
  earningsDataSource = new MatTableDataSource<PayItem>([]);

  // جدول کسور
  deductionsColumns = [
    {key: 'row', name: 'ردیف'},
    {key: 'payItemTypeName', name: 'کسور'},
    {key: 'payItemAmount', name: 'مبلغ به ریال'},
    {key: 'remaining', name: 'مانده'},
    {key: 'principal', name: 'اصل وام'},
  ];
  deductionsDisplayedColumns: string[] = this.deductionsColumns.map(s => s.key);
  deductionsDataSource = new MatTableDataSource<PayItem>([]);

  constructor(private restApiService: RestApiService,
              private activatedRoute: ActivatedRoute) {
    super();
  }

  ngOnInit() {
    this.sub = this.activatedRoute.params.subscribe(({id}) => {
      this.restApiService.getPay(id).subscribe((res: PayResponse) => {
        this.pay = res.data;
        console.log(this.pay);
        this.setData()
      });
    });
  }

  private setData() {
    this.earningsDataSource = new MatTableDataSource<PayItem>(this.pay?.payItemList?.filter(s => (s.payItemAmount ?? 0) > 0));
    this.deductionsDataSource = new MatTableDataSource<PayItem>(this.pay?.payItemList?.filter(s => (s.payItemAmount ?? 0) < 0));
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
  }
}
