import RevenueBarChart from "@/app/ui/charts/revenue-bar-chart";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/app/ui/card";

export default function DashboardPage() {
  const revenueByMonth = [
    { label: "Ene", value: 12400 },
    { label: "Feb", value: 15250 },
    { label: "Mar", value: 14180 },
    { label: "Abr", value: 17890 },
    { label: "May", value: 19900 },
    { label: "Jun", value: 15140 },
  ];

  return (
    <main className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-2">Dashboard</h1>
        <p className="text-slate-600">
          Welcome to your dashboard! Here you can manage your apartments and
          view important information.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Componente shadcn de prueba</CardTitle>
          <CardDescription>
            Este bloque usa el componente Card en la estructura app/ui.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-slate-700">
            Si ves esta tarjeta, la integracion de componentes estilo shadcn
            esta funcionando correctamente.
          </p>
        </CardContent>
      </Card>

      <RevenueBarChart points={revenueByMonth} />
    </main>
  );
}