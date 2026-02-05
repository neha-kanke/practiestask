import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Iproducts } from '../../model/data.interface';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss']
})
export class ProductComponent implements OnInit {

  proid !:string
  singleobj !:Iproducts
  constructor(private _routerproduct:ActivatedRoute,
    private _productservices:ProductService) { }

  ngOnInit(): void {
  
    this.proid=this._routerproduct.snapshot.params['proid']
    console.log(this.proid);
    if(this.proid){
      this.singleobj=this._productservices.singleobject(this.proid)
    }
    

    
  
   
  }
 
  

}
