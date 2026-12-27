import {Component, EventEmitter, inject, Input, Output} from '@angular/core';
import {MatDialog} from '@angular/material/dialog';
import {PersonInfoDialogComponent} from './person-info-dialog.component';
import {PersonInfo} from '../../../core/models/PersonInfoResponse';
import {RequestType} from '../../../core/models/RequestTypeResponse';

@Component({
  selector: 'app-side-bar',
  standalone: false,
  templateUrl: './side-bar.html',
  styleUrl: './side-bar.scss'
})
export class Sidebar {
  private readonly dialog = inject(MatDialog);

  @Input() personInfo!: PersonInfo | null;
  @Input() requestTypes!: RequestType[];
  @Input() selectedRequestTypeId!: string;
  @Output() selectionChanged = new EventEmitter<RequestType>();

  selectForm($event: RequestType) {
    this.selectionChanged.next($event);
  }

  openPersonInfo() {
    if (!this.personInfo) return;

    this.dialog.open(PersonInfoDialogComponent, {
      data: this.personInfo,
      direction: 'rtl',
      width: '840px',
      maxWidth: '94vw',
      maxHeight: '90vh'
    });
  }
}
