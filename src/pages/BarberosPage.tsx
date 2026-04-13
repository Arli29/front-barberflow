import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Scissors, Calendar, DollarSign, Plus, UserX } from "lucide-react";
import { toast } from "sonner";

interface Barbero {
  id: number;
  nombre: string;
  telefono: string;
  email: string;
  activo: boolean;
  servicios: string[];
  citas: number;
  ingresos: string;
  comisionPendiente: string;
}

const initialBarberos: Barbero[] = [
  { id: 1, nombre: "Juan Pérez", telefono: "555-1001", email: "juan@barberflow.com", activo: true, servicios: ["Corte clásico", "Corte fade", "Corte + Barba"], citas: 45, ingresos: "$1125", comisionPendiente: "$450" },
  { id: 2, nombre: "Pedro López", telefono: "555-1002", email: "pedro@barberflow.com", activo: true, servicios: ["Corte fade", "Afeitado", "Corte + Barba"], citas: 38, ingresos: "$950", comisionPendiente: "$380" },
  { id: 3, nombre: "Luis Torres", telefono: "555-1003", email: "luis@barberflow.com", activo: true, servicios: ["Corte clásico", "Afeitado"], citas: 32, ingresos: "$720", comisionPendiente: "$288" },
];

const BarberosPage = () => {
  const [barberos, setBarberos] = useState(initialBarberos);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [form, setForm] = useState({ nombre: "", telefono: "", email: "", servicios: "" });
  const [deactivateId, setDeactivateId] = useState<number | null>(null);

  const barberoToDeactivate = barberos.find(b => b.id === deactivateId);

  const handleSave = () => {
    if (!form.nombre) { toast.error("El nombre es requerido"); return; }
    setBarberos([...barberos, {
      id: Date.now(), nombre: form.nombre, telefono: form.telefono, email: form.email,
      activo: true, servicios: form.servicios.split(",").map((s) => s.trim()).filter(Boolean),
      citas: 0, ingresos: "$0", comisionPendiente: "$0",
    }]);
    toast.success("Barbero agregado");
    setDialogOpen(false);
    setForm({ nombre: "", telefono: "", email: "", servicios: "" });
  };

  const confirmDeactivate = () => {
    if (deactivateId === null) return;
    setBarberos(barberos.map(b =>
      b.id === deactivateId ? { ...b, activo: !b.activo } : b
    ));
    const b = barberos.find(b => b.id === deactivateId);
    toast.success(b?.activo ? "Barbero desactivado" : "Barbero activado");
    setDeactivateId(null);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Barberos</h1>
          <p className="text-muted-foreground">Gestiona el equipo de barberos</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button><Plus className="w-4 h-4 mr-2" /> Nuevo barbero</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Nuevo barbero</DialogTitle></DialogHeader>
            <div className="space-y-4">
              <div><Label>Nombre</Label><Input value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} /></div>
              <div><Label>Teléfono</Label><Input value={form.telefono} onChange={(e) => setForm({ ...form, telefono: e.target.value })} /></div>
              <div><Label>Email</Label><Input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
              <div>
                <Label>Servicios (separados por coma)</Label>
                <Input value={form.servicios} onChange={(e) => setForm({ ...form, servicios: e.target.value })} placeholder="Corte clásico, Corte fade" />
              </div>
            </div>
            <Button onClick={handleSave} className="w-full mt-4">Agregar barbero</Button>
          </DialogContent>
        </Dialog>
      </div>

      {barberos.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <Scissors className="w-12 h-12 text-muted-foreground/30 mb-4" />
            <p className="text-base font-medium text-foreground">Sin barberos registrados</p>
            <p className="text-sm text-muted-foreground mt-1 mb-4">Agrega tu primer barbero para comenzar</p>
            <Button onClick={() => setDialogOpen(true)}>
              <Plus className="w-4 h-4 mr-2" /> Agregar barbero
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {barberos.map((b) => (
            <Card key={b.id}>
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center">
                    <span className="text-sm font-semibold text-foreground">
                      {b.nombre.split(" ").map(n => n[0]).join("").slice(0, 2)}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{b.nombre}</h3>
                    <Badge
                      className={b.activo ? "bg-success/10 text-success border-success/20" : "bg-muted text-muted-foreground"}
                      variant="outline"
                    >
                      {b.activo ? "Activo" : "Inactivo"}
                    </Badge>
                  </div>
                </div>
                <div className="text-sm space-y-1 mb-4 text-muted-foreground">
                  <p>Teléfono: {b.telefono}</p>
                  <p>Email: {b.email}</p>
                </div>
                <div className="mb-4">
                  <p className="text-sm text-muted-foreground mb-2">Servicios</p>
                  <div className="flex flex-wrap gap-1">
                    {b.servicios.map((s) => (
                      <Badge key={s} variant="outline" className="text-xs">{s}</Badge>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="bg-secondary/50 p-3 rounded-lg">
                    <div className="flex items-center gap-1 text-xs text-muted-foreground mb-1"><Calendar className="w-3 h-3" /> Citas</div>
                    <p className="text-xl font-bold text-foreground">{b.citas}</p>
                  </div>
                  <div className="bg-success/5 p-3 rounded-lg">
                    <div className="flex items-center gap-1 text-xs text-success mb-1"><DollarSign className="w-3 h-3" /> Ingresos</div>
                    <p className="text-xl font-bold text-foreground">{b.ingresos}</p>
                  </div>
                </div>
                <div className="flex justify-between items-center text-sm mb-4">
                  <span className="text-warning">Comisión pendiente</span>
                  <span className="font-semibold text-foreground">{b.comisionPendiente}</span>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1">Ver desempeño</Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className={b.activo ? "text-destructive hover:bg-destructive/10 border-destructive/30" : "text-success hover:bg-success/10 border-success/30"}
                    onClick={() => setDeactivateId(b.id)}
                  >
                    <UserX className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <AlertDialog open={deactivateId !== null} onOpenChange={(open) => { if (!open) setDeactivateId(null); }}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {barberoToDeactivate?.activo ? "¿Desactivar barbero?" : "¿Activar barbero?"}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {barberoToDeactivate?.activo
                ? `${barberoToDeactivate?.nombre} no podrá recibir nuevas citas mientras esté inactivo.`
                : `${barberoToDeactivate?.nombre} volverá a aparecer disponible para nuevas citas.`
              }
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDeactivate}>
              {barberoToDeactivate?.activo ? "Desactivar" : "Activar"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default BarberosPage;
