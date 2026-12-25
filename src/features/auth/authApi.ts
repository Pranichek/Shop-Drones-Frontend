import type { User } from "../../entities/user/types";
import { baseApi } from "../../shared/api/baseApi";
import type {
	LoginRequest,
	RegisterRequest,
	ResendVerificationRequest,
	VerifyEmailRequest,
} from "./types";

export const authApi = baseApi.injectEndpoints({
	endpoints: (build) => ({
		register: build.mutation<void, RegisterRequest>({
			query: (body) => ({
				url: "/auth/register",
				method: "POST",
				body,
			}),
		}),
		verifyEmail: build.mutation<User, VerifyEmailRequest>({
			query: (body) => ({
				url: "/auth/verify-email",
				method: "POST",
				body,
			}),
			invalidatesTags: (user) => (user ? ["Me"] : []),
		}),
		resendVerification: build.mutation<void, ResendVerificationRequest>({
			query: (body) => ({
				url: "/auth/resend-verification",
				method: "POST",
				body,
			}),
		}),
		login: build.mutation<User, LoginRequest>({
			query: (body) => ({
				url: "/auth/login",
				method: "POST",
				body,
			}),
			invalidatesTags: (user) => (user ? ["Me"] : []),
		}),
		logout: build.mutation<void, void>({
			query: () => ({
				url: "/auth/logout",
				method: "POST",
			}),
			async onQueryStarted(_, { dispatch, queryFulfilled }) {
				try {
					await queryFulfilled;
				} catch {
					return;
				}
				dispatch(baseApi.util.resetApiState());
			},
		}),
	}),
});

export const {
	useRegisterMutation,
	useVerifyEmailMutation,
	useResendVerificationMutation,
	useLoginMutation,
	useLogoutMutation,
} = authApi;
