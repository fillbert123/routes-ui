import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SegmentedItemComponent } from './segmented-item.component';

describe('SegmentedItemComponent', () => {
  let component: SegmentedItemComponent;
  let fixture: ComponentFixture<SegmentedItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SegmentedItemComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SegmentedItemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
