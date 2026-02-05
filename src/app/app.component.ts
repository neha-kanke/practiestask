
import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent  implements OnInit{
  title = 'practriestask';
  postimhg:any
  currentDay:string='Sunday'
  selectechoice:string='one'
cityarr=['pune','mumbai','auragabad','baganlo']
constructor(){

}


  ngOnInit(): void {
   
  }
  onaddsing(singnup:NgForm){
    console.log(singnup.value);
   

  }

  onsetchoice(choice:string){
  return  this.selectechoice=choice
  }

    
    
    

  }


