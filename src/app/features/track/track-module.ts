import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {SharedModule} from '../../shared/shared-module';
import {Track} from './track';
import {TrackRoutingModule} from './track-routing-module';

@NgModule({
  declarations: [
    Track
  ],
  imports: [
    CommonModule,
    SharedModule,
    TrackRoutingModule,
  ]
})
export class TrackModule {
}
