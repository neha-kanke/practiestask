import { Injectable } from '@angular/core';
import { Iproducts } from '../model/data.interface';
import { productsArray } from '../const/data';


@Injectable({
  providedIn: 'root'
})
export class ProductService {
  productarry: Array<Iproducts> = productsArray
  constructor() {
  }
  createarr() {
    return this.productarry
  }
  singleobject(id: string): Iproducts {
    return productsArray.find(prod => prod.pId === id)!
  }
  createnewobj(productobj: Iproducts) {
    this.productarry.push(productobj)

  }
  updateobj(product: Iproducts) {
    let find = this.productarry.findIndex(ele => ele.pId === product.pId)
    this.productarry[find].pName = product.pName
    this.productarry[find].pStatus = product.pStatus


  }
  

}



