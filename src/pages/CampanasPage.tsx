import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Send } from "lucide-react";

const campaigns = [
  {
    id: 1, nombre: "Promoción fin de mes", fecha: "2026-04-01", estado: "Completada",
    mensaje: "¡Descuento del 20% en todos los servicios! Válido hasta el 30/04",
    destinatarios: 342, enviados: 342, entregados: 338, fallidos: 4, tasaEntrega: "98.8%",
  },
  {
    id: 2, nombre: "Recordatorio de cita", fecha: "2026-04-02", estado: "Completada",
    mensaje: "Hola {nombre}, te recordamos tu cita para mañana a las {hora}",
    destinatarios: 18, enviados: 18, entregados: 18, fallidos: 0, tasaEntrega: "100.0%",
  },
];

const CampanasPage = () => {
  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Campañas</h1>
          <p className="text-muted-foreground">Crea y gestiona campañas de mensajería</p>
        </div>
        <Button className="w-full sm:w-auto"><Plus className="w-4 h-4 mr-2" /> Nueva campaña</Button>
      </div>

      <Card className="mb-6 border-info/30 bg-info/5">
        <CardContent className="p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <Send className="w-5 h-5 text-info mt-0.5 shrink-0" />
            <div>
              <h3 className="font-semibold text-foreground">Función de plan avanzado</h3>
              <p className="text-sm text-muted-foreground mt-1">Las campañas de mensajería están disponibles en el plan Pro. Actualiza tu plan para enviar promociones y recordatorios automáticos a tus clientes.</p>
              <Button size="sm" className="mt-3 bg-info hover:bg-info/90 text-info-foreground">Ver planes</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        {campaigns.map((c) => (
          <Card key={c.id}>
            <CardContent className="p-4 sm:p-5">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
                <div>
                  <div className="flex items-center gap-3 flex-wrap">
                    <h3 className="font-semibold text-foreground text-base sm:text-lg">{c.nombre}</h3>
                    <Badge variant="outline" className="bg-success/10 text-success border-success/20">{c.estado}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">Creada el {c.fecha}</p>
                </div>
                <div className="flex gap-2 sm:gap-3 text-center">
                  <div className="bg-info/10 px-3 py-2 rounded-lg flex-1 sm:flex-initial sm:px-4">
                    <p className="text-base sm:text-lg font-bold text-info">{c.enviados}</p>
                    <p className="text-xs text-muted-foreground">Enviados</p>
                  </div>
                  <div className="bg-success/10 px-3 py-2 rounded-lg flex-1 sm:flex-initial sm:px-4">
                    <p className="text-base sm:text-lg font-bold text-success">{c.entregados}</p>
                    <p className="text-xs text-muted-foreground">Entregados</p>
                  </div>
                  <div className="bg-destructive/10 px-3 py-2 rounded-lg flex-1 sm:flex-initial sm:px-4">
                    <p className="text-base sm:text-lg font-bold text-destructive">{c.fallidos}</p>
                    <p className="text-xs text-muted-foreground">Fallidos</p>
                  </div>
                </div>
              </div>
              <div className="bg-secondary/50 p-3 rounded-lg text-sm text-foreground mb-3">{c.mensaje}</div>
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-1 text-sm text-muted-foreground">
                <span>👥 {c.destinatarios} destinatarios</span>
                <span>Tasa de entrega: {c.tasaEntrega}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default CampanasPage;
