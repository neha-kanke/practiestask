import { Directive, ElementRef, HostListener, Input, OnInit } from "@angular/core";


@Directive({
    selector:"[basicdirective]"
})



export class basiccssrective implements OnInit{
    bgcolornamr:string='red'
    @Input() bgColor:string="yellow"

    @Input('basicdirective') highlightColor:string='yellow'
    constructor( private _ele:ElementRef){
//    console.log(_ele.nativeElement);
//    let para=_ele.nativeElement
//    para.style.backgroundColor='yellow'
//    para.style.padding='50px'
      }


    ngOnInit(){
        this._ele.nativeElement.focus()

  
   
   
    }

  @HostListener('mouseenter') onMouseEnter(){

  }

    

}
