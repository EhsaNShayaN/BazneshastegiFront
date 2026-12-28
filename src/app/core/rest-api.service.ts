import {HttpClient, HttpErrorResponse} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {BehaviorSubject, map, Observable, throwError} from 'rxjs';
import {catchError} from 'rxjs/operators';
import {endpoint} from './services/cookie-utils';
import {BaseResult} from './models/BaseResult';
import {RequestTypeResponse} from './models/RequestTypeResponse';
import {LookUpDataResponse} from './models/LookUpResponse';
import {PersonInfo, PersonInfoResponse} from './models/PersonInfoResponse';
import {InsertRequest, InsertRequestAttachment, InsertRequestComplementary} from '../features/forms/pay-fraction-certificate/pay-fraction-certificate.model';
import {InsertResponse} from './models/InsertResponse';
import {InsertComplementaryResponse} from './models/InsertComplementaryResponse';
import {RelatedPersonsResponse} from './models/RelatedPersonsResponse';
import {LoginForPortalResponse} from './models/LoginForPortalResponse';
import {RequestTypeAttachmentResponse} from './models/RequestTypeAttachmentResponse';
import {InsertRequestAttachmentResponse} from './models/InsertRequestAttachmentResponse';
import {ActiveFacilitiesOfPersonResponse} from './models/ActiveFacilitiesOfPersonResponse';
import {GetRequestTypeConfigResponse} from './models/GetRequestTypeConfigResponse';
import {GetRequestTypeGuideResponse} from './models/GetRequestTypeGuideResponse';
import {GetLookupResponse} from './models/GetLookupResponse';
import {BreakdownRequest} from '../features/forms/breakdown/breakdown.model';
import {DeathAidRequest} from '../features/forms/death-aid/death-aid.model';
import {GrandInAidRequest} from '../features/forms/grandIn-aid/grandIn-aid.model';
import {DisabilityAidRequest} from '../features/forms/disability-aid/disability-aid.model';
import {EducationalIntroductionRequest} from '../features/forms/educational-introduction/educational-introduction.model';
import {SportIntroductionRequest} from '../features/forms/sport-introduction/sport-introduction.model';
import {NursingHelpRequest} from '../features/forms/nursing-help/nursing-help.model';
import {MarriageLoanRequest} from '../features/forms/marriage-loan/marriage-loan.model';
import {MarriageAidRequest} from '../features/forms/mariage-aid/marriage-aid.model';
import {RetiredGoodsBasketRequest} from '../features/forms/retired-goods-basket/retired-goods-basket.model';
import {HeirGoodsBasketRequest} from '../features/forms/heir-goods-basket/heir-goods-basket.model';
import {ImprestRequest} from '../features/forms/imprest/imprest.model';
import {NewRelatedRequest} from '../features/forms/new-related/new-related.model';
import {RelationshipResponse} from './models/RelationshipResponse';
import {RelatedListForPortalResponse} from './models/RelatedListForPortalResponse';
import {TempPersonsResponse} from './models/TempPersonsResponse';
import {CalculateMedicalTreatmentCostResponse} from './models/CalculateMedicalTreatmentCostResponse';
import {AppConfigService} from './services/config.service';
import {GetRequestHistoryByRequestNOResponse} from './models/GetRequestHistoryByRequestNOResponse';
import {RetirementStatementListForPortalResponse, RetirementStatementResponse} from './models/RetirementStatementListForPortalResponse';
import {PayListForPortalResponse, PayResponse} from './models/PayResponse';
import {AllRequestsForPortalResponse} from './models/AllRequestsForPortalResponse';
import {PrintResponse} from './models/PrintResponse';

@Injectable({
  providedIn: 'root'
})
export class RestApiService {
  personInfoSubject: BehaviorSubject<PersonInfo | null> = new BehaviorSubject<PersonInfo | null>(null);
  formSubmittedSubject: BehaviorSubject<string> = new BehaviorSubject<string>('');

  constructor(private http: HttpClient,
              private config: AppConfigService) {
  }

  loginForPortal(nationalCode: string, cellPhone: string): Observable<any> {
    return this.http.get<LoginForPortalResponse>(
      `${endpoint(this.config.apiUrl)}forms/loginForPortal?nationalCode=${nationalCode}&cellPhone=${cellPhone}`)
      .pipe(catchError(this.handleError));
  }

  getPersonInfo(): Observable<any> {
    return this.http.get<PersonInfoResponse>(`${endpoint(this.config.apiUrl)}forms/personInfo`)
      .pipe(catchError(this.handleError),
        map((d: PersonInfoResponse) => {
          if (d.isSuccess) {
            this.personInfoSubject.next(d.data);
          }
          return d;
        }));
  }

  getActiveFacilitiesOfPerson(requestTypeId: string): Observable<any> {
    return this.http.get<ActiveFacilitiesOfPersonResponse>(`${endpoint(this.config.apiUrl)}forms/activeFacilitiesOfPerson?requestTypeId=${requestTypeId}`,).pipe(
      catchError(this.handleError)
    );
  }

  getRequestTypeConfig(requestTypeId: string,
                       lookupID: string | null = null,
                       facilityReceiverRelationshipID: number | null = null,
                       pensionaryStatusCategory: string | null = null,
                       genderLookupID: string | null = null,
                       facilityReceiverPersonID: string | null = null): Observable<any> {
    let query = `${endpoint(this.config.apiUrl)}forms/getRequestTypeConfig?requestTypeId=${requestTypeId}`;
    if (lookupID) {
      query += `&lookupID=${lookupID}`;
    }
    if (facilityReceiverRelationshipID) {
      query += `&facilityReceiverRelationshipID=${facilityReceiverRelationshipID}`;
    }
    if (pensionaryStatusCategory) {
      query += `&pensionaryStatusCategory=${pensionaryStatusCategory}`;
    }
    if (genderLookupID) {
      query += `&genderLookupID=${genderLookupID}`;
    }
    if (facilityReceiverPersonID) {
      query += `&facilityReceiverPersonID=${facilityReceiverPersonID}`;
    }
    return this.http.get<GetRequestTypeConfigResponse>(query).pipe(
      catchError(this.handleError)
    );
  }

  getRequestTypeGuide(requestTypeId: string): Observable<any> {
    return this.http.get<GetRequestTypeGuideResponse>(`${endpoint(this.config.apiUrl)}forms/getRequestTypeGuide?requestTypeId=${requestTypeId}`).pipe(
      catchError(this.handleError)
    );
  }

  getLookup(lookupType: string): Observable<any> {
    return this.http.get<GetLookupResponse>(`${endpoint(this.config.apiUrl)}forms/getLookup?lookupType=${lookupType}`).pipe(
      catchError(this.handleError)
    );
  }

  getRelatedPersons(): Observable<any> {
    return this.http.get<RelatedPersonsResponse>(`${endpoint(this.config.apiUrl)}forms/relatedPersons`,).pipe(
      catchError(this.handleError)
    );
  }

  getRelatedListForPortal(requestTypeID: string): Observable<any> {
    const data = {requestTypeID};
    return this.http.post<RelatedListForPortalResponse>(`${endpoint(this.config.apiUrl)}forms/relatedListForPortal`, data).pipe(
      catchError(this.handleError)
    );
  }

  getNewPersonByParentId(): Observable<any> {
    return this.http.get<RelatedPersonsResponse>(`${endpoint(this.config.apiUrl)}forms/newPersonByParentId`,).pipe(
      catchError(this.handleError)
    );
  }

  getTempPerson(): Observable<any> {
    return this.http.get<TempPersonsResponse>(`${endpoint(this.config.apiUrl)}forms/getTempPerson`).pipe(
      catchError(this.handleError)
    );
  }

  getRequestTypeAttachment(requestTypeID: string): Observable<any> {
    return this.http.get<RequestTypeAttachmentResponse>(`${endpoint(this.config.apiUrl)}forms/requestTypeAttachment?requestTypeID=${requestTypeID}`,).pipe(
      catchError(this.handleError)
    );
  }

  getRequestTypes(): Observable<any> {
    return this.http.get<RequestTypeResponse>(`${endpoint(this.config.apiUrl)}forms/requestTypes`,).pipe(
      catchError(this.handleError),
      map((d: RequestTypeResponse) => {
        return d;
      }));
  }

  getLookupData(lookupType: string, lookUpParentID: string): Observable<any> {
    let url = `${endpoint(this.config.apiUrl)}forms/lookupData?lookupType=${lookupType}`;
    if (lookUpParentID) {
      url += `&lookUpParentID=${lookUpParentID}`;
    }
    return this.http.get<LookUpDataResponse>(url,).pipe(
      catchError(this.handleError)
    );
  }

  getRelationship(relationshipID: string | null = null): Observable<any> {
    let url = `${endpoint(this.config.apiUrl)}forms/relationship`;
    if (relationshipID) {
      url += `?relationshipID=${relationshipID}`;
    }
    return this.http.get<RelationshipResponse>(url,).pipe(
      catchError(this.handleError)
    );
  }

  insert(model: InsertRequest): Observable<any> {
    return this.http.post<InsertResponse>(`${endpoint(this.config.apiUrl)}forms/insert`, model).pipe(
      catchError(this.handleError)
    );
  }

  insertComplementary(model: InsertRequestComplementary): Observable<any> {
    return this.http.post<InsertComplementaryResponse>(`${endpoint(this.config.apiUrl)}forms/insertComplementary`, model).pipe(
      catchError(this.handleError)
    );
  }

  insertRequestAttachment(model: InsertRequestAttachment, file: File): Observable<any> {
    const formData: FormData = this.toFormData(model);
    formData.append('file', file);
    return this.http.post<InsertRequestAttachmentResponse>(`${endpoint(this.config.apiUrl)}forms/insertRequestAttachment`, formData).pipe(
      catchError(this.handleError)
    );
  }

  toFormData<T extends Record<string, any>>(obj: T): FormData {
    const formData = new FormData();
    Object.entries(obj).forEach(([key, value]) => {
      if (value === undefined || value === null) return;

      if (value instanceof File || value instanceof Blob) {
        formData.append(key, value);
      } else if (Array.isArray(value)) {
        // Append the entire array as a JSON string
        formData.append(key, JSON.stringify(value));
      } else if (typeof value === 'object') {
        formData.append(key, JSON.stringify(value));
      } else {
        formData.append(key, String(value));
      }
    });
    return formData;
  }

  insertComplementary_WorkDisability(model: BreakdownRequest): Observable<any> {
    return this.http.post<BaseResult<BreakdownRequest>>(`${endpoint(this.config.apiUrl)}forms/insertComplementary_WorkDisability`, model).pipe(
      catchError(this.handleError)
    );
  }

  insertRequestComplementary_Burial(model: DeathAidRequest): Observable<any> {
    return this.http.post<BaseResult<DeathAidRequest>>(`${endpoint(this.config.apiUrl)}forms/insertComplementary_Burial`, model).pipe(
      catchError(this.handleError)
    );
  }

  insertRequestComplementary_Illness(model: GrandInAidRequest): Observable<any> {
    return this.http.post<BaseResult<GrandInAidRequest>>(`${endpoint(this.config.apiUrl)}forms/insertComplementary_Illness`, model).pipe(
      catchError(this.handleError)
    );
  }

  insertRequestComplementary_PhysicalDisability(model: DisabilityAidRequest): Observable<any> {
    return this.http.post<BaseResult<DisabilityAidRequest>>(`${endpoint(this.config.apiUrl)}forms/insertComplementary_PhysicalDisability`, model).pipe(
      catchError(this.handleError)
    );
  }

  insertRequestComplementary_IntroduceToEducationalPlace(model: EducationalIntroductionRequest): Observable<any> {
    return this.http.post<BaseResult<EducationalIntroductionRequest>>(`${endpoint(this.config.apiUrl)}forms/insertComplementary_IntroduceToEducationalPlace`, model).pipe(
      catchError(this.handleError)
    );
  }

  insertRequestComplementary_IntroduceToSportsVenue(model: SportIntroductionRequest): Observable<any> {
    return this.http.post<BaseResult<SportIntroductionRequest>>(`${endpoint(this.config.apiUrl)}forms/insertComplementary_IntroduceToSportsVenue`, model).pipe(
      catchError(this.handleError)
    );
  }

  insertRequestComplementary_NursingExpenses(model: NursingHelpRequest): Observable<any> {
    return this.http.post<BaseResult<NursingHelpRequest>>(`${endpoint(this.config.apiUrl)}forms/insertComplementary_NursingExpenses`, model).pipe(
      catchError(this.handleError)
    );
  }

  insertRequestComplementary_MarriageLoan(model: MarriageLoanRequest): Observable<any> {
    return this.http.post<BaseResult<MarriageLoanRequest>>(`${endpoint(this.config.apiUrl)}forms/insertComplementary_MarriageLoan`, model).pipe(
      catchError(this.handleError)
    );
  }

  insertRequestComplementary_MarriageAid(model: MarriageAidRequest): Observable<any> {
    return this.http.post<BaseResult<MarriageAidRequest>>(`${endpoint(this.config.apiUrl)}forms/insertComplementary_MarriageAid`, model).pipe(
      catchError(this.handleError)
    );
  }

  insertRequestComplementary_Imprest(model: ImprestRequest): Observable<any> {
    return this.http.post<BaseResult<ImprestRequest>>(`${endpoint(this.config.apiUrl)}forms/insertComplementary_Imprest`, model).pipe(
      catchError(this.handleError)
    );
  }

  insertRequestForEditBasketReceiveTypeRetired(model: RetiredGoodsBasketRequest): Observable<any> {
    return this.http.post<BaseResult<RetiredGoodsBasketRequest>>(`${endpoint(this.config.apiUrl)}forms/insertRequestForEditBasketReceiveTypeRetired`, model).pipe(
      catchError(this.handleError)
    );
  }

  insertRequestForEditBasketReceiveTypeHeir(model: HeirGoodsBasketRequest): Observable<any> {
    return this.http.post<BaseResult<HeirGoodsBasketRequest>>(`${endpoint(this.config.apiUrl)}forms/insertRequestForEditBasketReceiveTypeHeir`, model).pipe(
      catchError(this.handleError)
    );
  }

  insertNewPerson(model: NewRelatedRequest): Observable<any> {
    return this.http.post<BaseResult<NewRelatedRequest>>(`${endpoint(this.config.apiUrl)}forms/insertNewPerson`, model).pipe(
      catchError(this.handleError)
    );
  }

  updateNewPerson(model: NewRelatedRequest): Observable<any> {
    return this.http.post<BaseResult<NewRelatedRequest>>(`${endpoint(this.config.apiUrl)}forms/updateNewPerson`, model).pipe(
      catchError(this.handleError)
    );
  }

  insertRequestForEditPersonInfo(model: PersonInfo): Observable<any> {
    return this.http.post<BaseResult<PersonInfo>>(`${endpoint(this.config.apiUrl)}forms/insertRequestForEditPersonInfo`, model).pipe(
      catchError(this.handleError)
    );
  }

  setInstallmentAmount(requestTypeId: string, defaultAmount: string, instalementCount: number): Observable<any> {
    return this.http.get<ActiveFacilitiesOfPersonResponse>
    (`${endpoint(this.config.apiUrl)}forms/setInstalementAmount?requestTypeId=${requestTypeId}&defaultAmount=${defaultAmount}&DefaultInstalementCount=${instalementCount}`,).pipe(
      catchError(this.handleError)
    );
  }

  getSSOData(): Observable<any> {
    return this.http.get<any>(`${endpoint(this.config.apiUrl)}sso/test`).pipe(
      catchError(this.handleError)
    );
  }

  ssoLogout(): Observable<any> {
    return this.http.get<any>(`${endpoint(this.config.apiUrl)}sso/logout`).pipe(
      catchError(this.handleError)
    );
  }

  getCookieConsentStatus(): Observable<any> {
    return this.http.get<BaseResult<{ accepted: boolean }>>(`${endpoint(this.config.apiUrl)}cookie-consent/status`,
      {
        withCredentials: true
      }).pipe(
      catchError(this.handleError)
    );
  }

  setCookieConsent(): Observable<any> {
    return this.http.post<BaseResult<{ done: boolean }>>(`${endpoint(this.config.apiUrl)}cookie-consent`,
      {},
      {
        withCredentials: true
      }).pipe(
      catchError(this.handleError)
    );
  }

  calculateMedicalTreatmentCost(
    requestTypeId: string,
    lookupID: string | null = null,
    relatedPersonId: string | null = null,
    deliveryType: string | null = null): Observable<any> {
    let query = `${endpoint(this.config.apiUrl)}forms/calculateMedicalTreatmentCost?requestTypeId=${requestTypeId}`;
    if (lookupID) {
      query += `&serviceTypeLookupID=${lookupID}`;
    }
    if (relatedPersonId) {
      query += `&relatedPersonId=${relatedPersonId}`;
    }
    if (deliveryType) {
      query += `&deliveryType=${deliveryType}`;
    }
    return this.http.get<CalculateMedicalTreatmentCostResponse>(query).pipe(
      catchError(this.handleError)
    );
  }

  getRequestHistoryByRequestNO(requestNO: string): Observable<any> {
    return this.http.get<GetRequestHistoryByRequestNOResponse>(`${endpoint(this.config.apiUrl)}forms/getRequestHistoryByRequestNO?requestNO=${requestNO}`).pipe(
      catchError(this.handleError)
    );
  }

  getRetirementStatementListForPortal(): Observable<any> {
    return this.http.get<RetirementStatementListForPortalResponse>(`${endpoint(this.config.apiUrl)}forms/getRetirementStatementListForPortal`).pipe(
      catchError(this.handleError)
    );
  }

  getPayListForPortal(): Observable<any> {
    const payType = 'M';
    return this.http.get<PayListForPortalResponse>(`${endpoint(this.config.apiUrl)}forms/getPayListForPortal?payType=${payType}`).pipe(
      catchError(this.handleError)
    );
  }

  getRetirementStatement(retirementStatementID: string): Observable<any> {
    return this.http.get<RetirementStatementResponse>(`${endpoint(this.config.apiUrl)}forms/getRetirementStatement?RetirementStatementID=${retirementStatementID}`).pipe(
      catchError(this.handleError)
    );
  }

  getPay(payID: string): Observable<any> {
    return this.http.get<PayResponse>(`${endpoint(this.config.apiUrl)}forms/getPay?payID=${payID}`).pipe(
      catchError(this.handleError)
    );
  }

  getAllRequestsForPortal(): Observable<any> {
    return this.http.get<AllRequestsForPortalResponse>(`${endpoint(this.config.apiUrl)}forms/getAllRequestsForPortal`).pipe(
      catchError(this.handleError)
    );
  }

  getPrint(requestID: string): Observable<any> {
    return this.http.get<PrintResponse>(`${endpoint(this.config.apiUrl)}forms/getPrint?requestID=${requestID}`).pipe(
      catchError(this.handleError)
    );
  }

  handleError<T>(error: HttpErrorResponse): Observable<any> {
    if (error.error instanceof ErrorEvent) {
      console.error('An error occurred:', error.error.message);
    } else {
      console.log(error.error);
      console.error(
        `Backend returned code ${error.status}, ` +
        `body was: ${error.error}`);
    }
    return throwError('خطای نامشخص، لطفاً لحظاتی دیگر تلاش نمایید.');
  }
}
