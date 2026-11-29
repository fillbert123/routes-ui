import { Component, Input } from '@angular/core';
import { BadgeComponent } from "../../badge/badge.component";
import { Status } from '../../../util/type.util';

@Component({
  selector: 'component-segmented-item',
  standalone: true,
  imports: [BadgeComponent],
  templateUrl: './segmented-item.component.html',
  styleUrl: './segmented-item.component.scss'
})
export class SegmentedItemComponent {
  @Input() status!: Status;
  @Input() label: string | any;
  @Input() isSelected!: boolean;
  @Input() id: number | any;
  @Input() currentTerminusData: any;
  @Input() completeTerminusData: any;
  @Input() viaData: any;
  @Input() loopDirection: any;
}
