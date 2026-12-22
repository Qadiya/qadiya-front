export interface AppConfig {
  /** true = بيانات وهمية (من غير backend). غيّريها لـ false لما الـ API يجهز. */
  useMockApi: boolean;
  apiUrl: string;
  mockDelayMs: number;
}

export const APP_CONFIG: AppConfig = {
  useMockApi: true,
  apiUrl: '/api',
  mockDelayMs: 600,
};
