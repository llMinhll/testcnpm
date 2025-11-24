import { ArrowLeft, MapPin, Clock, Bus, Map as MapIcon, Navigation } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";

interface RouteDetailScreenProps {
  routeId: string;
  onBack: () => void;
  onNavigateToMap: () => void;
}

const routeDetails = {
  number: "01",
  name: "Bến xe Miền Đông - Thảo Điền",
  status: "active",
  operatingHours: "05:00 - 22:00",
  frequency: "10-15 phút/chuyến",
  fare: "7.000đ",
  distance: "18.5 km",
  totalStops: 24,
  stops: [
    { id: 1, name: "Bến xe Miền Đông", time: "05:00", isActive: true },
    { id: 2, name: "Ngã tư Thủ Đức", time: "05:08", isActive: true },
    { id: 3, name: "Đại học Bách Khoa", time: "05:15", isActive: true },
    { id: 4, name: "Chợ Thủ Đức", time: "05:22", isActive: true },
    { id: 5, name: "Cầu Bình Triệu", time: "05:30", isActive: false },
    { id: 6, name: "Công viên Gia Định", time: "05:38", isActive: false },
    { id: 7, name: "Nhà hát Hòa Bình", time: "05:45", isActive: false },
    { id: 8, name: "Công viên Tao Đàn", time: "05:52", isActive: false },
    { id: 9, name: "Cầu Sài Gòn", time: "06:00", isActive: false },
    { id: 10, name: "Thảo Điền", time: "06:10", isActive: false },
  ],
};

export function RouteDetailScreen({
  routeId,
  onBack,
  onNavigateToMap,
}: RouteDetailScreenProps) {
  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-secondary text-white p-6">
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={onBack}
            className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/30 rounded-xl flex items-center justify-center">
                <span className="text-xl">{routeDetails.number}</span>
              </div>
              <div>
                <h1 className="text-xl">{routeDetails.name}</h1>
                <Badge
                  className={
                    routeDetails.status === "active"
                      ? "bg-success text-white mt-1"
                      : "bg-white/20 text-white mt-1"
                  }
                >
                  {routeDetails.status === "active" ? "Đang hoạt động" : "Nghỉ"}
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Route Info Cards */}
      <div className="p-6 space-y-4">
        {/* Quick Info Grid */}
        <div className="grid grid-cols-2 gap-3">
          <Card className="p-4">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <Clock className="w-4 h-4" />
              <span className="text-sm">Giờ hoạt động</span>
            </div>
            <p className="text-foreground">{routeDetails.operatingHours}</p>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <Bus className="w-4 h-4" />
              <span className="text-sm">Tần suất</span>
            </div>
            <p className="text-foreground">{routeDetails.frequency}</p>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <MapPin className="w-4 h-4" />
              <span className="text-sm">Quãng đường</span>
            </div>
            <p className="text-foreground">{routeDetails.distance}</p>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <Navigation className="w-4 h-4" />
              <span className="text-sm">Giá vé</span>
            </div>
            <p className="text-foreground">{routeDetails.fare}</p>
          </Card>
        </div>

        {/* View on Map Button */}
        <Button
          onClick={onNavigateToMap}
          className="w-full h-12 bg-primary hover:bg-primary/90"
        >
          <MapIcon className="w-5 h-5 mr-2" />
          Xem trên bản đồ
        </Button>

        {/* Stops List */}
        <Card className="p-6">
          <h2 className="text-xl mb-4">Danh sách trạm ({routeDetails.totalStops} trạm)</h2>

          <div className="space-y-4">
            {routeDetails.stops.map((stop, index) => (
              <div key={stop.id} className="flex items-start gap-4">
                {/* Timeline */}
                <div className="flex flex-col items-center">
                  <div
                    className={`w-4 h-4 rounded-full ${
                      stop.isActive ? "bg-primary" : "bg-muted"
                    } border-2 border-white shadow`}
                  />
                  {index < routeDetails.stops.length - 1 && (
                    <div className="w-0.5 h-12 bg-border" />
                  )}
                </div>

                {/* Stop Info */}
                <div className="flex-1 pb-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className={stop.isActive ? "text-primary" : "text-foreground"}>
                        {stop.name}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        Giờ đến dự kiến: {stop.time}
                      </p>
                    </div>
                    {stop.isActive && (
                      <Badge className="bg-success text-white">Đang chạy</Badge>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
