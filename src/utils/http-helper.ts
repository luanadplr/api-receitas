import { HTTP } from "../models/httpModel";

export const ok = (data: any) => {
  return {
    statusCode: 200,
    body: data,
  };
};
