import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { MusreadmoredocumentComponent } from './musreadmoredocument.component';

describe('MusreadmoredocumentComponent', () => {
  let component: MusreadmoredocumentComponent;
  let fixture: ComponentFixture<MusreadmoredocumentComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MusreadmoredocumentComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MusreadmoredocumentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
