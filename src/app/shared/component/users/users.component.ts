import { Component, OnInit } from '@angular/core';
import { Iuser } from '../../model/user.interface';
import { users } from '../../const/user';
import { UsersservicesService } from '../../services/usersservices.service';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.scss']
})
export class UsersComponent implements OnInit {
  userarr !:Array<Iuser>
  constructor(private userservices:UsersservicesService) { }

  ngOnInit(): void {
    this.userarr=this.userservices.usercretearr()
    console.log(this.userarr);
    

  }


}
