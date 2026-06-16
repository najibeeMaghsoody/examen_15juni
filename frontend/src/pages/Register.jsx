import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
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
import { toast } from "sonner";
import {
  ArrowLeft,
  CheckCircle,
  XCircle,
  AlertCircle,
  Info,
  Eye,
  EyeOff,
} from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { Alert, AlertTitle, AlertDescription } from "../components/ui/alert";
import logo from "../assets/logo.png";

const Register = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [name, setName] = useState("");
  const [address, setAddress] = useState(""); // Toegevoegd
  const [phone, setPhone] = useState(""); // Toegevoegd
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordConfirmation, setShowPasswordConfirmation] =
    useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [alertMessage, setAlertMessage] = useState({
    type: null,
    title: null,
    message: null,
    details: null,
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const navigate = useNavigate();
  const { register } = useAuth();

  useEffect(() => {
    if (alertMessage.message) {
      const timer = setTimeout(() => {
        setAlertMessage({
          type: null,
          title: null,
          message: null,
          details: null,
        });
        setFieldErrors({});
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [alertMessage]);

  const handleFieldChange = (field, value) => {
    if (field === "name") setName(value);
    if (field === "email") setEmail(value);
    if (field === "password") setPassword(value);
    if (field === "passwordConfirmation") setPasswordConfirmation(value);
    if (field === "address") setAddress(value); // Toegevoegd
    if (field === "phone") setPhone(value); // Toegevoegd

    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: null }));
    }

    if (alertMessage.message) {
      setAlertMessage({
        type: null,
        title: null,
        message: null,
        details: null,
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setAlertMessage({ type: null, title: null, message: null, details: null });
    setFieldErrors({});

    if (!email || !password || !name) {
      setAlertMessage({
        type: "warning",
        title: "Missing Fields",
        message: "Vul alle verplichte velden in.",
      });
      toast.error("Vul alle verplichte velden in");
      return;
    }

    if (password !== passwordConfirmation) {
      setFieldErrors({ password: "Wachtwoorden komen niet overeen" });
      setAlertMessage({
        type: "destructive",
        title: "Wachtwoord Mismatch",
        message: "De wachtwoorden komen niet overeen.",
      });
      toast.error("Wachtwoorden komen niet overeen");
      return;
    }

    if (password.length < 8) {
      setFieldErrors({
        password: "Wachtwoord moet minimaal 8 karakters zijn",
      });
      setAlertMessage({
        type: "destructive",
        title: "Wachtwoord Te Kort",
        message: "Je wachtwoord moet minimaal 8 karakters zijn.",
      });
      toast.error("Wachtwoord moet minimaal 8 karakters zijn");
      return;
    }

    if (!email.includes("@")) {
      setFieldErrors({ email: "Voer een geldig emailadres in" });
      setAlertMessage({
        type: "destructive",
        title: "Ongeldig Email",
        message: "Voer een geldig emailadres in.",
      });
      toast.error("Ongeldig emailadres");
      return;
    }

    setIsLoading(true);

    try {
      const result = await register({
        name: name,
        email: email,
        password: password,
        password_confirmation: passwordConfirmation,
        address: address, // Toegevoegd
        phone: phone, // Toegevoegd
      });

      if (result.success) {
        setAlertMessage({
          type: "success",
          title: "Registratie Succesvol! 🎉",
          message: "Je account is aangemaakt!",
          details: "Je wordt doorgestuurd naar de inlogpagina...",
        });
        toast.success("Account aangemaakt! Je kunt nu inloggen.");

        setTimeout(() => {
          navigate("/login?registered=true");
        }, 2000);
      } else {
        let errorTitle = "Registratie Mislukt";
        let errorMessage =
          "Er was een probleem bij het aanmaken van je account.";
        let errorDetails = null;
        let fieldErrorMap = {};

        if (result.errors) {
          errorTitle = "Validatiefout";
          errorMessage = "Er zijn problemen met de ingevoerde informatie:";

          const errorKeys = Object.keys(result.errors);
          const errorList = [];

          errorKeys.forEach((key) => {
            const messages = result.errors[key];
            const fieldError = messages[0];
            fieldErrorMap[key] = fieldError;
            errorList.push(`• ${fieldError}`);
            if (!errorDetails) {
              errorDetails = fieldError;
            }
          });

          errorDetails = errorList.join("\n");
          setFieldErrors(fieldErrorMap);
        } else if (result.message) {
          errorMessage = result.message;

          if (
            result.message.toLowerCase().includes("already") ||
            result.message.toLowerCase().includes("taken") ||
            result.message.toLowerCase().includes("bestaat")
          ) {
            errorTitle = "Email Bestaat Al";
            errorMessage =
              "Dit emailadres is al geregistreerd. Log in of gebruik een ander emailadres.";
            setFieldErrors({ email: "Dit emailadres is al geregistreerd" });
          }
        }

        setAlertMessage({
          type: "destructive",
          title: errorTitle,
          message: errorMessage,
          details: errorDetails,
        });

        toast.error(errorMessage);
      }
    } catch (error) {
      console.error("Register error:", error);
      setAlertMessage({
        type: "destructive",
        title: "Netwerkfout",
        message: "Er is een verbindingsprobleem opgetreden.",
        details: "Controleer je internetverbinding en probeer opnieuw.",
      });
      toast.error("Netwerkfout - probeer opnieuw");
    } finally {
      setIsLoading(false);
    }
  };

  const getAlertIcon = (type) => {
    switch (type) {
      case "success":
        return <CheckCircle className="size-4" />;
      case "destructive":
        return <XCircle className="size-4" />;
      case "warning":
        return <AlertCircle className="size-4" />;
      case "info":
        return <Info className="size-4" />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-xl">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-teal-100 p-3 rounded-2xl shadow-lg">
              <img src={logo} alt="Logo" className="size-12 object-contain" />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold text-gray-800">
            Account Aanmaken
          </CardTitle>
          <CardDescription className="text-gray-600">
            Maak een account aan om te beginnen
          </CardDescription>
        </CardHeader>
        <CardContent>
          {alertMessage.type && (
            <div className="mb-4 animate-in fade-in slide-in-from-top-2 duration-300">
              <Alert variant={alertMessage.type}>
                {getAlertIcon(alertMessage.type)}
                <AlertTitle>{alertMessage.title}</AlertTitle>
                <AlertDescription>
                  {alertMessage.message}
                  {alertMessage.details && (
                    <div className="mt-2 text-sm opacity-90 whitespace-pre-line">
                      {alertMessage.details}
                    </div>
                  )}
                </AlertDescription>
              </Alert>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-gray-700 font-medium">
                Volledige Naam <span className="text-red-500">*</span>
              </Label>
              <Input
                id="name"
                type="text"
                placeholder="Jan Jansen"
                value={name}
                onChange={(e) => handleFieldChange("name", e.target.value)}
                className={`focus:ring-2 focus:ring-teal-500 focus:border-teal-500 ${
                  fieldErrors.name ? "border-red-500 focus:ring-red-500" : ""
                }`}
                disabled={isLoading}
              />
              {fieldErrors.name && (
                <p className="text-sm text-red-600 mt-1">{fieldErrors.name}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-gray-700 font-medium">
                Email Adres <span className="text-red-500">*</span>
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="jan@voorbeeld.nl"
                value={email}
                onChange={(e) => handleFieldChange("email", e.target.value)}
                className={`focus:ring-2 focus:ring-teal-500 focus:border-teal-500 ${
                  fieldErrors.email ? "border-red-500 focus:ring-red-500" : ""
                }`}
                disabled={isLoading}
              />
              {fieldErrors.email && (
                <p className="text-sm text-red-600 mt-1">{fieldErrors.email}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone" className="text-gray-700 font-medium">
                Telefoonnummer
              </Label>
              <Input
                id="phone"
                type="tel"
                placeholder="06 12345678"
                value={phone}
                onChange={(e) => handleFieldChange("phone", e.target.value)}
                className="focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                disabled={isLoading}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="address" className="text-gray-700 font-medium">
                Adres
              </Label>
              <Input
                id="address"
                type="text"
                placeholder="Straatnaam 123, 1234 AB Stad"
                value={address}
                onChange={(e) => handleFieldChange("address", e.target.value)}
                className="focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                disabled={isLoading}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-gray-700 font-medium">
                Wachtwoord <span className="text-red-500">*</span>
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Minimaal 8 karakters"
                  value={password}
                  onChange={(e) =>
                    handleFieldChange("password", e.target.value)
                  }
                  className={`focus:ring-2 focus:ring-teal-500 focus:border-teal-500 pr-10 ${
                    fieldErrors.password
                      ? "border-red-500 focus:ring-red-500"
                      : ""
                  }`}
                  disabled={isLoading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="size-4" />
                  ) : (
                    <Eye className="size-4" />
                  )}
                </button>
              </div>
              {fieldErrors.password && (
                <p className="text-sm text-red-600 mt-1">
                  {fieldErrors.password}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="password_confirmation"
                className="text-gray-700 font-medium"
              >
                Bevestig Wachtwoord <span className="text-red-500">*</span>
              </Label>
              <div className="relative">
                <Input
                  id="password_confirmation"
                  type={showPasswordConfirmation ? "text" : "password"}
                  placeholder="Bevestig je wachtwoord"
                  value={passwordConfirmation}
                  onChange={(e) =>
                    handleFieldChange("passwordConfirmation", e.target.value)
                  }
                  className="focus:ring-2 focus:ring-teal-500 focus:border-teal-500 pr-10"
                  disabled={isLoading}
                />
                <button
                  type="button"
                  onClick={() =>
                    setShowPasswordConfirmation(!showPasswordConfirmation)
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
                >
                  {showPasswordConfirmation ? (
                    <EyeOff className="size-4" />
                  ) : (
                    <Eye className="size-4" />
                  )}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full bg-primary  transition-all duration-200 shadow-md hover:shadow-lg"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="size-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Bezig met registreren...
                </div>
              ) : (
                "Registreren"
              )}
            </Button>
          </form>

          <div className="mt-6 text-center text-sm">
            <span className="text-gray-600">Heb je al een account? </span>
            <Button
              variant="link"
              onClick={() => navigate("/login")}
              className="text-teal-600 font-medium p-0 h-auto"
              disabled={isLoading}
            >
              Inloggen
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Register;
