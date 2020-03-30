import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ReadmoreblogComponent } from './readmoreblog.component';

describe('ReadmoreblogComponent', () => {
  let component: ReadmoreblogComponent;
  let fixture: ComponentFixture<ReadmoreblogComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ReadmoreblogComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ReadmoreblogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
