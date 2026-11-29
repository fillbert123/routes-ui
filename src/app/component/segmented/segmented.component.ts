import { Component, Input, Output, SimpleChanges, EventEmitter } from '@angular/core';
import { SegmentedItemComponent } from "./segmented-item/segmented-item.component";
import { Status } from '../../util/type.util';

@Component({
  selector: 'component-segmented',
  standalone: true,
  imports: [SegmentedItemComponent],
  templateUrl: './segmented.component.html',
  styleUrl: './segmented.component.scss'
})
export class SegmentedComponent {
  @Input() status!: Status;
  @Input() selectionData: any;
  @Output() routeIdUpdate = new EventEmitter<any>;
  selectedIndex: number | any;
  selectedId: number = 0;

  ngOnChanges(changes: SimpleChanges) {
    if(changes['selectionData'] && this.selectionData) {
      this.selectedIndex = this.selectionData.length - 1;
      this.selectedId = this.selectionData[this.selectionData.length - 1].id;
      this.emitRouteId();
    }
  }

  isSelected(id: number) {
    return id === this.selectedId;
  }

  setSelectedId(index: any, id: any) {
    this.selectedIndex = index;
    this.selectedId = id;
    this.emitRouteId();
  }

  emitRouteId() {
    this.routeIdUpdate.emit(this.selectedId);
  }
}
