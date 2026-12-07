import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {Track} from './track';

const routes: Routes = [{path: '', component: Track}];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TrackRoutingModule {
}
