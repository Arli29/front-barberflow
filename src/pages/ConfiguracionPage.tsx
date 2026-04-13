import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Building2, Clock, Mail, Plus, Trash2, UserPlus } from "lucide-react";
import { toast } from "sonner";

interface Horario { dia: string; apertura: string; cierre: string; cerrado: boolean; }
interface Miembro { id: number; email: string; rol: string; estado: string; }

const horas = Array.from({ length: 25 }, (_, i) => `${String(i).padStart(2, "0")}:00`);

const ConfiguracionPage = () => {
  const [negocio, setNegocio] = useState({
    nombre: "BarberFlow Premium", telefono: "555-1234",
    direccion: "Av. Principal 123, Col. Centro", email: "contacto@barberflow.com",
  });
  const [horarios, setHorarios] = useState<Horario[]>([
    { dia: "Lunes", apertura: "09:00", cierre: "20:00", cerrado: false },
    { dia: "Martes", apertura: "09:00", cierre: "20:00", cerrado: false },
    { dia: "Miércoles", apertura: "09:00", cierre: "20:00", cerrado: false },
    { dia: "Jueves", apertura: "09:00", cierre: "20:00", cerrado: false },
    { dia: "Viernes", apertura: "09:00", cierre: "20:00", cerrado: false },
    { dia: "Sábado", apertura: "09:00", cierre: "18:00", cerrado: false },
    { dia: "Domingo", apertura: "00:00", cierre: "00:00", cerrado: true },
  ]);
  const [miembros, setMiembros] = useState<Miembro[]>([
    { id: 1, email: "admin@barberflow.com", rol: "Admin", estado: "Activo" },
    { id: 2, email: "juan@barberflow.com", rol: "Barbero", estado: "Activo" },
    { id: 3, email: "pedro@barberflow.com", rol: "Barbero", estado: "Activo" },
  ]);
  const [nuevoEmail, setNuevoEmail] = useState("");
  const [nuevoRol, setNuevoRol] = useState("Barbero");
  const [emailDialogOpen, setEmailDialogOpen] = useState(false);

  const handleSave = () => toast.success("Configuración guardada");
  const handleHorarioChange = (index: number, field: "apertura" | "cierre", value: string) => {
    setHorarios(horarios.map((h, i) => i === index ? { ...h, [field]: value } : h));
  };
  const toggleCerrado = (index: number) => {
    setHorarios(horarios.map((h, i) => i === index ? { ...h, cerrado: !h.cerrado } : h));
  };
  const handleAddMiembro = () => {
    if (!nuevoEmail) { toast.error("El email es requerido"); return; }
    if (miembros.find(m => m.email === nuevoEmail)) { toast.error("Este email ya está registrado"); return; }
    setMiembros([...miembros, { id: Date.now(), email: nuevoEmail, rol: nuevoRol, estado: "Pendiente" }]);
    toast.success("Invitación enviada"); setNuevoEmail(""); setNuevoRol("Barbero"); setEmailDialogOpen(false);
  };
  const handleRemoveMiembro = (id: number) => { setMiembros(miembros.filter(m => m.id !== id)); toast.success("Miembro eliminado"); };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">Configuración</h1>
        <p className="text-muted-foreground">Gestiona la configuración de tu barbería</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Building2 className="w-5 h-5" /> Información del negocio</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div><Label>Nombre de la barbería</Label><Input value={negocio.nombre} onChange={(e) => setNegocio({ ...negocio, nombre: e.target.value })} /></div>
                <div><Label>Teléfono</Label><Input value={negocio.telefono} onChange={(e) => setNegocio({ ...negocio, telefono: e.target.value })} /></div>
              </div>
              <div><Label>Dirección</Label><Input value={negocio.direccion} onChange={(e) => setNegocio({ ...negocio, direccion: e.target.value })} /></div>
              <div><Label>Email</Label><Input value={negocio.email} onChange={(e) => setNegocio({ ...negocio, email: e.target.value })} /></div>
              <Button onClick={handleSave}>Guardar cambios</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Clock className="w-5 h-5" /> Horarios de atención</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {horarios.map((h, i) => (
                  <div key={h.dia} className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 py-3 border-b border-border last:border-0">
                    <div className="flex items-center justify-between sm:justify-start gap-2">
                      <span className="text-sm font-medium text-foreground w-24">{h.dia}</span>
                      <Button variant={h.cerrado ? "destructive" : "outline"} size="sm" className="text-xs w-20" onClick={() => toggleCerrado(i)}>
                        {h.cerrado ? "Cerrado" : "Abierto"}
                      </Button>
                    </div>
                    {!h.cerrado && (
                      <div className="flex items-center gap-2 pl-0 sm:pl-0">
                        <Select value={h.apertura} onValueChange={(v) => handleHorarioChange(i, "apertura", v)}>
                          <SelectTrigger className="w-24 sm:w-28"><SelectValue /></SelectTrigger>
                          <SelectContent>{horas.map((hora) => <SelectItem key={hora} value={hora}>{hora}</SelectItem>)}</SelectContent>
                        </Select>
                        <span className="text-muted-foreground text-sm">a</span>
                        <Select value={h.cierre} onValueChange={(v) => handleHorarioChange(i, "cierre", v)}>
                          <SelectTrigger className="w-24 sm:w-28"><SelectValue /></SelectTrigger>
                          <SelectContent>{horas.map((hora) => <SelectItem key={hora} value={hora}>{hora}</SelectItem>)}</SelectContent>
                        </Select>
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <Button onClick={handleSave} className="mt-4">Guardar horarios</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <CardTitle className="flex items-center gap-2"><Mail className="w-5 h-5" /> Equipo de la barbería</CardTitle>
                <Dialog open={emailDialogOpen} onOpenChange={setEmailDialogOpen}>
                  <DialogTrigger asChild>
                    <Button size="sm" className="w-full sm:w-auto"><UserPlus className="w-4 h-4 mr-2" /> Agregar miembro</Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader><DialogTitle>Agregar miembro al equipo</DialogTitle></DialogHeader>
                    <div className="space-y-4">
                      <div><Label>Email</Label><Input value={nuevoEmail} onChange={(e) => setNuevoEmail(e.target.value)} placeholder="correo@ejemplo.com" /></div>
                      <div>
                        <Label>Rol</Label>
                        <Select value={nuevoRol} onValueChange={setNuevoRol}>
                          <SelectTrigger><SelectValue /></SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Admin">Admin</SelectItem>
                            <SelectItem value="Barbero">Barbero</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <p className="text-xs text-muted-foreground">Al agregar un miembro, podrá iniciar sesión con sus credenciales y verá esta barbería en su cuenta.</p>
                    </div>
                    <Button onClick={handleAddMiembro} className="w-full mt-4">Enviar invitación</Button>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {miembros.map((m) => (
                  <div key={m.id} className="flex items-center justify-between py-3 px-3 sm:px-4 rounded-lg bg-secondary/50 gap-2">
                    <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <Mail className="w-4 h-4 text-primary" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium truncate">{m.email}</p>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-xs">{m.rol}</Badge>
                          <Badge variant="outline" className={`text-xs ${m.estado === "Activo" ? "bg-success/10 text-success border-success/20" : "bg-warning/10 text-warning border-warning/20"}`}>{m.estado}</Badge>
                        </div>
                      </div>
                    </div>
                    <Button variant="ghost" size="icon" onClick={() => handleRemoveMiembro(m.id)} className="text-destructive hover:bg-destructive/10 shrink-0">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader><CardTitle>Plan actual</CardTitle></CardHeader>
            <CardContent>
              <div className="bg-info/5 border border-info/20 rounded-lg p-4 mb-4">
                <p className="text-info font-semibold">Plan Básico</p>
                <p className="text-2xl font-bold text-foreground">$29/mes</p>
              </div>
              <ul className="space-y-2 text-sm mb-4">
                <li className="flex items-center gap-2"><span className="w-2 h-2 bg-success rounded-full" /> Hasta 3 barberos</li>
                <li className="flex items-center gap-2"><span className="w-2 h-2 bg-success rounded-full" /> Gestión de citas ilimitadas</li>
                <li className="flex items-center gap-2"><span className="w-2 h-2 bg-success rounded-full" /> Reportes básicos</li>
                <li className="flex items-center gap-2"><span className="w-2 h-2 bg-muted-foreground/30 rounded-full" /> Campañas de marketing</li>
                <li className="flex items-center gap-2"><span className="w-2 h-2 bg-muted-foreground/30 rounded-full" /> Recordatorios automáticos</li>
              </ul>
              <Button className="w-full">Actualizar plan</Button>
            </CardContent>
          </Card>
          <Card className="border-info/30">
            <CardContent className="p-5">
              <p className="font-semibold text-info">Plan Pro</p>
              <p className="text-sm text-muted-foreground mt-1">Desbloquea funciones avanzadas como campañas de marketing, recordatorios automáticos y más.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ConfiguracionPage;
