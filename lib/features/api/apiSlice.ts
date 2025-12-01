import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export interface Mandate {
  mandateId: string;
  status: "active" | "cancelled";
  bankSortCode: string;
  bankAccountNumber: string;
}

export interface MandateDetails {
  customerName: string;
  accountNumber: string;
  sortCode: string;
  amount: number;
}

export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({ baseUrl: "/api" }),
  tagTypes: ["Mandate"],
  endpoints: (builder) => ({
    getMandate: builder.query<Mandate, void>({
      query: () => "/direct-debits/mandate",
      providesTags: ["Mandate"],
    }),
    createMandate: builder.mutation<Mandate, MandateDetails>({
      query: (body) => ({
        url: "/direct-debits/mandate",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Mandate"],
    }),
    cancelMandate: builder.mutation<Mandate, string>({
      query: (mandateId) => {
        const url = `/direct-debits/mandates/${mandateId}/cancel`
        console.log({url});
        console.log({mandateId});        
        return {
          url,
          method: "PUT",
        };
      },
      invalidatesTags: ["Mandate"],
    }),
  }),
});

export const {
  useGetMandateQuery,
  useCreateMandateMutation,
  useCancelMandateMutation,
} = api;
