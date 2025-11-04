export interface ParkingInfo {
  canParkNow: boolean;
  decisionSummary: string;
  timeBreakdown: string;
  notesAndExceptions: string[];
  spanishSummary: string;
  parkingDurationMinutes: number;
}

export type InputType = 'camera' | 'image';
