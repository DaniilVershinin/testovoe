export type ApiMeter = {
  id: string;
  _type: string[];
  area: {
    id: string;
  };
  is_automatic: boolean | null;
  description: string | null;
  installation_date: string | null;
  initial_values: number[];
};

export type ApiArea = {
  id: string;
  number: number | null;
  str_number: string | null;
  str_number_full: string | null;
  house: {
    address: string | null;
  } | null;
};

export type ApiListResponse<T> = {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
};
