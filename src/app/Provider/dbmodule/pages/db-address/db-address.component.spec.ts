import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DbAddressComponent } from './db-address.component';

describe('DbAddressComponent', () => {
  let component: DbAddressComponent;
  let fixture: ComponentFixture<DbAddressComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DbAddressComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DbAddressComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
