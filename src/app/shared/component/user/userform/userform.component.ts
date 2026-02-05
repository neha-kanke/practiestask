import { Component, OnInit, inject } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { Iuser } from 'src/app/shared/model/user.interface';
import { UsersservicesService } from 'src/app/shared/services/usersservices.service';
import { UuidService } from 'src/app/shared/services/uuid.service';

@Component({
  selector: 'app-userform',
  templateUrl: './userform.component.html',
  styleUrls: ['./userform.component.scss']
})
export class UserformComponent implements OnInit {
  iseditmode: boolean = false
  userform !: FormGroup
  userobj !: Iuser
  editid !: string

  private _userservice = inject(UsersservicesService);
  private _uuidservices = inject(UuidService);
  private _router = inject(Router)
  constructor(private _route: ActivatedRoute) { }

  ngOnInit(): void {
    this.createuserform()
    this.pathvalueandedit()
  }


  createuserform() {
    this.userform = new FormGroup({
      userName: new FormControl(null, [Validators.required]),
      userRole: new FormControl(null, [Validators.required])
    })
  }



  onadduser() {
    if (this.userform.valid) {
      let newobj: Iuser = { ...this.userform.value, userid: this._uuidservices.uuidv4() }
      this._userservice.newcreatuser(newobj)
      this.userform.reset()
      this._router.navigate(['/users'])
    }
  }

  pathvalueandedit() {
    this._route.params
      .subscribe((params: Params) => {
        this.editid = params['userid']
      })
    if (this.editid) {
      this.iseditmode = true
      this.userobj = this._userservice.singleuser(this.editid)
      this.userform.patchValue(this.userobj)
    }
  }

  onupdateuser() {
    let updatevalue = {...this.userform.value,userId:this.editid }
    console.log(updatevalue);
    this._userservice.updateobj(updatevalue)
    this._router.navigate(['/users'])
  }

}
