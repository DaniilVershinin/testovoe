export const METERS_PAGE_SIZE = 20;

export type MeterSnapshot = {
  id: string;
  meterTypes: string[];
  areaId: string;
  isAutomatic: boolean;
  description: string;
  installationDate: string | null;
  initialValues: number[];
  isDeleting: boolean;
};

export type AreaSnapshot = {
  id: string;
  address: string;
};
