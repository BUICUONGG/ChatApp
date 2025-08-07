// import { useAuthStore } from "./useAuthStore";
import { create } from "zustand";
import toast from "react-hot-toast";
import { axiosInstance } from "../lib/axios";

interface useChatStore {
  message?: any[];
  users?: any[];
  selectedUser?: any;
  isUsersLoading?: boolean;
  isMessageLoading?: boolean;
  getUsers: () => Promise<void>;
  getMessages: (userId: any) => Promise<void>;
  setSelectedUser: (selected: any) => any;
}

export const useChatStore = create<useChatStore>((set) => ({
  message: [],
  users: [],
  selectedUser: null,
  isUsersLoading: false,
  isMessageLoading: false,

  getUsers: async () => {
    set({ isUsersLoading: true });
    try {
      const res = await axiosInstance.get("/message/users");
      set({ users: res.data });
    } catch (error: any) {
      toast.error(error.response?.data?.message);
    } finally {
      set({ isUsersLoading: false });
    }
  },

  getMessages: async (userId) => {
    set({ isMessageLoading: true });
    try {
      const res = await axiosInstance.get(`/messages/${userId}`);
      set({ message: res.data });
    } catch (error: any) {
      toast.error(error.response?.data?.message);
    } finally {
      set({ isMessageLoading: false });
    }
  },

  setSelectedUser: (selectedUser) =>
    set({
      selectedUser,
    }),
}));
