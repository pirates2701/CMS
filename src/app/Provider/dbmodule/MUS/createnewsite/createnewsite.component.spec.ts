import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CreatenewsiteComponent } from './createnewsite.component';

describe('CreatenewsiteComponent', () => {
  let component: CreatenewsiteComponent;
  let fixture: ComponentFixture<CreatenewsiteComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CreatenewsiteComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CreatenewsiteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
