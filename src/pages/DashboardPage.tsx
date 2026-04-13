import React from "react";
import { DollarSign, Calendar, Users, Clock, CheckCircle2, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const stats = [
  { label: "Ingresos del mes", value: "$12,450", change: "+12% vs mes anterior", icon: DollarSign, color: "text-success", highlight: true },
  { label: "Citas hoy", value: "18", sub: "3 pendientes", icon: Calendar, color: "text-info", highlight: true },
  { label: "Clientes activos", value: "342", sub: "+23 este mes", icon: Users, color: "text-info", highlight: false },
  { label: "Comisiones pendientes", value: "$1,250", sub: "5 barberos", icon: Clock, color: "text-warning", highlight: false },
];

const agenda = [
  { time: "10:00", name: "Carlos Méndez", service: "Corte + Barba", barber: "Juan Pérez", status: "Completada" },
  { time: "11:30", name: "María González", service: "Corte fade", barber: "Pedro López", status: "Completada" },
  { time: "13:00", name: "Roberto Silva", service: "Afeitado", barber: "Juan Pérez", status: "En curso" },
  { time: "14:30", name: "Ana Martínez", service: "Corte + Barba", barber: "Luis Torres", status: "Pendiente" },
  { time: "15:00", name: "Diego Ramírez", service: "Corte fade", barber: "Pedro López", status: "Pendiente" },
];

const alerts = [
  {
    text: "Juan García no asiste hace 2 meses",
    time: "Hace 1 hora",
    color: "bg-destructive/10 text-destructive",
    actionLabel: "Contactar",
    actionColor: "text-destructive border-destructive/30 hover:bg-destructive/10",
  },
  {
    text: "3 citas próximas en los siguientes 30 minutos",
    time: "Ahora",
    color: "bg-info/10 text-info",
    actionLabel: "Ver agenda",
    actionColor: "text-info border-info/30 hover:bg-info/10",
  },
  {
    text: "Comisión de Pedro López lista para pago: $450",
    time: "Hace 2 horas",
    color: "bg-warning/10 text-warning",
    actionLabel: "Pagar",
    actionColor: "text-warning border-warning/30 hover:bg-warning/10",
  },
];

const statusStyles: Record<string, string> = {
  Completada: "text-success",
  "En curso": "text-info",
  Pendiente: "text-muted-foreground",
};
const statusIcons: Record<string, React.ReactNode> = {
  Completada: <CheckCircle2 className="w-4 h-4" />,
  "En curso": <Clock className="w-4 h-4" />,
  Pendiente: <Calendar className="w-4 h-4" />,
};

const DashboardPage = () => {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">Resumen del negocio y actividad del día</p>
      </div>

      {/* Stats — las 2 primeras más prominentes */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
        {stats.map((s) => (
          <Card key={s.label} className={s.highlight ? "ring-1 ring-border" : ""}>
            <CardContent className={`${s.highlight ? "p-4 sm:p-6" : "p-3 sm:p-5"}`}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs sm:text-sm text-muted-foreground">{s.label}</span>
                <s.icon className={`w-4 h-4 sm:w-5 sm:h-5 ${s.color}`} />
              </div>
              <p className={`font-bold text-foreground ${s.highlight ? "text-2xl sm:text-4xl" : "text-xl sm:text-3xl"}`}>
                {s.value}
              </p>
              {s.change && <span className="text-xs sm:text-sm text-success mt-1 block">{s.change}</span>}
              {s.sub && <span className="text-xs sm:text-sm text-muted-foreground mt-1 block">{s.sub}</span>}
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Agenda */}
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle>Agenda del día</CardTitle></CardHeader>
          <CardContent className="space-y-0 divide-y divide-border p-0 px-6 pb-2">
            {agenda.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <Calendar className="w-10 h-10 text-muted-foreground/30 mb-3" />
                <p className="text-sm font-medium text-foreground">Sin citas hoy</p>
                <p className="text-xs text-muted-foreground mt-1">Las citas agendadas aparecerán aquí</p>
              </div>
            ) : (
              agenda.map((a, i) => (
                <div key={i} className="flex items-start sm:items-center py-4 first:pt-0 last:pb-0 gap-3">
                  <span className="text-sm font-semibold text-foreground w-12 sm:w-16 shrink-0">{a.time}</span>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground truncate">{a.name}</p>
                    <p className="text-xs sm:text-sm text-muted-foreground truncate">{a.service} • {a.barber}</p>
                  </div>
                  <Badge variant="outline" className={`gap-1 shrink-0 text-xs sm:text-sm ${statusStyles[a.status]}`}>
                    {statusIcons[a.status]}
                    <span className="hidden sm:inline">{a.status}</span>
                  </Badge>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        {/* Alertas accionables */}
        <Card>
          <CardHeader><CardTitle>Alertas importantes</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {alerts.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <AlertCircle className="w-8 h-8 text-muted-foreground/30 mb-3" />
                <p className="text-sm text-muted-foreground">Sin alertas por ahora</p>
              </div>
            ) : (
              alerts.map((a, i) => (
                <div key={i} className={`p-3 rounded-lg ${a.color}`}>
                  <p className="text-sm font-medium">{a.text}</p>
                  <div className="flex items-center justify-between mt-2">
                    <p className="text-xs opacity-70">{a.time}</p>
                    <button
                      className={`text-xs font-medium border rounded-md px-2 py-0.5 transition-colors ${a.actionColor}`}
                    >
                      {a.actionLabel}
                    </button>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DashboardPage;
