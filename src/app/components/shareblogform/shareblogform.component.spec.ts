import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ShareblogformComponent } from './shareblogform.component';

describe('ShareblogformComponent', () => {
  let component: ShareblogformComponent;
  let fixture: ComponentFixture<ShareblogformComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ShareblogformComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ShareblogformComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
