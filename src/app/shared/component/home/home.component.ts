import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],

})
export class HomeComponent implements OnInit {
  count = 123
  constructor(private _router: Router) {
    console.log('it is preent componet')
   }


  ngOnInit(): void {
  }
  addproduct() {
    this._router.navigate(["/products"])

  }
 

  
}
