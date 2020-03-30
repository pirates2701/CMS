import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DbmoduleComponent } from './dbmodule.component';

describe('DbmoduleComponent', () => {
  let component: DbmoduleComponent;
  let fixture: ComponentFixture<DbmoduleComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DbmoduleComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DbmoduleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
