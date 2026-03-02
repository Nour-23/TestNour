import { TestBed } from '@angular/core/testing';

import { ResserviceService } from './resservice.service';

describe('ResserviceService', () => {
  let service: ResserviceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ResserviceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
