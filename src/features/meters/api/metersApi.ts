import { request } from './httpClient';
import type { ApiArea, ApiListResponse, ApiMeter } from './metersApi.types';

export function fetchMeters(limit: number, offset: number) {
  const params = new URLSearchParams({
    limit: String(limit),
    offset: String(Math.max(offset, 0)),
  });

  return request<ApiListResponse<ApiMeter>>(`/meters/?${params.toString()}`);
}

export function fetchAreas(ids: string[]) {
  const params = new URLSearchParams();

  ids.forEach((id) => {
    params.append('id__in', id);
  });

  return request<ApiListResponse<ApiArea>>(`/areas/?${params.toString()}`);
}

export function deleteMeter(id: string) {
  return request<void>(`/meters/${id}/`, {
    method: 'DELETE',
  });
}
