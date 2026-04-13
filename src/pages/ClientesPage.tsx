import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Plus, Eye, Search, Users2, Phone, Mail, CalendarDays, DollarSign, Hash, ArrowLeft } from "lucide-react";
import { toast } from "sonner";

interface Cliente {
  id: number; nombre: string; telefono: string; email: string;
  visitas: number; ultimaVisita: string; totalGastado: string;
}

const initialClientes: Cliente[] = [
  { id: 1, nombre: "Carlos Méndez", telefono: "555-0101", email: "carlos@email.com", visitas: 15, ultimaVisita: "2026-04-01", totalGastado: "$450" },
  { id: 2, nombre: "María González", telefono: "555-0102", email: "maria@email.com", visitas: 8, ultimaVisita: "2026-03-28", totalGastado: "$240" },
  { id: 3, nombre: "Roberto Silva", telefono: "555-0103", email: "roberto@email.com", visitas: 22, ultimaVisita: "2026-04-02", totalGastado: "$660" },
  { id: 4, nombre: "Ana Martínez", telefono: "555-0104", email: "ana@email.com", visitas: 5, ultimaVisita: "2026-03-25", totalGastado: "$125" },
  { id: 5, nombre: "Diego Ramírez", telefono: "555-0105", email: "diego@email.com", visitas: 12, ultimaVisita: "2026-03-30", totalGastado: "$360" },
  { id: 6, nombre: "Laura Sánchez", telefono: "555-0106", email: "laura@email.com", visitas: 18, ultimaVisita: "2026-04-01", totalGastado: "$540" },
];

const ClientesPage = () => {
  const [clientes, setClientes] = useState(initialClientes);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Cliente | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [form, setForm] = useState({ nombre: "", telefono: "", email: "" });

  const filtered = clientes.filter((c) =>
    c.nombre.toLowerCase().includes(search.toLowerCase()) || c.telefono.includes(search)
  );

  const handleSave = () => {
    if (!form.nombre) { toast.error("El nombre es requerido"); return; }
    setClientes([...clientes, { id: Date.now(), ...form, visitas: 0, ultimaVisita: "-", totalGastado: "$0" }]);
    toast.success("Cliente creado");
    setDialogOpen(false);
    setForm({ nombre: "", telefono: "", email: "" });
  };

  // Detail view for mobile (shown as full-screen overlay)
  if (selected) {
    return (
      <div className="lg:hidden">
        <Button variant="ghost" size="sm" onClick={() => setSelected(null)} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-1" /> Volver
        </Button>
        <ClienteDetail cliente={selected} />
        {/* Also show desktop layout below for lg+ */}
        <div className="hidden lg:block">
          {/* This won't render because of the lg:hidden parent */}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Clientes</h1>
          <p className="text-muted-foreground">Gestiona tu base de clientes</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button className="w-full sm:w-auto"><Plus className="w-4 h-4 mr-2" /> Nuevo cliente</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Nuevo cliente</DialogTitle></DialogHeader>
            <div className="space-y-4">
              <div><Label>Nombre</Label><Input value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} /></div>
              <div><Label>Teléfono</Label><Input value={form.telefono} onChange={(e) => setForm({ ...form, telefono: e.target.value })} /></div>
              <div><Label>Email</Label><Input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
            </div>
            <Button onClick={handleSave} className="w-full mt-4">Crear cliente</Button>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardContent className="p-4">
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Buscar por nombre o teléfono..." className="pl-10" value={search} onChange={(e) => setSearch(e.target.value)} />
              </div>

              {/* Mobile: cards */}
              <div className="block md:hidden space-y-3">
                {filtered.map((c) => (
                  <div key={c.id} className="p-3 rounded-lg border border-border flex items-center justify-between">
                    <div className="min-w-0">
                      <p className="text-sm font-medium truncate">{c.nombre}</p>
                      <p className="text-xs text-muted-foreground">{c.telefono}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline" className="bg-info/10 text-info border-info/20 text-xs">{c.visitas} visitas</Badge>
                        <span className="text-xs text-muted-foreground">{c.totalGastado}</span>
                      </div>
                    </div>
                    <Button variant="outline" size="sm" onClick={() => setSelected(c)}>
                      <Eye className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                ))}
              </div>

              {/* Desktop: table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full min-w-[600px]">
                  <thead>
                    <tr className="border-b border-border">
                      {["Cliente","Contacto","Visitas","Última visita","Total gastado","Acción"].map((h) => (
                        <th key={h} className="text-left p-3 text-sm font-semibold text-foreground">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((c) => (
                      <tr key={c.id} className="border-b border-border last:border-0 hover:bg-accent/50 transition-colors">
                        <td className="p-3 text-sm font-medium">{c.nombre}</td>
                        <td className="p-3"><p className="text-sm">{c.telefono}</p><p className="text-xs text-muted-foreground">{c.email}</p></td>
                        <td className="p-3"><Badge variant="outline" className="bg-info/10 text-info border-info/20">{c.visitas} visitas</Badge></td>
                        <td className="p-3 text-sm text-muted-foreground">{c.ultimaVisita}</td>
                        <td className="p-3 text-sm font-medium">{c.totalGastado}</td>
                        <td className="p-3"><Button variant="outline" size="sm" onClick={() => setSelected(c)}><Eye className="w-3.5 h-3.5 mr-1" /> Ver</Button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Desktop detail panel */}
        <div className="hidden lg:block">
          <Card className="h-fit sticky top-6">
            <CardHeader className="pb-4"><CardTitle className="text-lg">Detalle del cliente</CardTitle></CardHeader>
            <CardContent>
              {selected ? <ClienteDetail cliente={selected} /> : (
                <div className="text-center py-8 text-muted-foreground">
                  <Users2 className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p>Selecciona un cliente para ver sus detalles</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

const ClienteDetail = ({ cliente }: { cliente: Cliente }) => (
  <div className="space-y-1">
    <div className="flex items-center gap-3 mb-5">
      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
        <span className="text-primary font-bold text-lg">{cliente.nombre.charAt(0)}</span>
      </div>
      <div>
        <h3 className="font-bold text-foreground text-lg">{cliente.nombre}</h3>
        <p className="text-xs text-muted-foreground">Cliente registrado</p>
      </div>
    </div>
    <div className="space-y-3">
      {[
        { icon: Phone, label: "Teléfono", value: cliente.telefono },
        { icon: Mail, label: "Email", value: cliente.email },
        { icon: Hash, label: "Visitas", value: cliente.visitas },
        { icon: CalendarDays, label: "Última visita", value: cliente.ultimaVisita },
        { icon: DollarSign, label: "Total gastado", value: cliente.totalGastado },
      ].map((item) => (
        <div key={item.label} className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
          <item.icon className="w-4 h-4 text-muted-foreground shrink-0" />
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground">{item.label}</p>
            <p className="text-sm font-medium truncate">{String(item.value)}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default ClientesPage;
