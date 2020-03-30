import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PagebackgroundcolorComponent } from './pagebackgroundcolor.component';

describe('PagebackgroundcolorComponent', () => {
  let component: PagebackgroundcolorComponent;
  let fixture: ComponentFixture<PagebackgroundcolorComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PagebackgroundcolorComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PagebackgroundcolorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
