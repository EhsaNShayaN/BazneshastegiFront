import {BaseResult} from './BaseResult';

export interface GetRequestHistoryByRequestNOResponse extends BaseResult<GetRequestHistoryByRequestNO[]> {
}

export interface GetRequestHistoryByRequestNO {
  requestID: string | null;
  stateName: string | null;
  accept: string | null;
  date: Date | null;
  description: string | null;
  firstName: string | null;
  lastName: string | null;
  roleName: string | null;
}
