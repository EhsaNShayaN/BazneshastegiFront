import {Component, OnInit} from '@angular/core';
import {BaseComponent} from '../../../../base-component';
import {RestApiService} from '../../../../core/rest-api.service';
import {RetirementStatementListForPortalResponse} from '../../../../core/models/RetirementStatementListForPortalResponse';

@Component({
  selector: 'app-retirement-statements-list',
  templateUrl: './retirement-statements-list.component.html',
  styleUrl: '../../forms.scss',
  standalone: false
})
export class RetirementStatementsListComponent extends BaseComponent implements OnInit {
  constructor(private restApiService: RestApiService) {
    super();
  }

  ngOnInit() {
    this.restApiService.getRetirementStatementListForPortal().subscribe((res: RetirementStatementListForPortalResponse) => {
      console.log(res);
    });
  }
}
