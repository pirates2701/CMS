import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchresultnewComponent } from './searchresultnew.component';

describe('SearchresultnewComponent', () => {
  let component: SearchresultnewComponent;
  let fixture: ComponentFixture<SearchresultnewComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SearchresultnewComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SearchresultnewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
