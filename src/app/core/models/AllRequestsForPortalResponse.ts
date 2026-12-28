import {BaseResult} from './BaseResult';

export interface AllRequestsForPortalResponse extends BaseResult<AllRequestsForPortal[]> {
}

export interface AllRequestsForPortal {
  requestID: string;
  personID: string;
  personnelID: any | null;
  nationalCode: string;
  personFirstName: string;
  personLastName: string;
  requestDate: string;
  requestTypeID: string;
  requestText: string;
  insertUserID: any | null;
  updateUserID: any | null;
  requestFrom: any | null;
  state: number;
  stateName: string;
  requestTypeName: string;
  requestTypeNameFa: string;
  requestNO: string;
  conditionValue: any | null;
  isLocked: boolean;
  lockedUserID: any | null;
  page: string;
  expertUserName: string;
  conditions: any[];
  isPrintable: boolean;
}
