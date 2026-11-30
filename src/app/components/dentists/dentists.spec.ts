import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Dentists } from './dentists';

describe('Dentists', () => {
  let component: Dentists;
  let fixture: ComponentFixture<Dentists>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Dentists],
    }).compileComponents();

    fixture = TestBed.createComponent(Dentists);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
