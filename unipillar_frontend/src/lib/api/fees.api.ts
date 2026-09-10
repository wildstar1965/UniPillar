import api from '../axios';

export interface CollegeFee {
  id: string;
  college: string;
  category: string;
  tuitionFee: number;
  semesterFee: number;
  nonRefundableOneTimePayment: number;
  hostelMessFee: number;
  refundableDeposit: number;
  totalAmount: number;
}

const CATEGORY_DB_MAP: Record<string, string> = {
  "General / OBC (Income > 5L)":           "General  /  OBC     ( Income  > 5L )",
  "General / OBC / EWS (Income 1L to 5L)": "General  /  OBC / EWS     ( Income  1L to 5L )",
  "General / OBC / EWS (Income below 1L)": "General  /  OBC / EWS     ( Income  below 1L )",
  "SC / ST / All PwD":                     "SC / ST / All PwD",
};

export const fetchAllCollegeNames = async (): Promise<string[]> => {
  const { data } = await api.get<{ college: string }[]>('/fees/colleges');
  return data.map((d) => d.college);
};

export const fetchFeesByCollege = async (college: string): Promise<CollegeFee[]> => {
  const { data } = await api.get<CollegeFee[]>(
    `/fees/college?college=${encodeURIComponent(college)}`
  );
  return data;
};

export const fetchFeeByCollegeAndCategory = async (
  college: string,
  category: string
): Promise<CollegeFee | null> => {
  const rows = await fetchFeesByCollege(college);
  const dbCategory = CATEGORY_DB_MAP[category] ?? category;
  return rows.find((r) => r.category === dbCategory) ?? null;
};