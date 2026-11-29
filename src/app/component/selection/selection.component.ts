import { Component, Input, Output, SimpleChanges, EventEmitter } from '@angular/core';
import { SelectionItemComponent } from './selection-item/selection-item.component';
import { Status } from '../../util/type.util';
import { NgStyle } from '@angular/common';

@Component({
  selector: 'component-selection',
  standalone: true,
  imports: [SelectionItemComponent, NgStyle],
  templateUrl: './selection.component.html',
  styleUrl: './selection.component.scss'
})
export class SelectionComponent {
  @Input() kind!: string;
  @Input() status!: Status;
  @Input() selectionData: any;
  @Output() routeIdUpdate = new EventEmitter<any>;
  isActive: boolean = false;
  indexValue: number | null = null;
  selectedId: number | null = null;
  value: string = 'init';
  isHovered: boolean = false;

  ngOnChanges(changes: SimpleChanges) {
    console.log('this', this);
    if(changes['selectionData'] && this.selectionData && this.selectionData.length > 0) {
      const selectionLength = this.selectionData.length;
      this.setSelection(this.selectionData[selectionLength - 1].label, selectionLength - 1, this.selectionData[selectionLength - 1].id);
    }
  }

  openSelection() {
    this.isActive = true;
  }

  setSelection(value: string, index: number, id: number) {
    this.isActive = false;
    this.value = value;
    this.selectedId = id;
    this.indexValue = index;
    this.emitRouteId();
  }

  isSelected(index: number) {
    return index === this.indexValue;
  }

  switchIsHovered() {
    this.isHovered = !this.isHovered
  }

  emitRouteId() {
    this.routeIdUpdate.emit(this.selectedId);
  }

  getHeight() { //35.5 each
    if(!this.isActive) {
      return '52px';
    } else {
      return ((this.selectionData.length * 35.5) + 16) + 'px';
    }
  }
}
