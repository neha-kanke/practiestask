import { Injectable } from '@angular/core';
import { users } from '../const/user';
import { Iuser } from '../model/user.interface';

@Injectable({
  providedIn: 'root'
})
export class UsersservicesService {
userarry:Array<Iuser>=users
  constructor() { }
  
  usercretearr(){
  return this.userarry
  }

  singleuser(id:string){
    return this.userarry.find(user=>user.userId===id)!
  }
  newcreatuser(user:Iuser){
    return this.userarry.push(user)
  }

  updateobj(userobj:Iuser){
  // let find = this.userarry.findIndex(user=>user.userId === userobj.userId)
  
 console.log(userobj);
 console.log(userobj.userId);
 let find=this.userarry.findIndex(user=>user.userId===userobj.userId);
  console.log(find);
  this.userarry[find].userName = userobj.userName
  this.userarry[find].userRole = userobj.userRole
  }

}
