import { NgModule } from '@angular/core';
import { Router, RouterModule, Routes } from '@angular/router';
import { NavbarComponent } from './shared/component/navbar/navbar.component';
import { ProductComponent } from './shared/component/product/product.component';
import { UsersComponent } from './shared/component/users/users.component';
import { HomeComponent } from './shared/component/home/home.component';
import { ProductsComponent } from './shared/component/products/products.component';
import { UserComponent } from './shared/component/user/user.component';
import { ProductformComponent } from './shared/component/productform/productform.component';
import { PaggnotfoundComponent } from './shared/component/paggnotfound/paggnotfound.component';
import { UserformComponent } from './shared/component/user/userform/userform.component';

const approuter: Routes = [
  {
    path: '',
    component: HomeComponent,
  },
  {
    path: 'home',
    component: HomeComponent,
  },

  {
    path: 'products',
    component: ProductsComponent,
  },
  {
    path: 'add-form', ///local
    component: ProductformComponent,
  },
  {
    path: 'products/:proid',
    component: ProductComponent,
  },
  {
    path: 'products/:proid/edit-form',
    component: ProductformComponent,
  },

  {
    path: 'users',
    component: UsersComponent,
    children: [
      {
        path: 'add-form',
        component: UserformComponent,
      },
      {
        path: ':userid',
        component: UserComponent,
      },
      {
        path: ':userid/edit',
        component: UserformComponent,
      },
    ],
  },

  {
    path: 'page-not-found',
    component: PaggnotfoundComponent,
  },
  {
    path: '**',
    redirectTo: 'page-not-found',
  },
];
@NgModule({
  imports: [RouterModule.forRoot(approuter)],
  exports: [RouterModule],
})
export class Approutuing {}
