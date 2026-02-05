import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { Iproducts } from '../../model/data.interface';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.scss']
})
export class ProductsComponent implements OnInit {
  productaarr ! :Array<Iproducts>
  constructor(private _productservice :ProductService) { }

  ngOnInit(): void {
    this.productaarr=this._productservice.createarr()
 


  }

}
