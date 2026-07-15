import { Component, OnInit, ViewChild } from '@angular/core';
import {
  CameraService,
  CesiumService,
  CirclesEditorService,
  EllipsesEditorService,
  RectanglesEditorService,
  HippodromeEditorService,
  PointsEditorService,
  PolygonsEditorService,
  PolylineEditorObservable,
  RangeAndBearingComponent,
  ZoomToRectangleService,
  CircleEditorObservable,
  EllipseEditorObservable,
  PolygonEditorObservable,
  RectangleEditorObservable,
  HippodromeEditorObservable,
  PointEditorObservable
} from '@greenmice/ngx-cesium';

type EditorObservable = CircleEditorObservable | EllipseEditorObservable | PolygonEditorObservable |
  RectangleEditorObservable | HippodromeEditorObservable | PointEditorObservable | PolylineEditorObservable;

@Component({
    selector: 'toolbar-example',
    templateUrl: 'toolbar-example.component.html',
    providers: [
        ZoomToRectangleService,
        PointsEditorService,
        CirclesEditorService,
        EllipsesEditorService,
        PolygonsEditorService,
        RectanglesEditorService,
        HippodromeEditorService
    ],
    standalone: false
})
export class ToolbarExampleComponent implements OnInit {
  rnb: PolylineEditorObservable;
  @ViewChild('rangeAndBearing') private rangeAndBearing: RangeAndBearingComponent;
  
  private editorObservables: EditorObservable[] = [];

  constructor(
    private cameraService: CameraService,
    private zoomToRectangleService: ZoomToRectangleService,
    private cesiumService: CesiumService,
    private pointEditor: PointsEditorService,
    private circlesEditor: CirclesEditorService,
    private ellipsesEditor: EllipsesEditorService,
    private polygonsEditor: PolygonsEditorService,
    private rectanglesEditor: RectanglesEditorService,
    private hippodromesEditor: HippodromeEditorService,
  ) {
    this.zoomToRectangleService.init(cesiumService, cameraService);
  }

  ngOnInit() {
  }

  createRangeAndBearing() {
    if (this.rnb) {
      this.rnb.dispose();
    }

    this.rnb = this.rangeAndBearing.create();
  }

  zoomToRectangle() {
    this.zoomToRectangleService.activate();
  }

  goHome() {
    this.cameraService.cameraFlyTo({destination: Cesium.Cartesian3.fromDegrees(35.21, 31.77, 200000)});
  }

  drawPoint() {
    const obs = this.pointEditor.create();
    this.editorObservables.push(obs);
  }

  drawCircle() {
    const obs = this.circlesEditor.create();
    this.editorObservables.push(obs);
  }

  drawEllipse() {
    const obs = this.ellipsesEditor.create();
    this.editorObservables.push(obs);
  }

  drawPolygon() {
    const obs = this.polygonsEditor.create();
    this.editorObservables.push(obs);
  }

  drawRectangle() {
    const obs = this.rectanglesEditor.create();
    this.editorObservables.push(obs);
  }

  drawHippodrome() {
    const obs = this.hippodromesEditor.create();
    this.editorObservables.push(obs);
  }

  clearAll() {
    // Dispose range and bearing
    if (this.rnb) {
      this.rnb.dispose();
      this.rnb = null;
    }
    
    // Dispose all editor observables
    this.editorObservables.forEach(obs => {
      if (obs && typeof obs.dispose === 'function') {
        obs.dispose();
      }
    });
    this.editorObservables = [];
  }
}
