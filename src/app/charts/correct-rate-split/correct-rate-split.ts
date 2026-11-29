import { Component, computed, input } from '@angular/core';
import { NgxEchartsDirective } from 'ngx-echarts';

import { formatPercent, formatRate } from '../../core/format';
import { BAR_END_VERTICAL, BASE_OPTIONS, CATEGORY_AXIS, INIT_OPTS, PERCENT_AXIS } from '../base-options';
import { ChartCard } from '../chart-card/chart-card';
import { INK, SERIES } from '../palette';

const toPercent = (rate: number | null) => (rate === null ? null : Math.round(rate * 1000) / 10);

/** Una barra de la comparación: por ejemplo, "Con ayuda" y su tasa de resolución correcta. */
export interface RateBar {
  label: string;
  rate: number | null;
}

/**
 * Barras: resolución correcta separada en dos grupos, como con y sin ayuda, o con y sin reinicio.
 * Una sola serie, sin leyenda: el título la nombra.
 */
@Component({
  selector: 'app-correct-rate-split',
  imports: [NgxEchartsDirective, ChartCard],
  templateUrl: './correct-rate-split.html',
})
export class CorrectRateSplit {
  readonly title = input.required<string>();
  /** Encabezado de la primera columna de la tabla, por ejemplo "Ayuda". */
  readonly column = input.required<string>();
  readonly bars = input.required<RateBar[]>();
  protected readonly initOpts = INIT_OPTS;

  protected readonly rows = computed(() => this.bars().map((bar) => [bar.label, formatRate(bar.rate)]));

  protected readonly options = computed(() => {
    const bars = this.bars();
    return {
      ...BASE_OPTIONS,
      legend: { show: false },
      tooltip: { ...BASE_OPTIONS.tooltip, trigger: 'item', valueFormatter: (v: number | null) => formatPercent(v) },
      grid: { top: 24, right: 8, bottom: 24, left: 48 },
      xAxis: { type: 'category', data: bars.map((bar) => bar.label), ...CATEGORY_AXIS },
      yAxis: { type: 'value', ...PERCENT_AXIS },
      series: [
        {
          name: 'Resolución correcta',
          type: 'bar',
          data: bars.map((bar) => toPercent(bar.rate)),
          color: SERIES.teal,
          barMaxWidth: 40,
          itemStyle: { borderRadius: BAR_END_VERTICAL },
          label: { show: true, position: 'top', formatter: (p: { value: number | null }) => formatPercent(p.value), color: INK.secondary },
        },
      ],
    };
  });
}
