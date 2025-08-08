import { ReturnRequest } from "../types/ReturnRequest";

// Stockage en mémoire
const returnRequests: ReturnRequest[] = [];

export const saveReturn = (returnData: ReturnRequest): ReturnRequest => {
  returnRequests.push(returnData);
  return returnData;
};

export const getAllReturns = (): ReturnRequest[] => {
  return returnRequests;
};
