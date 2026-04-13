import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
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
import { Plus, Pencil, Trash2, Calendar } from "lucide-react";
import { toast } from "sonner";

interface Cita {
  id: number; hora: string; cliente: string; telefono: string; barbero: string;
  servicio: string; duracion: string; precio: string; estado: string;
}

const clientesRegistrados = [
  { nombre: "Carlos Méndez", telefono: "555-0101" },
  { nombre: "María González", telefono: "555-0102" },
  { nombre: "Roberto Silva", telefono: "555-0103" },
  { nombre: "Ana Martínez", telefono: "555-0104" },
  { nombre: "Diego Ramírez", telefono: "555-0105" },
  { nombre: "Laura Sánchez", telefono: "555-0106" },
];
const barberosRegistrados = [{ nombre: "Juan Pérez" }, { nombre: "Pedro López" }, { nombre: "Luis Torres" }];
const serviciosRegistrados = [
  { nombre: "Corte clásico", duracion: "30 min", precio: "$18" },
  { nombre: "Corte fade", duracion: "30 min", precio: "$20" },
  { nombre: "Corte + Barba", duracion: "45 min", precio: "$25" },
  { nombre: "Afeitado", duracion: "20 min", precio: "$15" },
  { nombre: "Arreglo de barba", duracion: "15 min", precio: "$10" },
  { nombre: "Corte infantil", duracion: "20 min", precio: "$12" },
];
const horasDisponibles = [
  "08:00","08:30","09:00","09:30","10:00","10:30","11:00","11:30","12:00","12:30",
  "13:00","13:30","14:00","14:30","15:00","15:30","16:00","16:30","17:00","17:30",
  "18:00","18:30","19:00","19:30","20:00",
];

const initialCitas: Cita[] = [
  { id: 1, hora: "09:00", cliente: "Carlos Méndez", telefono: "555-0101", barbero: "Juan Pérez", servicio: "Corte + Barba", duracion: "45 min", precio: "$25", estado: "Confirmada" },
  { id: 2, hora: "10:00", cliente: "María González", telefono: "555-0102", barbero: "Pedro López", servicio: "Corte fade", duracion: "30 min", precio: "$20", estado: "Confirmada" },
  { id: 3, hora: "11:00", cliente: "Roberto Silva", telefono: "555-0103", barbero: "Juan Pérez", servicio: "Afeitado", duracion: "20 min", precio: "$15", estado: "Completada" },
  { id: 4, hora: "12:00", cliente: "Ana Martínez", telefono: "555-0104", barbero: "Luis Torres", servicio: "Corte clásico", duracion: "30 min", precio: "$18", estado: "Confirmada" },
  { id: 5, hora: "13:00", cliente: "Diego Ramírez", telefono: "555-0105", barbero: "Pedro López", servicio: "Corte + Barba", duracion: "45 min", precio: "$25", estado: "Cancelada" },
  { id: 6, hora: "14:00", cliente: "Laura Sánchez", telefono: "555-0106", barbero: "Juan Pérez", servicio: "Corte fade", duracion: "30 min", precio: "$20", estado: "Confirmada" },
];

const statusColor: Record<string, string> = {
  Confirmada: "bg-info/10 text-info border-info/20",
  Completada: "bg-success/10 text-success border-success/20",
  Cancelada: "bg-destructive/10 text-destructive border-destructive/20",
  Pendiente: "bg-warning/10 text-warning border-warning/20",
};

const CitasPage = () => {
  const [citas, setCitas] = useState(initialCitas);
  const [fecha, setFecha] = useState("2026-04-03");
  const [filtroBarber, setFiltroBarber] = useState("todos");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingCita, setEditingCita] = useState<Cita | null>(null);
  const [form, setForm] = useState({ hora: "", cliente: "", barbero: "", servicio: "" });
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const filteredCitas = filtroBarber === "todos" ? citas : citas.filter((c) => c.barbero === filtroBarber);
  const selectedCliente = clientesRegistrados.find(c => c.nombre === form.cliente);
  const selectedServicio = serviciosRegistrados.find(s => s.nombre === form.servicio);
  const citaToDelete = citas.find(c => c.id === deleteId);

  const handleSave = () => {
    if (!form.cliente || !form.hora || !form.barbero || !form.servicio) { toast.error("Completa todos los campos"); return; }
    const telefono = selectedCliente?.telefono || "";
    const duracion = selectedServicio?.duracion || "";
    const precio = selectedServicio?.precio || "";
    if (editingCita) {
      setCitas(citas.map((c) => c.id === editingCita.id ? { ...c, ...form, telefono, duracion, precio } : c));
      toast.success("Cita actualizada");
    } else {
      setCitas([...citas, { id: Date.now(), ...form, telefono, duracion, precio, estado: "Pendiente" }]);
      toast.success("Cita creada");
    }
    setDialogOpen(false); setEditingCita(null); setForm({ hora: "", cliente: "", barbero: "", servicio: "" });
  };

  const handleEdit = (cita: Cita) => {
    setEditingCita(cita);
    setForm({ hora: cita.hora, cliente: cita.cliente, barbero: cita.barbero, servicio: cita.servicio });
    setDialogOpen(true);
  };

  const confirmDelete = () => {
    if (deleteId === null) return;
    setCitas(citas.filter((c) => c.id !== deleteId));
    toast.success("Cita eliminada");
    setDeleteId(null);
  };

  const resetForm = () => { setEditingCita(null); setForm({ hora: "", cliente: "", barbero: "", servicio: "" }); };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Citas</h1>
          <p className="text-muted-foreground">Gestiona la agenda de citas</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={(open) => { setDialogOpen(open); if (!open) resetForm(); }}>
          <DialogTrigger asChild>
            <Button className="w-full sm:w-auto"><Plus className="w-4 h-4 mr-2" /> Nueva cita</Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader><DialogTitle>{editingCita ? "Editar cita" : "Nueva cita"}</DialogTitle></DialogHeader>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Label>Hora</Label>
                <Select value={form.hora} onValueChange={(v) => setForm({ ...form, hora: v })}>
                  <SelectTrigger><SelectValue placeholder="Seleccionar hora" /></SelectTrigger>
                  <SelectContent>{horasDisponibles.map((h) => <SelectItem key={h} value={h}>{h}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div>
                <Label>Cliente</Label>
                <Select value={form.cliente} onValueChange={(v) => setForm({ ...form, cliente: v })}>
                  <SelectTrigger><SelectValue placeholder="Seleccionar cliente" /></SelectTrigger>
                  <SelectContent>{clientesRegistrados.map((c) => <SelectItem key={c.nombre} value={c.nombre}>{c.nombre}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div>
                <Label>Barbero</Label>
                <Select value={form.barbero} onValueChange={(v) => setForm({ ...form, barbero: v })}>
                  <SelectTrigger><SelectValue placeholder="Seleccionar barbero" /></SelectTrigger>
                  <SelectContent>{barberosRegistrados.map((b) => <SelectItem key={b.nombre} value={b.nombre}>{b.nombre}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div>
                <Label>Servicio</Label>
                <Select value={form.servicio} onValueChange={(v) => setForm({ ...form, servicio: v })}>
                  <SelectTrigger><SelectValue placeholder="Seleccionar servicio" /></SelectTrigger>
                  <SelectContent>{serviciosRegistrados.map((s) => <SelectItem key={s.nombre} value={s.nombre}>{s.nombre} — {s.duracion} — {s.precio}</SelectItem>)}</SelectContent>
                </Select>
              </div>
            </div>
            {selectedServicio && (
              <div className="mt-3 p-3 rounded-lg bg-secondary/50 text-sm flex flex-col sm:flex-row sm:justify-between gap-1">
                <span className="text-muted-foreground">Duración: <span className="text-foreground font-medium">{selectedServicio.duracion}</span></span>
                <span className="text-muted-foreground">Precio: <span className="text-foreground font-medium">{selectedServicio.precio}</span></span>
              </div>
            )}
            {selectedCliente && (
              <div className="p-3 rounded-lg bg-secondary/50 text-sm">
                <span className="text-muted-foreground">Teléfono: <span className="text-foreground font-medium">{selectedCliente.telefono}</span></span>
              </div>
            )}
            <Button onClick={handleSave} className="w-full mt-4">{editingCita ? "Guardar cambios" : "Crear cita"}</Button>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="mb-6">
        <CardContent className="p-4 flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <Label className="text-sm font-semibold">Fecha</Label>
            <Input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} />
          </div>
          <div className="flex-1">
            <Label className="text-sm font-semibold">Barbero</Label>
            <Select value={filtroBarber} onValueChange={setFiltroBarber}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todos</SelectItem>
                {barberosRegistrados.map((b) => <SelectItem key={b.nombre} value={b.nombre}>{b.nombre}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Empty state */}
      {filteredCitas.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <Calendar className="w-12 h-12 text-muted-foreground/30 mb-4" />
            <p className="text-base font-medium text-foreground">Sin citas para este día</p>
            <p className="text-sm text-muted-foreground mt-1 mb-4">No hay citas agendadas con los filtros seleccionados</p>
            <Button variant="outline" onClick={() => setDialogOpen(true)}>
              <Plus className="w-4 h-4 mr-2" /> Crear primera cita
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Mobile: cards */}
      {filteredCitas.length > 0 && (
        <div className="block md:hidden space-y-3">
          {filteredCitas.map((c) => (
            <Card key={c.id}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-foreground">{c.hora}</span>
                  <Badge variant="outline" className={statusColor[c.estado] || ""}>{c.estado}</Badge>
                </div>
                <p className="text-sm font-medium">{c.cliente}</p>
                <p className="text-xs text-muted-foreground">{c.telefono}</p>
                <p className="text-sm mt-1">{c.servicio} • {c.barbero}</p>
                <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
                  <span>{c.duracion} • {c.precio}</span>
                  <div className="flex gap-1">
                    <button onClick={() => handleEdit(c)} className="p-1.5 hover:bg-accent rounded-md"><Pencil className="w-4 h-4 text-muted-foreground" /></button>
                    <button onClick={() => setDeleteId(c.id)} className="p-1.5 hover:bg-destructive/10 rounded-md"><Trash2 className="w-4 h-4 text-destructive" /></button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Desktop: table */}
      {filteredCitas.length > 0 && (
        <Card className="hidden md:block">
          <CardContent className="p-0 overflow-x-auto">
            <table className="w-full min-w-[700px]">
              <thead>
                <tr className="border-b border-border">
                  {["Hora","Cliente","Teléfono","Barbero","Servicio","Duración","Precio","Estado","Acciones"].map((h) => (
                    <th key={h} className="text-left p-4 text-sm font-semibold text-foreground">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredCitas.map((c) => (
                  <tr key={c.id} className="border-b border-border last:border-0 hover:bg-accent/50 transition-colors">
                    <td className="p-4 text-sm font-medium">{c.hora}</td>
                    <td className="p-4 text-sm">{c.cliente}</td>
                    <td className="p-4 text-sm text-muted-foreground">{c.telefono}</td>
                    <td className="p-4 text-sm">{c.barbero}</td>
                    <td className="p-4 text-sm">{c.servicio}</td>
                    <td className="p-4 text-sm text-muted-foreground">{c.duracion}</td>
                    <td className="p-4 text-sm font-medium">{c.precio}</td>
                    <td className="p-4"><Badge variant="outline" className={statusColor[c.estado] || ""}>{c.estado}</Badge></td>
                    <td className="p-4 flex gap-2">
                      <button onClick={() => handleEdit(c)} className="p-1.5 hover:bg-accent rounded-md transition-colors"><Pencil className="w-4 h-4 text-muted-foreground" /></button>
                      <button onClick={() => setDeleteId(c.id)} className="p-1.5 hover:bg-destructive/10 rounded-md transition-colors"><Trash2 className="w-4 h-4 text-destructive" /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      )}

      {/* AlertDialog de confirmación de borrado */}
      <AlertDialog open={deleteId !== null} onOpenChange={(open) => { if (!open) setDeleteId(null); }}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Eliminar esta cita?</AlertDialogTitle>
            <AlertDialogDescription>
              {citaToDelete && (
                <>
                  Vas a eliminar la cita de <strong>{citaToDelete.cliente}</strong> a las <strong>{citaToDelete.hora}</strong> ({citaToDelete.servicio}).
                  Esta acción no se puede deshacer.
                </>
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Eliminar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default CitasPage;
