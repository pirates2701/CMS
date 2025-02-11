import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ArticleshistoryComponent } from './articleshistory.component';

describe('ArticleshistoryComponent', () => {
  let component: ArticleshistoryComponent;
  let fixture: ComponentFixture<ArticleshistoryComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ArticleshistoryComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ArticleshistoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
