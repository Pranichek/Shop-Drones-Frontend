import { baseApi } from "../../shared/api/baseApi";
import type { User } from "./types";

export const userApi = baseApi.injectEndpoints({
	endpoints: (build) => ({
		getMe: build.query<User, void>({
			query: () => "/auth/me",
			providesTags: ["Me"],
		}),
	}),
});

export const { useGetMeQuery } = userApi;
