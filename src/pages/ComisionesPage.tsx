import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { DollarSign, Clock, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

interface Comision {
  id: number; fecha: string; barbero: string; servicio: string; montoBase: string;
  tipo: string; tasa: string; comision: string; estado: string;
}

const initialComisiones: Comision[] = [
  { id: 1, fecha: "2026-04-01", barbero: "Juan Pérez", servicio: "Corte + Barba", montoBase: "$25", tipo: "Porcentaje", tasa: "40%", comision: "$10.00", estado: "Pagada" },
  { id: 2, fecha: "2026-04-01", barbero: "Pedro López", servicio: "Corte fade", montoBase: "$20", tipo: "Porcentaje", tasa: "40%", comision: "$8.00", estado: "Pagada" },
  { id: 3, fecha: "2026-04-02", barbero: "Juan Pérez", servicio: "Afeitado", montoBase: "$15", tipo: "Porcentaje", tasa: "40%", comision: "$6.00", estado: "Pendiente" },
  { id: 4, fecha: "2026-04-02", barbero: "Luis Torres", servicio: "Corte clásico", montoBase: "$18", tipo: "Porcentaje", tasa: "40%", comision: "$7.20", estado: "Pendiente" },
  { id: 5, fecha: "2026-04-03", barbero: "Pedro López", servicio: "Corte + Barba", montoBase: "$25", tipo: "Porcentaje", tasa: "40%", comision: "$10.00", estado: "Pendiente" },
  { id: 6, fecha: "2026-04-03", barbero: "Juan Pérez", servicio: "Corte fade", montoBase: "$20", tipo: "Porcentaje", tasa: "40%", comision: "$8.00", estado: "Pendiente" },
];

const ComisionesPage = () => {
  const [comisiones, setComisiones] = useState(initialComisiones);
  const [filtroBarbero, setFiltroBarbero] = useState("todos");
  const [filtroEstado, setFiltroEstado] = useState("todos");

  const filtered = comisiones.filter((c) =>
    (filtroBarbero === "todos" || c.barbero === filtroBarbero) &&
    (filtroEstado === "todos" || c.estado === filtroEstado)
  );

  const total = filtered.reduce((sum, c) => sum + parseFloat(c.comision.replace("$", "")), 0);
  const pendientes = filtered.filter((c) => c.estado === "Pendiente").reduce((sum, c) => sum + parseFloat(c.comision.replace("$", "")), 0);
  const pagadas = filtered.filter((c) => c.estado === "Pagada").reduce((sum, c) => sum + parseFloat(c.comision.replace("$", "")), 0);

  const marcarPagadas = () => {
    setComisiones(comisiones.map((c) => c.estado === "Pendiente" ? { ...c, estado: "Pagada" } : c));
    toast.success("Comisiones marcadas como pagadas");
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Comisiones</h1>
          <p className="text-muted-foreground">Gestiona las comisiones de los barberos</p>
        </div>
        <Button onClick={marcarPagadas} className="w-full sm:w-auto"><CheckCircle2 className="w-4 h-4 mr-2" /> Marcar como pagadas</Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <Card><CardContent className="p-5">
          <div className="flex items-center justify-between mb-2"><span className="text-sm text-muted-foreground">Total</span><DollarSign className="w-5 h-5 text-muted-foreground" /></div>
          <p className="text-2xl sm:text-3xl font-bold text-foreground">${total.toFixed(2)}</p>
        </CardContent></Card>
        <Card className="border-warning/30"><CardContent className="p-5">
          <div className="flex items-center justify-between mb-2"><span className="text-sm text-warning">Pendientes</span><Clock className="w-5 h-5 text-warning" /></div>
          <p className="text-2xl sm:text-3xl font-bold text-warning">${pendientes.toFixed(2)}</p>
        </CardContent></Card>
        <Card className="border-success/30"><CardContent className="p-5">
          <div className="flex items-center justify-between mb-2"><span className="text-sm text-success">Pagadas</span><CheckCircle2 className="w-5 h-5 text-success" /></div>
          <p className="text-2xl sm:text-3xl font-bold text-success">${pagadas.toFixed(2)}</p>
        </CardContent></Card>
      </div>

      <Card className="mb-6">
        <CardContent className="p-4 flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <Label className="text-sm font-semibold">Barbero</Label>
            <Select value={filtroBarbero} onValueChange={setFiltroBarbero}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todos</SelectItem>
                <SelectItem value="Juan Pérez">Juan Pérez</SelectItem>
                <SelectItem value="Pedro López">Pedro López</SelectItem>
                <SelectItem value="Luis Torres">Luis Torres</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex-1">
            <Label className="text-sm font-semibold">Estado</Label>
            <Select value={filtroEstado} onValueChange={setFiltroEstado}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todos</SelectItem>
                <SelectItem value="Pendiente">Pendiente</SelectItem>
                <SelectItem value="Pagada">Pagada</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Mobile cards */}
      <div className="block md:hidden space-y-3">
        {filtered.map((c) => (
          <Card key={c.id}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">{c.barbero}</span>
                <Badge variant="outline" className={c.estado === "Pagada" ? "bg-success/10 text-success border-success/20" : "bg-destructive/10 text-destructive border-destructive/20"}>{c.estado}</Badge>
              </div>
              <p className="text-sm text-muted-foreground">{c.servicio} • {c.fecha}</p>
              <div className="flex justify-between mt-2 text-sm">
                <span className="text-muted-foreground">Base: {c.montoBase} ({c.tasa})</span>
                <span className="font-semibold">{c.comision}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Desktop table */}
      <Card className="hidden md:block">
        <CardContent className="p-0 overflow-x-auto">
          <table className="w-full min-w-[700px]">
            <thead>
              <tr className="border-b border-border bg-secondary/30">
                {["Fecha","Barbero","Servicio","Monto base","Tipo","Tasa","Comisión","Estado"].map((h) => (
                  <th key={h} className="text-left p-4 text-sm font-semibold text-foreground">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr key={c.id} className="border-b border-border last:border-0 hover:bg-accent/50 transition-colors">
                  <td className="p-4 text-sm text-muted-foreground">{c.fecha}</td>
                  <td className="p-4 text-sm font-medium">{c.barbero}</td>
                  <td className="p-4 text-sm">{c.servicio}</td>
                  <td className="p-4 text-sm">{c.montoBase}</td>
                  <td className="p-4"><Badge variant="outline" className="bg-info/10 text-info border-info/20">{c.tipo}</Badge></td>
                  <td className="p-4 text-sm">{c.tasa}</td>
                  <td className="p-4 text-sm font-semibold">{c.comision}</td>
                  <td className="p-4">
                    <Badge variant="outline" className={c.estado === "Pagada" ? "bg-success/10 text-success border-success/20" : "bg-destructive/10 text-destructive border-destructive/20"}>{c.estado}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
};

export default ComisionesPage;
