import React, { useState, useEffect } from "react";
import { useNavigate, Link, useSearchParams } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import {
  Eye,
  EyeOff,
  CheckCircle,
  XCircle,
  AlertCircle,
  Info,
} from "lucide-react";
import { toast } from "sonner";
import { Alert, AlertTitle, AlertDescription } from "../components/ui/alert";
import logo from "../assets/logo.png";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [alertMessage, setAlertMessage] = useState({
    type: null,
    title: null,
    message: null,
  });
  const { login } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const justRegistered = searchParams.get("registered");
  const justLoggedOut = searchParams.get("loggedout");

  // Bericht tonen bij succesvolle registratie
  useEffect(() => {
    if (justRegistered) {
      setAlertMessage({
        type: "success",
        title: "Registratie Succesvol!",
        message: "Je account is aangemaakt. Log nu in met je gegevens.",
      });
      toast.success("Account succesvol aangemaakt!");
    }
  }, [justRegistered]);

  // Bericht tonen bij uitloggen
  useEffect(() => {
    if (justLoggedOut) {
      setAlertMessage({
        type: "info",
        title: "Uitgelogd",
        message: "Je bent succesvol uitgelogd. Log opnieuw in.",
      });
      toast.info("Je bent uitgelogd");
    }
  }, [justLoggedOut]);

  // Alert automatisch verbergen na 5 seconden
  useEffect(() => {
    if (alertMessage.message) {
      const timer = setTimeout(() => {
        setAlertMessage({ type: null, title: null, message: null });
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [alertMessage]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validatie
    if (!email || !password) {
      setAlertMessage({
        type: "warning",
        title: "Ontbrekende Velden",
        message: "Vul zowel je email als wachtwoord in.",
      });
      toast.error("Vul alle velden in");
      return;
    }

    if (!email.includes("@")) {
      setAlertMessage({
        type: "warning",
        title: "Ongeldig Email",
        message: "Voer een geldig emailadres in.",
      });
      toast.error("Ongeldig emailadres");
      return;
    }

    setIsLoading(true);
    setAlertMessage({ type: null, title: null, message: null });

    try {
      const result = await login(email, password);
      console.log("Login result:", result);

      if (result.success) {
        setAlertMessage({
          type: "success",
          title: "Welkom Terug!",
          message: `Je bent succesvol ingelogd als ${result.user?.role}. Je wordt doorgestuurd...`,
        });
        toast.success("Succesvol ingelogd!");

        // Doorsturen op basis van rol
        setTimeout(() => {
          if (result.user?.role === "owner") {
            navigate("/owner/dashboard");
          } else if (result.user?.role === "instructor") {
            navigate("/instructor/dashboard");
          } else if (result.user?.role === "student") {
            navigate("/student/dashboard");
          } else {
            navigate("/dashboard");
          }
        }, 1500);
      } else {
        // Error handling
        let errorTitle = "Login Mislukt";
        let errorMessage = "Controleer je email en wachtwoord.";

        if (result.message) {
          errorMessage = result.message;
        } else if (result.error) {
          errorMessage = result.error;
        } else if (result.errors) {
          const errors = Object.values(result.errors).flat();
          errorMessage = errors.join(", ");
        }

        // Specifieke foutmeldingen
        if (
          errorMessage.toLowerCase().includes("email") ||
          errorMessage.toLowerCase().includes("adres")
        ) {
          errorTitle = "Email Niet Gevonden";
          errorMessage =
            "Dit emailadres is niet geregistreerd. Controleer je email of registreer een nieuw account.";
        } else if (
          errorMessage.toLowerCase().includes("password") ||
          errorMessage.toLowerCase().includes("wachtwoord")
        ) {
          errorTitle = "Onjuist Wachtwoord";
          errorMessage =
            "Het ingevoerde wachtwoord is onjuist. Probeer opnieuw.";
        }

        setAlertMessage({
          type: "destructive",
          title: errorTitle,
          message: errorMessage,
        });
        toast.error(errorMessage);
      }
    } catch (error) {
      console.error("Login error:", error);
      setAlertMessage({
        type: "destructive",
        title: "Netwerkfout",
        message:
          "Er is een verbindingsprobleem. Controleer je internetverbinding en probeer opnieuw.",
      });
      toast.error("Netwerkfout - probeer opnieuw");
    } finally {
      setIsLoading(false);
    }
  };

  const getAlertIcon = (type) => {
    switch (type) {
      case "success":
        return <CheckCircle className="h-4 w-4" />;
      case "destructive":
        return <XCircle className="h-4 w-4" />;
      case "warning":
        return <AlertCircle className="h-4 w-4" />;
      case "info":
        return <Info className="h-4 w-4" />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-xl border-0">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-teal-100 p-3 rounded-2xl shadow-lg">
              <img
                src={logo}
                alt="Rijschool Logo"
                className="h-12 w-12 object-contain"
              />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold text-gray-800">
            Welkom Terug!
          </CardTitle>
          <CardDescription className="text-gray-600">
            Log in met je email en wachtwoord
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* Alert berichten */}
          {alertMessage.type && (
            <div className="mb-4 animate-in fade-in slide-in-from-top-2 duration-300">
              <Alert variant={alertMessage.type}>
                {getAlertIcon(alertMessage.type)}
                <AlertTitle>{alertMessage.title}</AlertTitle>
                <AlertDescription>{alertMessage.message}</AlertDescription>
              </Alert>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email veld */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-gray-700 font-medium">
                Email Adres
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="jouw@email.nl"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
                autoComplete="email"
                className="focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              />
            </div>

            {/* Wachtwoord veld */}
            <div className="space-y-2">
              <Label htmlFor="password" className="text-gray-700 font-medium">
                Wachtwoord
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isLoading}
                  className="focus:ring-2 focus:ring-teal-500 focus:border-teal-500 pr-10"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Inlog knop */}
            <Button
              type="submit"
              className="w-full bg-primary hover:bg-primary-dark transition-all duration-200 shadow-md hover:shadow-lg"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Bezig met inloggen...
                </div>
              ) : (
                "Inloggen"
              )}
            </Button>
          </form>

          {/* Registratie link */}
          <div className="mt-6 text-center text-sm">
            <span className="text-gray-600">Nog geen account? </span>
            <Link
              to="/register"
              className="text-teal-600 font-medium hover:underline transition-colors"
            >
              Registreren
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
