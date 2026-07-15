import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ResetCodePage } from './reset-code.page';

const routes: Routes = [
  {
    path: '',
    component: ResetCodePage,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ResetCodePageRoutingModule {}
