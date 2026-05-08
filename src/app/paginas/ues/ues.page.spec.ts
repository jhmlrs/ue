import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UesPage } from './ues.page';

describe('UesPage', () => {
  let component: UesPage;
  let fixture: ComponentFixture<UesPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(UesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
