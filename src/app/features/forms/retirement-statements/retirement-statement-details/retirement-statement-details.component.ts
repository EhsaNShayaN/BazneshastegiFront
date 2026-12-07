import {Component, OnDestroy, OnInit} from '@angular/core';
import {BaseComponent} from '../../../../base-component';
import {RestApiService} from '../../../../core/rest-api.service';
import {PayResponse} from '../../../../core/models/PayResponse';
import {ActivatedRoute} from '@angular/router';

@Component({
  selector: 'app-retirement-statement-details',
  templateUrl: './retirement-statement-details.component.html',
  styleUrl: '../../forms.scss',
  standalone: false
})
export class RetirementStatementDetailsComponent extends BaseComponent implements OnInit, OnDestroy {
  private sub: any;

  constructor(private restApiService: RestApiService,
              private activatedRoute: ActivatedRoute) {
    super();
  }

  ngOnInit() {
    this.sub = this.activatedRoute.params.subscribe(({id}) => {
      this.restApiService.getRetirementStatement(id).subscribe((res: PayResponse) => {
        console.log(res);
      });
    });
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
  }
}
