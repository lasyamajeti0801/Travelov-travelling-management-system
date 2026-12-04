import * as fs from 'fs';
import * as path from 'path';
import { TransitSchedule, TransportMode } from '@travelov/types';
import { NotFoundException } from '../common/http.exceptions';

export class TransportService {
  private static cachedSchedules: TransitSchedule[] | null = null;

  private static loadSchedules(): TransitSchedule[] {
    if (this.cachedSchedules) return this.cachedSchedules;
    const filePath = path.join(process.cwd(), 'data', 'transport', 'transit-schedules.data.json');
    if (fs.existsSync(filePath)) {
      const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
      this.cachedSchedules = data;
      return data;
    }
    return [];
  }

  static async searchTransit(filter?: {
    originCity?: string;
    destinationCity?: string;
    mode?: TransportMode;
    maxFare?: number;
  }): Promise<TransitSchedule[]> {
    let schedules = this.loadSchedules();

    if (filter?.originCity) {
      schedules = schedules.filter(s => s.originCity.toLowerCase() === filter.originCity!.toLowerCase());
    }
    if (filter?.destinationCity) {
      schedules = schedules.filter(s => s.destinationCity.toLowerCase() === filter.destinationCity!.toLowerCase());
    }
    if (filter?.mode) {
      schedules = schedules.filter(s => s.mode === filter.mode);
    }
    if (filter?.maxFare) {
      schedules = schedules.filter(s => s.fareAmount <= filter.maxFare!);
    }

    return schedules;
  }

  static async getScheduleById(id: string): Promise<TransitSchedule> {
    const schedules = this.loadSchedules();
    const schedule = schedules.find(s => s.id === id);
    if (!schedule) {
      throw new NotFoundException(`Transit schedule with ID '${id}' not found`);
    }
    return schedule;
  }

  static async compareFares(originCity: string, destinationCity: string): Promise<{
    origin: string;
    destination: string;
    options: {
      mode: string;
      cheapestFare: number;
      fastestDurationMinutes: number;
      serviceCount: number;
    }[];
  }> {
    const schedules = await this.searchTransit({ originCity, destinationCity });
    const modes = Array.from(new Set(schedules.map(s => s.mode)));

    const options = modes.map(mode => {
      const modeSchedules = schedules.filter(s => s.mode === mode);
      const cheapest = Math.min(...modeSchedules.map(s => s.fareAmount));
      const fastest = Math.min(...modeSchedules.map(s => s.durationMinutes));

      return {
        mode,
        cheapestFare: cheapest,
        fastestDurationMinutes: fastest,
        serviceCount: modeSchedules.length
      };
    });

    return {
      origin: originCity,
      destination: destinationCity,
      options
    };
  }
}
