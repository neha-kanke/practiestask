import { Component, OnInit } from '@angular/core';
import { Iuser } from '../../model/user.interface';
import { ActivatedRoute } from '@angular/router';
import { UsersservicesService } from '../../services/usersservices.service';

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.scss']
})
export class UserComponent implements OnInit {
userid !:string
userobject !:Iuser
  constructor(private _router:ActivatedRoute,
    private _userservices:UsersservicesService) { }

  ngOnInit(): void {
    this.userid=this._router.snapshot.params['userid']
    console.log(this.userid);
    this.userobject=this._userservices.singleuser(this.userid)
    
  }

}
