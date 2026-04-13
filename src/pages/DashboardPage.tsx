import { DollarSign, Calendar, Users, Clock, CheckCircle2, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const stats = [
  { label: "Ingresos del mes", value: "$12,450", change: "+12%", icon: DollarSign, color: "text-success" },
  { label: "Citas del día", value: "18", sub: "3 pendientes", icon: Calendar, color: "text-info" },
  { label: "Clientes activos", value: "342", sub: "+23 este mes", icon: Users, color: "text-info" },
  { label: "Comisiones pendientes", value: "$1,250", sub: "5 barberos", icon: Clock, color: "text-warning" },
];

const agenda = [
  { time: "10:00", name: "Carlos Méndez", service: "Corte + Barba", barber: "Juan Pérez", status: "Completada" },
  { time: "11:30", name: "María González", service: "Corte fade", barber: "Pedro López", status: "Completada" },
  { time: "13:00", name: "Roberto Silva", service: "Afeitado", barber: "Juan Pérez", status: "En curso" },
  { time: "14:30", name: "Ana Martínez", service: "Corte + Barba", barber: "Luis Torres", status: "Pendiente" },
  { time: "15:00", name: "Diego Ramírez", service: "Corte fade", barber: "Pedro López", status: "Pendiente" },
];

const alerts = [
  { text: "Cliente Juan García no asiste hace 2 meses", time: "Hace 1 hora", color: "bg-destructive/10 text-destructive" },
  { text: "3 citas próximas en los siguientes 30 minutos", time: "Ahora", color: "bg-info/10 text-info" },
  { text: "Comisión de Pedro López lista para pago: $450", time: "Hace 2 horas", color: "bg-warning/10 text-warning" },
];

const statusStyles: Record<string, string> = {
  Completada: "text-success", "En curso": "text-info", Pendiente: "text-muted-foreground",
};
const statusIcons: Record<string, React.ReactNode> = {
  Completada: <CheckCircle2 className="w-4 h-4" />, "En curso": <Clock className="w-4 h-4" />, Pendiente: <Calendar className="w-4 h-4" />,
};

const DashboardPage = () => {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">Resumen del negocio y actividad del día</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
        {stats.map((s) => (
          <Card key={s.label}>
            <CardContent className="p-3 sm:p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs sm:text-sm text-muted-foreground">{s.label}</span>
                <s.icon className={`w-4 h-4 sm:w-5 sm:h-5 ${s.color}`} />
              </div>
              <p className="text-xl sm:text-3xl font-bold text-foreground">{s.value}</p>
              {s.change && <span className="text-xs sm:text-sm text-success">{s.change}</span>}
              {s.sub && <span className="text-xs sm:text-sm text-muted-foreground">{s.sub}</span>}
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle>Agenda del día</CardTitle></CardHeader>
          <CardContent className="space-y-0 divide-y divide-border">
            {agenda.map((a, i) => (
              <div key={i} className="flex items-start sm:items-center py-4 first:pt-0 last:pb-0 gap-3">
                <span className="text-sm font-semibold text-foreground w-12 sm:w-16 shrink-0">{a.time}</span>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground truncate">{a.name}</p>
                  <p className="text-xs sm:text-sm text-muted-foreground truncate">{a.service} • {a.barber}</p>
                </div>
                <Badge variant="outline" className={`gap-1 shrink-0 text-xs sm:text-sm ${statusStyles[a.status]}`}>
                  {statusIcons[a.status]} <span className="hidden sm:inline">{a.status}</span>
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Alertas importantes</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {alerts.map((a, i) => (
              <div key={i} className={`p-3 rounded-lg ${a.color}`}>
                <p className="text-sm font-medium">{a.text}</p>
                <p className="text-xs mt-1 opacity-70">{a.time}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DashboardPage;
