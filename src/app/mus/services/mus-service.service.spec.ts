import { TestBed, inject } from '@angular/core/testing';

import { MusServiceService } from './mus-service.service';

describe('MusServiceService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [MusServiceService]
    });
  });

  it('should be created', inject([MusServiceService], (service: MusServiceService) => {
    expect(service).toBeTruthy();
  }));
});
