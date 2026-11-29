import { Component, Input, SimpleChanges } from '@angular/core';
import { IconComponent } from '../../icon/icon.component';
import { BadgeComponent } from '../../badge/badge.component';

@Component({
  selector: 'component-selection-item',
  standalone: true,
  imports: [IconComponent, BadgeComponent],
  templateUrl: './selection-item.component.html',
  styleUrl: './selection-item.component.scss'
})
export class SelectionItemComponent {
  @Input() kind!: string;
  @Input() option!: any;
  @Input() label!: string;
  @Input() isSelected: boolean = false;
  @Input() isActive: boolean = false;
}
