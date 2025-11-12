import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Carousel3 } from './carousel3';

describe('Carousel3', () => {
  let component: Carousel3;
  let fixture: ComponentFixture<Carousel3>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Carousel3]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Carousel3);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
