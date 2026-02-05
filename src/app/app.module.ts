import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';


import { AppComponent } from './app.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { InputcomponetComponent } from './shared/component/inputcomponet/inputcomponet.component';
import { DataTableComponent } from './shared/component/data-table/data-table.component';
import { FilterpipePipe } from './shared/pipe/filterpipe.pipe';
import { Approutuing } from './app-routing.module';
import { NavbarComponent } from './shared/component/navbar/navbar.component';
import { ProductComponent } from './shared/component/product/product.component';
import { UsersComponent } from './shared/component/users/users.component';
import { HomeComponent } from './shared/component/home/home.component';
import { ProductsComponent } from './shared/component/products/products.component';
import { UserComponent } from './shared/component/user/user.component';
import { ProductformComponent } from './shared/component/productform/productform.component';
import { PaggnotfoundComponent } from './shared/component/paggnotfound/paggnotfound.component';
import { UserformComponent } from './shared/component/user/userform/userform.component';
import { StudentTableComponent } from './shared/component/student-table/student-table.component';
import { StudentFormComponent } from './shared/component/student-form/student-form.component';
import { basiccssrective } from './shared/directives/basic-css.directives';
import { SwtichmapcomponeComponent } from './shared/component/swtichmapcompone/swtichmapcompone.component';
import{HttpClientModule} from '@angular/common/http'


@NgModule({
  declarations: [
    AppComponent,
    InputcomponetComponent,
    DataTableComponent,
    FilterpipePipe,
    NavbarComponent,
    ProductComponent,
    HomeComponent,
    ProductsComponent,
    UserComponent,
    UsersComponent,
    ProductformComponent,
    PaggnotfoundComponent,
    UserformComponent,
    StudentTableComponent,
    StudentFormComponent,
    basiccssrective,
    SwtichmapcomponeComponent
    

   
  ],
  imports: [
    BrowserModule,
    Approutuing,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule
  

  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
