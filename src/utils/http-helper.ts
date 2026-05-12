export const ok = (data: any) => {
  return {
    statusCode: 200,
    body: data,
  };
};

export const badrequest = (data: any) => {
  return {
    statusCode: 400,
    body: data,
  };
};
