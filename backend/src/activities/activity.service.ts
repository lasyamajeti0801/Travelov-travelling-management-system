import * as fs from 'fs';
import * as path from 'path';
import { Activity } from '@travelov/types';
import { NotFoundException } from '../common/http.exceptions';

export class ActivityService {
  private static cachedActivities: Activity[] | null = null;

  private static loadActivities(): Activity[] {
    if (this.cachedActivities) return this.cachedActivities;
    const filePath = path.join(process.cwd(), 'data', 'activities', 'activities.data.json');
    if (fs.existsSync(filePath)) {
      const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
      this.cachedActivities = data;
      return data;
    }
    return [];
  }

  static async searchActivities(filter?: {
    destinationId?: string;
    category?: string;
    maxPrice?: number;
  }): Promise<Activity[]> {
    let activities = this.loadActivities();

    if (filter?.destinationId) {
      activities = activities.filter(a => a.destinationId === filter.destinationId);
    }
    if (filter?.category) {
      activities = activities.filter(a => a.category === filter.category);
    }
    if (filter?.maxPrice) {
      activities = activities.filter(a => a.pricePerPerson <= filter.maxPrice!);
    }

    return activities;
  }

  static async getActivityById(id: string): Promise<Activity> {
    const activities = this.loadActivities();
    const act = activities.find(a => a.id === id);
    if (!act) {
      throw new NotFoundException(`Activity with ID '${id}' not found`);
    }
    return act;
  }
}
