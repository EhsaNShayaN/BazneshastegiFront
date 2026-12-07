import {BaseResult} from './BaseResult';

export interface PayListForPortalResponse extends BaseResult<PayListForPortal[]> {
}

export interface PayListForPortal {
  payId: string | null;
  payType: string | null;
  pensionaryID: string | null;
  personID: string | null;
  pensionaryIsRetired: boolean | null;
  retirementStatementID: string | null;
  payAmount: number | null;
  payDebitAmount: number | null;
  payCreditAmount: number | null;
  payDate: string | null;
  payConfirmDate: string | null;
  currentYear: number | null;
  currentMonth: number | null;
  requestID: string | null;
  personNationalCode: string | null;
  personFirstName: string | null;
  personLastName: string | null;
  personEmploymentTypeName: string | null;
  personBankName: string | null;
  personBankBranchName: string | null;
  personAccount: string | null;
}

export interface PayResponse extends BaseResult<Pay> {
}

export interface Pay {
  payID: string | null;
  payType: string | null;
  pensionaryID: string | null;
  personID: string | null;
  pensionaryIsRetired: boolean | null;
  retirementStatementID: string | null;
  payAmount: number | null;
  payDebitAmount: number | null;
  payCreditAmount: number | null;
  payDate: string | null;
  payConfirmDate: string | null;
  currentYear: number | null;
  currentMonth: number | null;
  requestID: string | null;
  personNationalCode: string | null;
  personFirstName: string | null;
  personLastName: string | null;
  personEmploymentTypeName: string | null;
  personBankName: string | null;
  personBankBranchName: string | null;
  personAccount: string | null;
  payItemList: PayItem[];
}

export interface PayItem {
  payItemID: string | null;
  payItemAmount: number | null;
  payItemDate: string | null;
  payID: string | null;
  payItemTypeID: string | null;
  payItemTypeName: string | null;
  financialItemID: string | null;
  remainedAmount: number | null;
  financialItemAmount: number | null;
}
