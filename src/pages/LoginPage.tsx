import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Scissors } from "lucide-react";
import { toast } from "sonner";

const LoginPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      navigate("/dashboard");
      toast.success("Sesión iniciada");
    } else {
      toast.error("Ingresa tus credenciales");
    }
  };

  const handleDemo = () => {
    setEmail("demo@barberflow.com");
    setPassword("demo123");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mb-4">
            <Scissors className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">BarberFlow</h1>
          <p className="text-muted-foreground">Inicia sesión en tu cuenta</p>
        </div>

        <Card>
          <CardContent className="p-6">
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <Label className="font-semibold">Email</Label>
                <Input type="email" placeholder="tu@email.com" value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
              <div>
                <Label className="font-semibold">Contraseña</Label>
                <Input type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} />
              </div>
              <div className="text-right">
                <button type="button" className="text-sm text-info hover:underline">¿Olvidaste tu contraseña?</button>
              </div>
              <Button type="submit" className="w-full">Iniciar sesión</Button>
            </form>
          </CardContent>
        </Card>

        <p className="text-center text-sm text-muted-foreground mt-4">
          ¿No tienes cuenta? <button onClick={() => navigate("/registro")} className="font-semibold text-foreground hover:underline">Crear cuenta</button>
        </p>

        <Card className="mt-4 bg-secondary/50">
          <CardContent className="p-4 text-center">
            <p className="text-xs text-muted-foreground mb-1">Credenciales de demostración:</p>
            <button onClick={handleDemo} className="text-sm text-foreground font-medium hover:underline">
              demo@barberflow.com / demo123
            </button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default LoginPage;
