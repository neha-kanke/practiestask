import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-data-table',
  templateUrl: './data-table.component.html',
  styleUrls: ['./data-table.component.scss'],
  changeDetection:ChangeDetectionStrategy.OnPush
 
})
export class DataTableComponent implements OnInit {

  constructor() {  console.log('it is child comp')}

  ngOnInit(): void {
  }

}
