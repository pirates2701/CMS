import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AnonymousQuestionnaireComponent } from './anonymous-questionnaire.component';

describe('AnonymousQuestionnaireComponent', () => {
  let component: AnonymousQuestionnaireComponent;
  let fixture: ComponentFixture<AnonymousQuestionnaireComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AnonymousQuestionnaireComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AnonymousQuestionnaireComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
