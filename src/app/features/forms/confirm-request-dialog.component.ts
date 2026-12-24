import {Component} from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {MatDialogModule} from '@angular/material/dialog';
import {DirectivesModule} from '../../core/directives/directives.module';

@Component({
  selector: 'app-confirm-request-dialog',
  standalone: true,
  imports: [MatDialogModule, MatButtonModule, DirectivesModule],
  template: `
    <h2 mat-dialog-title>تأیید ارسال درخواست</h2>
    <mat-dialog-content>آیا از ارسال درخواست مطمئن هستید؟</mat-dialog-content>
    <mat-dialog-actions align="end">
      <button type="button" mat-button [mat-dialog-close]="false">خیر</button>
      <button type="button" mat-raised-button color="primary" [mat-dialog-close]="true">بله</button>
    </mat-dialog-actions>
  `
})
export class ConfirmRequestDialogComponent {}
