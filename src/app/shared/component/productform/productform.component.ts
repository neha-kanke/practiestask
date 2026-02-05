import { Component, OnInit, inject } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { UuidService } from '../../services/uuid.service';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { Iproducts } from '../../model/data.interface';

@Component({
  selector: 'app-productform',
  templateUrl: './productform.component.html',
  styleUrls: ['./productform.component.scss']
})
export class ProductformComponent implements OnInit {
  editid !:string
  proobj!:Iproducts
  productform !:FormGroup
 iseditbtn :boolean=false


private _productservices= inject(ProductService);
private _uusidservices= inject(UuidService);
private _router=inject(Router);
private _route=inject(ActivatedRoute)
  constructor() { }

  ngOnInit(): void {
   this.productformcrete() 
    this.patchvalue()
  }
 
productformcrete(){
  this.productform=new FormGroup({
    pName:new FormControl(null,[Validators.required]),
    pStatus:new FormControl(null,[Validators.required]),
  })
}




patchvalue(){
  this._route.params
  .subscribe((param:Params)=>{
    this.editid=param['proid'];
    this.iseditbtn=true
    this.proobj=this._productservices.singleobject(this.editid)
    this.productform.patchValue(this.proobj)
  })
}


onupdatebtn(){
  let updatevalue={...this.productform.value,pId:this.editid}
  console.log(updatevalue);
    this._productservices.updateobj(updatevalue)
    this.productform.reset()
    this._router.navigate(['/products'])
  
  }
 
  




  // pachvalue(){
  //   this._route.params
  //  .subscribe((params :Params )=>{
  //   this.editid = params["proid"]
  //   console.log(this.editid);
  //   if(this.editid){
  //     this.proobj = this._productservices.singleobject(this.editid)
  //   }
    
  //  })
  // }

  onadduser(){
    if(this.productform.valid){
      let newobj={...this.productform.value, pId : this._uusidservices.uuidv4()}
      this._productservices.createnewobj(newobj)
      this.productform.reset()
      this._router.navigate(['products'])
      // this._router.navigate({
      //   redirectTo:"['products']"
      // })
  
    }
    }
  }
  
  
