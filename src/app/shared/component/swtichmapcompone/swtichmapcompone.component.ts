import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { concatMap, debounceTime, distinctUntilChanged, filter, map, of, pluck, switchMap } from 'rxjs';
import { StudentService } from '../../services/student.service';
import { Plural } from '@angular/common';


@Component({
  selector: 'app-swtichmapcompone',
  templateUrl: './swtichmapcompone.component.html',
  styleUrls: ['./swtichmapcompone.component.scss']
})
export class SwtichmapcomponeComponent implements OnInit,AfterViewInit {

  postdata:any=[]
  @ViewChild('searchForm')searchForm!: NgForm;


  
  serachcount:any

  constructor(private studentservis:StudentService) { 
   
  }

  ngAfterViewInit(): void {
    let formvalue=this.searchForm.valueChanges

    formvalue?.pipe(
      filter(()=>this.searchForm.valid!),
      map(data=>data.searchForm),
      
      debounceTime(500),
      distinctUntilChanged(),
      switchMap(data=>this.studentservis.getpostdata(data))
    ).subscribe(res=>{
      this.postdata=res
      
      console.log('count=>',Object.keys(res).length)
      this.serachcount=Object.keys(res).length
    })

    // this.studentservis.getpostdata('dolorem')
    // .subscribe(res=>{
    //   console.log(res)
    // })
   
  }

 


  ngOnInit(): void {
  }

}
