import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailsresComponent } from './detailsres.component';

describe('DetailsresComponent', () => {
  let component: DetailsresComponent;
  let fixture: ComponentFixture<DetailsresComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DetailsresComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetailsresComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
