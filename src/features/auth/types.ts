export interface RegisterRequest {
	firstName: string;
	email: string;
	password: string;
}

export interface VerifyEmailRequest {
	token: string;
}

export interface ResendVerificationRequest {
	email: string;
}

export interface LoginRequest {
	email: string;
	password: string;
}
