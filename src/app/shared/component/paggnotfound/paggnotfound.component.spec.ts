import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaggnotfoundComponent } from './paggnotfound.component';

describe('PaggnotfoundComponent', () => {
  let component: PaggnotfoundComponent;
  let fixture: ComponentFixture<PaggnotfoundComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PaggnotfoundComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PaggnotfoundComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
