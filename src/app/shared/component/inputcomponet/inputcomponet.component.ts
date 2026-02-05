import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-inputcomponet',
  templateUrl: './inputcomponet.component.html',
  styleUrls: ['./inputcomponet.component.scss']
})
export class InputcomponetComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }
  onaddclik(srt:HTMLInputElement){
   console.log(srt.value);
   


  }

}
