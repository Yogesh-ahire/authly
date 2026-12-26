
import useAuth from "@/auth/store";
import { Spinner } from "@/components/ui/spinner";
import { refreshToken } from "@/services/AuthService";
import { useEffect, useRef } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";

function OAuthSuccess() {
  const hasStarted = useRef(false);

  const changeLocalLoginData = useAuth(
    (state) => state.changeLocalLoginData
  );

  const navigate = useNavigate();

  useEffect(() => {
    if (hasStarted.current) return;

    hasStarted.current = true;

    async function getAccessToken() {
      try {
        const responseLoginData = await refreshToken();

        console.log("OAuth login response:", responseLoginData);

        changeLocalLoginData(
          responseLoginData.accessToken,
          responseLoginData.user,
          true
        );

        toast.success("Login successful!");

        navigate("/dashboard", { replace: true });

      } catch (error) {
        console.error("OAuth login failed:", error);

        toast.error("Error while logging in!");

        navigate("/login", { replace: true });

      }
    }

    getAccessToken();
  }, [changeLocalLoginData, navigate]);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 p-10">
      <Spinner />
      <h1 className="text-2xl font-semibold">
        Please wait...
      </h1>
      <p className="text-sm text-muted-foreground">
        Completing your authentication
      </p>
    </div>
  );
}

export default OAuthSuccess;
