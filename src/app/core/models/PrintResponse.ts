import {BaseResult} from './BaseResult';

export interface PrintResponse extends BaseResult<Print> {
}

export interface Print {
  printTemplate: string;
  documentSignature: string;
}
