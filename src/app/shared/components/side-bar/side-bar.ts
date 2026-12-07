import {Component, EventEmitter, Input, Output} from '@angular/core';
import {PersonInfo} from '../../../core/models/PersonInfoResponse';
import {RequestType} from '../../../core/models/RequestTypeResponse';

@Component({
  selector: 'app-side-bar',
  standalone: false,
  templateUrl: './side-bar.html',
  styleUrl: './side-bar.scss'
})
export class Sidebar {
  @Input() personInfo!: PersonInfo | null;
  @Input() requestTypes!: RequestType[];
  @Input() selectedRequestTypeId!: string;
  @Output() selectionChanged = new EventEmitter<RequestType>();

  selectForm($event: RequestType) {
    this.selectionChanged.next($event);
  }
}
