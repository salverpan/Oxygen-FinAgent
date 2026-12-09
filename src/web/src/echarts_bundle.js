import * as echarts from 'echarts/core'
import {
  TreemapChart, LineChart, BarChart, PieChart, ScatterChart,
  RadarChart, CandlestickChart, HeatmapChart, FunnelChart,
  SankeyChart, GraphChart, GaugeChart,
} from 'echarts/charts'
import {
  TooltipComponent, GridComponent, TitleComponent, LegendComponent,
  DataZoomComponent, MarkLineComponent, MarkPointComponent,
  MarkAreaComponent, VisualMapComponent, RadarComponent, GraphicComponent,
} from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'

echarts.use([
  TreemapChart, LineChart, BarChart, PieChart, ScatterChart,
  RadarChart, CandlestickChart, HeatmapChart, FunnelChart,
  SankeyChart, GraphChart, GaugeChart,
  TooltipComponent, GridComponent, TitleComponent, LegendComponent,
  DataZoomComponent, MarkLineComponent, MarkPointComponent,
  MarkAreaComponent, VisualMapComponent, RadarComponent, GraphicComponent,
  CanvasRenderer,
])

export { echarts }
