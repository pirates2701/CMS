import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DbstaticpageComponent } from './dbstaticpage.component';

describe('DbstaticpageComponent', () => {
  let component: DbstaticpageComponent;
  let fixture: ComponentFixture<DbstaticpageComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DbstaticpageComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DbstaticpageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
