import "server-only";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

interface OTPData {
  email: string;
  retryAfter: number;
  journey: "sign_up" | "forgot_password";
  pageTitle?: string;
  redirectToURL?: string;
  redirectBackURL?: string;
}

interface useWhatsAppOTPData {
  mobile: string;
  countryCode:string
  retryAfter?:number;
}

export interface AuthCode {
  authorization_code: string;
}

export const startOtpJourney = async (
  data: Omit<OTPData, "pageTitle" | "redirectToURL" | "redirectBackURL">
) => {
  (await cookies()).set("otp_data", JSON.stringify(data));

  redirect("/auth/otp");
};

export const setWhatsAppOtpJourney = async (data: useWhatsAppOTPData) => {
  (await cookies()).set("whatsAppOtp_data", JSON.stringify(data));
};

export const updateRetry = async (retryAfter: number) => {
  let data: OTPData = JSON.parse((await cookies()).get("otp_data")?.value!);
  data.retryAfter = retryAfter;
  (await cookies()).set("otp_data", JSON.stringify(data));
};

export const updateWhatsAppRetry = async (retryAfter: number) => {
  let data: useWhatsAppOTPData = JSON.parse(
    (await cookies()).get("whatsAppOtp_data")?.value!
  );
  data.retryAfter = retryAfter;
  (await cookies()).set("whatsAppOtp_data", JSON.stringify(data));
};

export const getOtpData = async (): Promise<Required<OTPData>> => {
  let data: OTPData = JSON.parse((await cookies()).get("otp_data")?.value!);

  return {
    ...data,
    pageTitle: data.journey === "sign_up" ? "Sign Up" : "Forgot Password",
    redirectBackURL:
      data.journey === "sign_up" ? "/auth/sign-up" : "/auth/forgot-password",
    redirectToURL:
      data.journey === "sign_up"
        ? "/auth/sign-up/set-password"
        : "/auth/forgot-password/set-password",
  };
};

export const getWhatsAppOtpData = async (): Promise<useWhatsAppOTPData | null> => {
  const cookieValue = (await cookies()).get("whatsAppOtp_data")?.value;
  if (!cookieValue) {
    return null;
  }
  try {
    let data: useWhatsAppOTPData = JSON.parse(cookieValue);
    return data;
  } catch (error) {
    console.error("Failed to parse WhatsApp OTP data:", error);
    return null;
  }
};



export const redirectAfterValidation = async (authCode: AuthCode) => {
  let data = await getOtpData();
  // cookies().delete("otp_data");
  (await cookies()).set("otp_authorization_code", authCode.authorization_code);
  redirect(data.redirectToURL);
};

export const getAuthCode = async (): Promise<string> => {
  return (await cookies()).get("otp_authorization_code")?.value!;
};

export const deleteAuthCode = async () => {
  (await cookies()).delete("otp_data");
  (await cookies()).delete("otp_authorization_code");
};

export const deleteWhatsAppCredentials = async () => {
  (await cookies()).delete("whatsAppOtp_data");
};

