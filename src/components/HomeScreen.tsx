import { Search, MapPin, Clock, ChevronRight, Map as MapIcon } from "lucide-react";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Card } from "./ui/card";

interface HomeScreenProps {
  onNavigateToRoute: (routeId: string) => void;
  onNavigateToMap: () => void;
  isAdmin: boolean;
  onNavigateToAdmin: () => void;
}

const busRoutes = [
  {
    id: "1",
    number: "01",
    name: "Bến xe Miền Đông - Thảo Điền",
    status: "active",
    totalStops: 24,
    duration: "45 phút",
  },
  {
    id: "2",
    number: "08",
    name: "Chợ Bến Thành - Suối Tiên",
    status: "active",
    totalStops: 18,
    duration: "60 phút",
  },
  {
    id: "3",
    number: "19",
    name: "Bến xe An Sương - Bến Thành",
    status: "active",
    totalStops: 32,
    duration: "55 phút",
  },
  {
    id: "4",
    number: "23",
    name: "Bình Phú - Bến Thành",
    status: "inactive",
    totalStops: 28,
    duration: "50 phút",
  },
  {
    id: "5",
    number: "36",
    name: "Bến xe Miền Tây - Bình Triệu",
    status: "active",
    totalStops: 26,
    duration: "48 phút",
  },
  {
    id: "6",
    number: "52",
    name: "Cảng Sài Gòn - Sân bay TSN",
    status: "active",
    totalStops: 15,
    duration: "35 phút",
  },
];

export function HomeScreen({
  onNavigateToRoute,
  onNavigateToMap,
  isAdmin,
  onNavigateToAdmin,
}: HomeScreenProps) {
  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-secondary text-white p-6 rounded-b-3xl shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl mb-1">Smart Bus</h1>
            <p className="text-sm text-white/80">Xin chào! Chúc bạn một ngày tốt lành</p>
          </div>
          {isAdmin && (
            <button
              onClick={onNavigateToAdmin}
              className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-sm"
            >
              Admin
            </button>
          )}
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Tìm kiếm tuyến xe, địa điểm..."
            className="pl-12 h-12 bg-white text-foreground border-0"
          />
        </div>

        {/* Map Button */}
        <button
          onClick={onNavigateToMap}
          className="w-full mt-4 bg-white/20 hover:bg-white/30 rounded-xl p-4 flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/30 rounded-full flex items-center justify-center">
              <MapIcon className="w-5 h-5" />
            </div>
            <span>Xem bản đồ định vị</span>
          </div>
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Routes List */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl">Tuyến xe bus</h2>
          <span className="text-sm text-muted-foreground">{busRoutes.length} tuyến</span>
        </div>

        <div className="space-y-3">
          {busRoutes.map((route) => (
            <Card
              key={route.id}
              className="p-4 hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => onNavigateToRoute(route.id)}
            >
              <div className="flex items-start justify-between">
                <div className="flex gap-3 flex-1">
                  {/* Route Number Badge */}
                  <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center shrink-0">
                    <span className="text-white text-lg">{route.number}</span>
                  </div>

                  {/* Route Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="truncate">{route.name}</h3>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        <span>{route.totalStops} trạm</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{route.duration}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-2">
                  <Badge
                    variant={route.status === "active" ? "default" : "secondary"}
                    className={
                      route.status === "active"
                        ? "bg-success text-white"
                        : "bg-muted text-muted-foreground"
                    }
                  >
                    {route.status === "active" ? "Hoạt động" : "Nghỉ"}
                  </Badge>
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
