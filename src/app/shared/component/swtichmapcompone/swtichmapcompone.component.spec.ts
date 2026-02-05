import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SwtichmapcomponeComponent } from './swtichmapcompone.component';

describe('SwtichmapcomponeComponent', () => {
  let component: SwtichmapcomponeComponent;
  let fixture: ComponentFixture<SwtichmapcomponeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SwtichmapcomponeComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SwtichmapcomponeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
