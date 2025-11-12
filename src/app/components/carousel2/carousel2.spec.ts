import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Carousel2 } from './carousel2';

describe('Carousel2', () => {
  let component: Carousel2;
  let fixture: ComponentFixture<Carousel2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Carousel2]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Carousel2);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
