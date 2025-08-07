import axiosInstance from './axiosConfig';

export interface CommitteeMember {
  position: string;
  name: string;
  imageUrl?: string;
  order: number;
}

const getCommitteeMembers = async (): Promise<CommitteeMember[]> => {
  const response = await axiosInstance.get('/committee');
  return response.data;
};

export const committeeService = {
  getCommitteeMembers,
};
