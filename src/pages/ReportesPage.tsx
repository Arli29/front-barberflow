import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { DollarSign, Calendar, Users, TrendingUp, Download } from "lucide-react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { toast } from "sonner";

const monthlyRevenue = [
  { name: "Ene", value: 8200 }, { name: "Feb", value: 9100 },
  { name: "Mar", value: 10800 }, { name: "Abr", value: 12450 },
];
const weekdayCitas = [
  { name: "Lun", value: 12 }, { name: "Mar", value: 15 }, { name: "Mié", value: 18 },
  { name: "Jue", value: 22 }, { name: "Vie", value: 14 }, { name: "Sáb", value: 28 }, { name: "Dom", value: 8 },
];
const dailyData = [
  { fecha: "2026-04-01", ingresos: 450, citas: 8, clientes: 6 },
  { fecha: "2026-04-02", ingresos: 380, citas: 6, clientes: 5 },
  { fecha: "2026-04-03", ingresos: 520, citas: 10, clientes: 8 },
  { fecha: "2026-04-04", ingresos: 290, citas: 5, clientes: 4 },
  { fecha: "2026-04-05", ingresos: 610, citas: 12, clientes: 9 },
  { fecha: "2026-04-06", ingresos: 720, citas: 14, clientes: 11 },
];

const ReportesPage = () => {
  const [periodo, setPeriodo] = useState("mes");
  const [fechaDesde, setFechaDesde] = useState("2026-04-01");
  const [fechaHasta, setFechaHasta] = useState("2026-04-06");

  const handleExport = (format: string) => {
    const headers = ["Fecha", "Ingresos", "Citas", "Clientes"];
    const rows = dailyData.map((d) => [d.fecha, `$${d.ingresos}`, d.citas, d.clientes]);
    if (format === "csv") {
      const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
      const blob = new Blob([csv], { type: "text/csv" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a"); a.href = url;
      a.download = `reporte_${periodo}_${fechaDesde}_${fechaHasta}.csv`; a.click();
      URL.revokeObjectURL(url); toast.success("Reporte CSV descargado");
    } else {
      const printContent = `<html><head><title>Reporte BarberFlow</title><style>body{font-family:sans-serif;padding:40px}table{width:100%;border-collapse:collapse;margin-top:20px}th,td{border:1px solid #ddd;padding:8px;text-align:left}th{background:#f5f5f5}</style></head><body><h1>Reporte BarberFlow</h1><p>Período: ${fechaDesde} a ${fechaHasta}</p><table><thead><tr>${headers.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></body></html>`;
      const w = window.open("", "_blank");
      if (w) { w.document.write(printContent); w.document.close(); w.print(); }
      toast.success("Preparando impresión PDF");
    }
  };

  const stats = [
    { label: "Ingresos totales", value: "$12,450", change: "+13% vs mes anterior", icon: DollarSign, color: "text-success" },
    { label: "Citas totales", value: "143", change: "+8% vs mes anterior", icon: Calendar, color: "text-info" },
    { label: "Nuevos clientes", value: "62", sub: "Este mes", icon: Users, color: "text-info" },
    { label: "Ticket promedio", value: "$87", change: "+5% vs mes anterior", icon: TrendingUp, color: "text-success" },
  ];

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Reportes</h1>
          <p className="text-muted-foreground">Análisis y métricas del negocio</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => handleExport("csv")} className="flex-1 sm:flex-initial"><Download className="w-4 h-4 mr-1" /> CSV</Button>
          <Button variant="outline" size="sm" onClick={() => handleExport("pdf")} className="flex-1 sm:flex-initial"><Download className="w-4 h-4 mr-1" /> PDF</Button>
        </div>
      </div>

      <Card className="mb-6">
        <CardContent className="p-4 flex flex-col sm:flex-row gap-4 items-stretch sm:items-end">
          <div className="flex-1">
            <Label className="text-sm font-semibold">Período</Label>
            <Select value={periodo} onValueChange={setPeriodo}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="dia">Día</SelectItem>
                <SelectItem value="semana">Semana</SelectItem>
                <SelectItem value="mes">Mes</SelectItem>
                <SelectItem value="ano">Año</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex-1">
            <Label className="text-sm font-semibold">Desde</Label>
            <Input type="date" value={fechaDesde} onChange={(e) => setFechaDesde(e.target.value)} />
          </div>
          <div className="flex-1">
            <Label className="text-sm font-semibold">Hasta</Label>
            <Input type="date" value={fechaHasta} onChange={(e) => setFechaHasta(e.target.value)} />
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
        {stats.map((s) => (
          <Card key={s.label}>
            <CardContent className="p-3 sm:p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs sm:text-sm text-muted-foreground">{s.label}</span>
                <s.icon className={`w-4 h-4 sm:w-5 sm:h-5 ${s.color}`} />
              </div>
              <p className="text-xl sm:text-3xl font-bold text-foreground">{s.value}</p>
              {s.change && <span className={`text-xs sm:text-sm ${s.color}`}>↗ {s.change}</span>}
              {s.sub && <span className="text-xs sm:text-sm text-muted-foreground">{s.sub}</span>}
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <Card>
          <CardHeader><CardTitle className="text-base sm:text-lg">Ingresos por mes</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={monthlyRevenue}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <Tooltip />
                <Line type="monotone" dataKey="value" stroke="hsl(var(--info))" strokeWidth={2} dot={{ fill: "hsl(var(--info))" }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-base sm:text-lg">Citas por día de la semana</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={weekdayCitas}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <Tooltip />
                <Bar dataKey="value" fill="hsl(var(--success))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Mobile cards */}
      <div className="block md:hidden space-y-3">
        <h3 className="font-semibold text-foreground">Detalle diario</h3>
        {dailyData.map((d) => (
          <Card key={d.fecha}>
            <CardContent className="p-3 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">{d.fecha}</p>
                <p className="text-xs text-muted-foreground">{d.citas} citas • {d.clientes} clientes</p>
              </div>
              <span className="text-sm font-semibold">${d.ingresos}</span>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Desktop table */}
      <Card className="hidden md:block">
        <CardHeader><CardTitle>Detalle diario</CardTitle></CardHeader>
        <CardContent className="p-0 overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-secondary/30">
                {["Fecha","Ingresos","Citas","Clientes"].map((h) => (
                  <th key={h} className="text-left p-4 text-sm font-semibold text-foreground">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {dailyData.map((d) => (
                <tr key={d.fecha} className="border-b border-border last:border-0 hover:bg-accent/50 transition-colors">
                  <td className="p-4 text-sm">{d.fecha}</td>
                  <td className="p-4 text-sm font-semibold">${d.ingresos}</td>
                  <td className="p-4 text-sm">{d.citas}</td>
                  <td className="p-4 text-sm">{d.clientes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
};

export default ReportesPage;
