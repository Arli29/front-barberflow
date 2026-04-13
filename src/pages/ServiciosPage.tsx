import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, Pencil, Trash2, Clock, DollarSign } from "lucide-react";
import { toast } from "sonner";

interface Servicio {
  id: number;
  nombre: string;
  duracion: string;
  precio: string;
  activo: boolean;
}

const initialServicios: Servicio[] = [
  { id: 1, nombre: "Corte clásico", duracion: "30 minutos", precio: "$18", activo: true },
  { id: 2, nombre: "Corte fade", duracion: "30 minutos", precio: "$20", activo: true },
  { id: 3, nombre: "Corte + Barba", duracion: "45 minutos", precio: "$25", activo: true },
  { id: 4, nombre: "Afeitado", duracion: "20 minutos", precio: "$15", activo: true },
  { id: 5, nombre: "Arreglo de barba", duracion: "15 minutos", precio: "$10", activo: true },
  { id: 6, nombre: "Corte infantil", duracion: "20 minutos", precio: "$12", activo: true },
  { id: 7, nombre: "Tinte de cabello", duracion: "60 minutos", precio: "$35", activo: false },
];

const ServiciosPage = () => {
  const [servicios, setServicios] = useState(initialServicios);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Servicio | null>(null);
  const [form, setForm] = useState({ nombre: "", duracion: "", precio: "" });

  const handleSave = () => {
    if (!form.nombre) { toast.error("El nombre es requerido"); return; }
    if (editing) {
      setServicios(servicios.map((s) => s.id === editing.id ? { ...s, ...form } : s));
      toast.success("Servicio actualizado");
    } else {
      setServicios([...servicios, { id: Date.now(), ...form, activo: true }]);
      toast.success("Servicio creado");
    }
    setDialogOpen(false);
    setEditing(null);
    setForm({ nombre: "", duracion: "", precio: "" });
  };

  const handleEdit = (s: Servicio) => {
    setEditing(s);
    setForm({ nombre: s.nombre, duracion: s.duracion, precio: s.precio });
    setDialogOpen(true);
  };

  const handleDelete = (id: number) => {
    setServicios(servicios.filter((s) => s.id !== id));
    toast.success("Servicio eliminado");
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Servicios</h1>
          <p className="text-muted-foreground">Gestiona los servicios de la barbería</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={(open) => { setDialogOpen(open); if (!open) { setEditing(null); setForm({ nombre: "", duracion: "", precio: "" }); } }}>
          <DialogTrigger asChild>
            <Button><Plus className="w-4 h-4 mr-2" /> Nuevo servicio</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>{editing ? "Editar servicio" : "Nuevo servicio"}</DialogTitle></DialogHeader>
            <div className="space-y-4">
              <div><Label>Nombre</Label><Input value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} /></div>
              <div><Label>Duración</Label><Input value={form.duracion} onChange={(e) => setForm({ ...form, duracion: e.target.value })} placeholder="30 minutos" /></div>
              <div><Label>Precio</Label><Input value={form.precio} onChange={(e) => setForm({ ...form, precio: e.target.value })} placeholder="$20" /></div>
            </div>
            <Button onClick={handleSave} className="w-full mt-4">{editing ? "Guardar cambios" : "Crear servicio"}</Button>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {servicios.map((s) => (
          <Card key={s.id}>
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-foreground">{s.nombre}</h3>
                <Badge variant="outline" className={s.activo ? "bg-success/10 text-success border-success/20" : "bg-muted text-muted-foreground"}>
                  {s.activo ? "Activo" : "Inactivo"}
                </Badge>
              </div>
              <div className="space-y-2 text-sm text-muted-foreground mb-4">
                <p className="flex items-center gap-2"><Clock className="w-4 h-4" /> {s.duracion}</p>
                <p className="flex items-center gap-2"><DollarSign className="w-4 h-4" /> {s.precio}</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" className="flex-1" onClick={() => handleEdit(s)}>
                  <Pencil className="w-4 h-4 mr-1" /> Editar
                </Button>
                <Button variant="outline" size="icon" onClick={() => handleDelete(s.id)} className="text-destructive hover:bg-destructive/10">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default ServiciosPage;
