import { Component, Input, SimpleChanges } from '@angular/core';
import { RouteService } from '../../service/api/route.service';
import { TitleComponent } from "../../component/title/title.component";
import { SegmentedComponent } from "../../component/segmented/segmented.component";
import { ListComponent } from "../../component/list/list.component";
import { SelectionComponent } from '../../component/selection/selection.component';

@Component({
  selector: 'stage-route',
  standalone: true,
  imports: [TitleComponent, SegmentedComponent, ListComponent, SelectionComponent],
  templateUrl: './route.component.html',
  styleUrl: './route.component.scss'
})
export class RouteComponent {
  @Input() routeGroupId!: number;
  headerStatus: 'active' | 'loading' = 'loading'; 
  routeGroupData: any;
  dataStatus: 'active' | 'loading' = 'loading';
  routeData: any;
  routeId: any;
  selectionData: any = [];

  constructor(private routeService: RouteService) { };

  ngOnChanges(changes: SimpleChanges) {
    if(changes['routeGroupId']) {
      this.fetchRouteGroupById(this.routeGroupId);
    }
  }

  fetchRouteGroupById(id: number) {
    this.headerStatus = 'loading';
    this.routeService.getRouteGroupById(id).subscribe({
      next: (res) => {
        this.routeGroupData = res;
        this.headerStatus = 'active';
        this.setSelectionData(res);
      },
      error: (err) => {
        console.log('error', err);
      }
    })
  }

  fetchRouteById(id: number) {
    this.dataStatus = 'loading';
    this.routeService.getRouteById(id).subscribe({
      next: (res) => {
        this.routeData = res;
        this.dataStatus = 'active';
      },
      error: (err) => {
        console.log('error', err);
      }
    })
  }

  handleIdUpdate(id: any) {
    this.routeId = id;
    this.fetchRouteById(this.routeId);
  }

  setSelectionData(data: any) {
    this.selectionData = [];
    data.route.forEach((selection: any) => {
      this.selectionData = [...this.selectionData, {
        'id': selection.id,
        'label': this.getSelectionLabel(selection),
        'data': selection
      }]
    })
  }

  getSelectionLabel(selection: any) {
    if (selection.loopDirection) {
      return `${selection.loopDirection.name} service`;
    } else if (selection.via) {
      return `For ${selection.currentTerminus.end.name} via ${selection.via.name}`;
    } else if(selection.currentTerminus.end.name === selection.completeTerminus.end.name) {
      return `For ${selection.currentTerminus.end.name}`;
    } else {
      return `For ${selection.currentTerminus.end.name} / ${selection.completeTerminus.end.name}`
    }
  }
}
