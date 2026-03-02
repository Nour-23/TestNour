import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListresComponent } from './listresnour/listres.component';
import { DetailsresComponent } from './detailsresnour/detailsres.component';
import { AddlistComponent } from './addlistnour/addlist.component';
import { NotfoundComponent } from './notfound/notfound.component';

const routes: Routes = [
  {path:'',redirectTo:'list',pathMatch:'full'},
  {path:'list',component:ListresComponent},
  {path:'add',component:AddlistComponent},
  {path:'details/:id',component:DetailsresComponent},
  {path:'**',component:NotfoundComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
