import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Minister } from './minister';

describe('Minister', () => {
  let component: Minister;
  let fixture: ComponentFixture<Minister>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Minister],
    }).compileComponents();

    fixture = TestBed.createComponent(Minister);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
