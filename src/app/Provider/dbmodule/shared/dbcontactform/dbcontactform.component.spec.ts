import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DbcontactformComponent } from './dbcontactform.component';

describe('DbcontactformComponent', () => {
  let component: DbcontactformComponent;
  let fixture: ComponentFixture<DbcontactformComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DbcontactformComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DbcontactformComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
