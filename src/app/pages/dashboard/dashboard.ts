import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

import { DurationRange } from '../../charts/duration-range/duration-range';
import { FailureReasons } from '../../charts/failure-reasons/failure-reasons';
import { MortiseHeatmap } from '../../charts/mortise-heatmap/mortise-heatmap';
import { FurnitureRates } from '../../charts/furniture-rates/furniture-rates';
import { CorrectRateSplit, RateBar } from '../../charts/correct-rate-split/correct-rate-split';
import { OutcomeDonut } from '../../charts/outcome-donut/outcome-donut';
import { TimelineChart } from '../../charts/timeline-chart/timeline-chart';

import { DEVICES, Device, deviceName } from '../../core/devices';
import { formatRate, formatSeconds, formatSessions } from '../../core/format';
import { FURNITURE } from '../../core/furniture';
import { Filters, Metrics } from '../../core/models';
import { StatsApi } from '../../core/stats-api';


@Component({
  selector: 'app-dashboard',
  imports: [RouterLink, OutcomeDonut, TimelineChart, FurnitureRates, DurationRange, CorrectRateSplit, FailureReasons, MortiseHeatmap],
  templateUrl: './dashboard.html',
})
export class Dashboard {
  private readonly api = inject(StatsApi);
  private readonly title = inject(Title);

  /** Parámetro de la ruta (/:simulationId). */
  readonly simulationId = input.required<string>();

  // Filtros
  protected readonly furniture = signal('');
  protected readonly device = signal<Device | 'all'>('all');
  protected readonly from = signal('');
  protected readonly to = signal('');

  protected readonly filters = computed<Filters>(() => ({
    furniture_id: this.furniture() || null,
    device: this.device() === 'all' ? null : this.device(),
    from: this.from() || null,
    to: this.to() || null,
  }));

  /**
   * Cada mueble tiene sus propias cajas: el mapa de calor siempre muestra uno. Usa el del filtro o,
   * si el filtro está en "Todos", el que se elige dentro de la tarjeta.
   */
  protected readonly heatmapChoice = signal<string>(FURNITURE[0].id);
  protected readonly heatmapFurniture = computed(() => this.furniture() || this.heatmapChoice());

  protected readonly simulations = this.api.simulations();
  protected readonly summary = this.api.summary(this.simulationId, this.filters);
  protected readonly byFurniture = this.api.summary(this.simulationId, this.filters, () => 'furniture_id');
  /** Solo hace falta con el filtro de dispositivo en "Todos": si no, habría un solo grupo. */
  protected readonly byDevice = this.api.summary(this.simulationId, this.filters, () => (this.device() === 'all' ? 'device' : null));
  /** Los días se agrupan en la zona horaria de quien mira el tablero. */
  protected readonly timeline = this.api.timeline(
    this.simulationId,
    this.filters,
    Intl.DateTimeFormat().resolvedOptions().timeZone,
  );

  protected readonly failures = this.api.failures(this.simulationId, () => ({
    ...this.filters(),
    furniture_id: this.heatmapFurniture(),
  }));

  // value() lanza un error si la consulta falló: hasValue() permite mostrar el resto del tablero igual
  protected readonly timelineDays = computed(() => (this.timeline.hasValue() ? this.timeline.value().days : []));
  protected readonly mortises = computed(() => (this.failures.hasValue() ? this.failures.value().mortises : []));
  protected readonly furnitureGroups = computed(() =>
    this.byFurniture.hasValue() ? (this.byFurniture.value().groups ?? []) : [],
  );
  /** En el orden de DEVICES, para que cada dispositivo quede siempre en el mismo lugar. */
  protected readonly deviceGroups = computed(() => {
    const groups = this.byDevice.hasValue() ? (this.byDevice.value().groups ?? []) : [];
    return DEVICES.map((device) => groups.find((group) => group.key === device.id)).filter((group) => group !== undefined);
  });
  protected readonly deviceDimension = { title: 'dispositivo', column: 'Dispositivo', name: deviceName };

  protected readonly simulationName = computed(
    () =>
      (this.simulations.hasValue() ? this.simulations.value().simulations : []).find((s) => s.simulation_id === this.simulationId())?.name ??
      this.simulationId(),
  );

  protected readonly furnitureOptions = FURNITURE;
  protected readonly deviceOptions = DEVICES;

  protected helpBars(metrics: Metrics): RateBar[] {
    return [
      { label: 'Con ayuda', rate: metrics.help.correct_rate_with_help },
      { label: 'Sin ayuda', rate: metrics.help.correct_rate_without_help },
    ];
  }

  protected resetBars(metrics: Metrics): RateBar[] {
    return [
      { label: 'Con reinicio', rate: metrics.resets.correct_rate_with_reset },
      { label: 'Sin reinicio', rate: metrics.resets.correct_rate_without_reset },
    ];
  }
  protected readonly formatRate = formatRate;
  protected readonly formatSeconds = formatSeconds;
  protected readonly formatSessions = formatSessions;

  constructor() {
    effect(() => this.title.setTitle(`Bitácora · ${this.simulationName()}`));
  }

  protected clearFilters(): void {
    this.furniture.set('');
    this.device.set('all');
    this.from.set('');
    this.to.set('');
  }
}
