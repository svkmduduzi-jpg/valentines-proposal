
export interface RebuttalResponse {
  message: string;
  intensity: number;
}

export enum AppState {
  START = 'START',
  INVITED = 'INVITED',
  ACCEPTED = 'ACCEPTED'
}
