import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { LegislatorsenthistoryComponent } from './legislatorsenthistory.component';

describe('LegislatorsenthistoryComponent', () => {
  let component: LegislatorsenthistoryComponent;
  let fixture: ComponentFixture<LegislatorsenthistoryComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ LegislatorsenthistoryComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(LegislatorsenthistoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
