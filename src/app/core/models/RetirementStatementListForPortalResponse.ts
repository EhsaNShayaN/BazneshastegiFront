import {BaseResult} from './BaseResult';

export interface RetirementStatementListForPortalResponse extends BaseResult<RetirementStatementListForPortal[]> {
}

export interface RetirementStatementListForPortal {
  retirementStatementID: string | null;
  pensionaryID: string | null;
  personID: string | null;
  personDeathDate: string | null;
  deathTimeForTemplate: string | null;
  retirementStatementIssueDate: string | null;
  retirementStatementIssueConfirmDate: string | null;
  retirementStatementRunDate: string | null;
  retirementStatementPayConfirmDate: string | null;
  retirementStatementNo: string | null;
  retirementStatementSerial: number | null;
  retirementStatementTypeID: string | null;
  retirementStatementTypeName: string | null;
  retirementStatementIsLast: boolean | null;
}

export interface RetirementStatementResponse extends BaseResult<RetirementStatement> {
}

export interface RetirementStatement {
  deathTimeForTemplate: string | null;
  retirementStatementID: string | null;
  pensionaryID: string | null;
  personID: string | null;
  pensionaryStatusID: string | null;
  retirementStatementIssueDate: string | null;
  retirementStatementIssueConfirmDate: string | null;
  retirementStatementRunDate: string | null;
  retirementStatementPayConfirmDate: string | null;
  retirementStatementRedirectDate: string | null;
  retirementStatementBaseDivisionCount: number | null;
  retirementStatementSpouseCount: number | null;
  retirementStatementChildrenThatGetRightCount: number | null;
  retirementStatementChildrenCount: number | null;
  retirementStatementRelatedCount: number | null;
  retirementStatementSerial: number | null;
  retirementStatementNo: string | null;
  retirementStatementDesc: string | null;
  retirementStatementTypeID: string | null;
  retirementDocumentID: string | null;
  retirementStatementIsLast: boolean | null;
  retirementStatementIsLockedForPayment: boolean | null;
  pensionaryStatusName: string | null;
  retirementStatementTypeName: string | null;
  retirementDocumentName: string | null;
  sumRetirementStatementAmount: number | null;
  documentSignature: string | null;
  retiredGroup: number | null;
  retirementDate: string | null;
  retirementStatementRelatedList: RetirementStatementRelated[];
  retirementStatementAmountList: RetirementStatementAmount[];
}

export interface RetirementStatementRelated {
  retirementStatementRelatedID: string | null;
  retirementStatementID: string | null;
  pensionaryID: string | null;
  personNationalCode: string | null;
  personFirstName: string | null;
  personLastName: string | null;
  personFatherName: string | null;
  personBirthDate: string | null;
  relationshipWithParentID: string | null;
  relationshipWithParentName: string | null;
  retirementStatemenRelatedtIsLockedForPayment: boolean | null;
  heirRight: number | null;
  maritalRight: number | null;
  childRight: number | null;
  supplementaryRight: number | null;
  motenasebSazi: number | null;
}

export interface RetirementStatementAmount {
  retirementStatementItemID: string | null;
  retirementStatementItemName: string | null;
  retirementStatementItemAmount: number | null;
}
