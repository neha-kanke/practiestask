import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InputcomponetComponent } from './inputcomponet.component';

describe('InputcomponetComponent', () => {
  let component: InputcomponetComponent;
  let fixture: ComponentFixture<InputcomponetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InputcomponetComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InputcomponetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
