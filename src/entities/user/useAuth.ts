import { useGetMeQuery } from "./userApi";

export function useAuth() {
	const { data: user, isLoading } = useGetMeQuery();

	return { user, isLoading };
}
