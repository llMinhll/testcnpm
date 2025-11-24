import {
  ArrowLeft,
  Bus,
  Route,
  Users,
  TrendingUp,
  Plus,
  Edit,
  Trash2,
  Activity,
} from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

interface AdminDashboardProps {
  onBack: () => void;
}

const statsData = {
  totalBuses: 45,
  activeBuses: 38,
  totalRoutes: 12,
  totalDrivers: 52,
  todayPassengers: 2847,
  todayTrips: 156,
};

const passengerData = [
  { name: "T2", passengers: 2450 },
  { name: "T3", passengers: 2680 },
  { name: "T4", passengers: 2320 },
  { name: "T5", passengers: 2890 },
  { name: "T6", passengers: 3100 },
  { name: "T7", passengers: 2750 },
  { name: "CN", passengers: 2150 },
];

const tripData = [
  { name: "6h", trips: 12 },
  { name: "9h", trips: 18 },
  { name: "12h", trips: 22 },
  { name: "15h", trips: 25 },
  { name: "18h", trips: 28 },
  { name: "21h", trips: 15 },
];

const buses = [
  { id: "1", plateNumber: "51B-12345", route: "01", status: "active", driver: "Nguyễn Văn An" },
  { id: "2", plateNumber: "51B-67890", route: "08", status: "active", driver: "Trần Văn Bình" },
  { id: "3", plateNumber: "51B-11223", route: "19", status: "inactive", driver: "Lê Văn Cường" },
  { id: "4", plateNumber: "51B-44556", route: "36", status: "active", driver: "Phạm Văn Dũng" },
];

const routes = [
  { id: "1", number: "01", name: "Bến xe Miền Đông - Thảo Điền", buses: 8, status: "active" },
  { id: "2", number: "08", name: "Chợ Bến Thành - Suối Tiên", buses: 6, status: "active" },
  { id: "3", number: "19", name: "Bến xe An Sương - Bến Thành", buses: 10, status: "active" },
  { id: "4", number: "23", name: "Bình Phú - Bến Thành", buses: 5, status: "inactive" },
];

export function AdminDashboard({ onBack }: AdminDashboardProps) {
  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-secondary text-white p-6">
        <div className="flex items-center gap-4 mb-2">
          <button
            onClick={onBack}
            className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl">Quản trị hệ thống</h1>
            <p className="text-white/80 text-sm">Admin Dashboard</p>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          <Card className="p-4 bg-gradient-to-br from-primary/10 to-primary/5">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Bus className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Xe bus</p>
                <p className="text-2xl">
                  {statsData.activeBuses}/{statsData.totalBuses}
                </p>
              </div>
            </div>
            <Badge className="bg-success text-white">Đang hoạt động</Badge>
          </Card>

          <Card className="p-4 bg-gradient-to-br from-secondary/10 to-secondary/5">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center">
                <Route className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Tuyến xe</p>
                <p className="text-2xl">{statsData.totalRoutes}</p>
              </div>
            </div>
            <Badge className="bg-info text-white">Hoạt động tốt</Badge>
          </Card>

          <Card className="p-4 bg-gradient-to-br from-accent/10 to-accent/5">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Hành khách</p>
                <p className="text-2xl">{statsData.todayPassengers.toLocaleString()}</p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">Hôm nay</p>
          </Card>

          <Card className="p-4 bg-gradient-to-br from-success/10 to-success/5">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-success rounded-lg flex items-center justify-center">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Chuyến đi</p>
                <p className="text-2xl">{statsData.todayTrips}</p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">Hôm nay</p>
          </Card>
        </div>

        {/* Passenger Chart */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl">Thống kê hành khách</h2>
            <TrendingUp className="w-5 h-5 text-success" />
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={passengerData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" stroke="#888" />
              <YAxis stroke="#888" />
              <Tooltip />
              <Bar dataKey="passengers" fill="#1976D2" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Trips Chart */}
        <Card className="p-6">
          <h2 className="text-xl mb-4">Số chuyến trong ngày</h2>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={tripData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" stroke="#888" />
              <YAxis stroke="#888" />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="trips"
                stroke="#42A5F5"
                strokeWidth={3}
                dot={{ fill: "#1976D2", r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Bus Management */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl">Quản lý xe bus</h2>
            <Button size="sm" className="bg-primary hover:bg-primary/90">
              <Plus className="w-4 h-4 mr-1" />
              Thêm xe
            </Button>
          </div>

          <div className="space-y-3">
            {buses.map((bus) => (
              <div
                key={bus.id}
                className="flex items-center justify-between p-3 bg-background rounded-lg border"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Bus className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm">{bus.plateNumber}</p>
                    <p className="text-xs text-muted-foreground">
                      Tuyến {bus.route} - {bus.driver}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge
                    className={
                      bus.status === "active"
                        ? "bg-success text-white"
                        : "bg-muted text-muted-foreground"
                    }
                  >
                    {bus.status === "active" ? "Hoạt động" : "Nghỉ"}
                  </Badge>
                  <Button size="sm" variant="ghost">
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="ghost" className="text-destructive">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Route Management */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl">Quản lý tuyến</h2>
            <Button size="sm" className="bg-primary hover:bg-primary/90">
              <Plus className="w-4 h-4 mr-1" />
              Thêm tuyến
            </Button>
          </div>

          <div className="space-y-3">
            {routes.map((route) => (
              <div
                key={route.id}
                className="flex items-center justify-between p-3 bg-background rounded-lg border"
              >
                <div className="flex items-center gap-3 flex-1">
                  <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center shrink-0">
                    <span className="text-secondary">{route.number}</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm truncate">{route.name}</p>
                    <p className="text-xs text-muted-foreground">{route.buses} xe bus</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge
                    className={
                      route.status === "active"
                        ? "bg-success text-white"
                        : "bg-muted text-muted-foreground"
                    }
                  >
                    {route.status === "active" ? "Hoạt động" : "Nghỉ"}
                  </Badge>
                  <Button size="sm" variant="ghost">
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="ghost" className="text-destructive">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
