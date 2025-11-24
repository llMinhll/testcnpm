import { ArrowLeft, Bus, User, MapPin, Activity, Navigation, Phone } from "lucide-react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
interface BusInfoScreenProps {
  busId: string;
  onBack: () => void;
}

const busInfo = {
  id: "1",
  plateNumber: "51B-12345",
  route: "01",
  routeName: "Bến xe Miền Đông - Thảo Điền",
  driver: {
    name: "Nguyễn Văn An",
    phone: "0901234567",
    experience: "8 năm kinh nghiệm",
  },
  status: "active",
  currentLocation: "Đại học Bách Khoa, Q. Thủ Đức",
  gps: {
    lat: 10.7722,
    lng: 106.6587,
  },
  speed: "35 km/h",
  passengers: 28,
  capacity: 45,
  lastMaintenance: "15/10/2024",
  nextMaintenance: "15/11/2024",
};

export function BusInfoScreen({ busId, onBack }: BusInfoScreenProps) {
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
            <h1 className="text-xl mb-1">Thông tin xe bus</h1>
            <p className="text-white/80 text-sm">Biển số: {busInfo.plateNumber}</p>
          </div>
          <Badge
            className={
              busInfo.status === "active"
                ? "bg-success text-white"
                : "bg-white/20 text-white"
            }
          >
            {busInfo.status === "active" ? "Đang chạy" : "Nghỉ"}
          </Badge>
        </div>
      </div>

      <div className="p-6 space-y-4">
        {/* Current Status */}
        <Card className="p-6 bg-gradient-to-br from-primary/5 to-secondary/5">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-14 h-14 bg-primary rounded-xl flex items-center justify-center">
              <Bus className="w-7 h-7 text-white" />
            </div>
            <div>
              <h2 className="text-xl">Tuyến {busInfo.route}</h2>
              <p className="text-sm text-muted-foreground">{busInfo.routeName}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 mt-4">
            <div className="bg-white rounded-lg p-3">
              <div className="flex items-center gap-2 text-muted-foreground mb-1">
                <Activity className="w-4 h-4" />
                <span className="text-sm">Tốc độ</span>
              </div>
              <p className="text-lg text-foreground">{busInfo.speed}</p>
            </div>

            <div className="bg-white rounded-lg p-3">
              <div className="flex items-center gap-2 text-muted-foreground mb-1">
                <User className="w-4 h-4" />
                <span className="text-sm">Hành khách</span>
              </div>
              <p className="text-lg text-foreground">
                {busInfo.passengers}/{busInfo.capacity}
              </p>
            </div>
          </div>
        </Card>

        {/* Driver Information */}
        <Card className="p-6">
          <h2 className="text-xl mb-4">Thông tin tài xế</h2>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
              <User className="w-8 h-8 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg">{busInfo.driver.name}</h3>
              <p className="text-sm text-muted-foreground">{busInfo.driver.experience}</p>
            </div>
          </div>
          <Button variant="outline" className="w-full">
            <Phone className="w-4 h-4 mr-2" />
            {busInfo.driver.phone}
          </Button>
        </Card>

        {/* GPS Location */}
        <Card className="p-6">
          <h2 className="text-xl mb-4">Vị trí GPS hiện tại</h2>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-primary mt-0.5" />
              <div className="flex-1">
                <p className="text-muted-foreground text-sm mb-1">Địa điểm</p>
                <p className="text-foreground">{busInfo.currentLocation}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Navigation className="w-5 h-5 text-primary mt-0.5" />
              <div className="flex-1">
                <p className="text-muted-foreground text-sm mb-1">Tọa độ</p>
                <p className="text-foreground font-mono text-sm">
                  {busInfo.gps.lat}, {busInfo.gps.lng}
                </p>
              </div>
            </div>
          </div>
          <Button className="w-full mt-4 bg-primary hover:bg-primary/90">
            <MapPin className="w-4 h-4 mr-2" />
            Xem trên bản đồ
          </Button>
        </Card>

        {/* Maintenance Schedule */}
        <Card className="p-6">
          <h2 className="text-xl mb-4">Lịch bảo trì</h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Bảo trì lần trước</span>
              <span className="text-foreground">{busInfo.lastMaintenance}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Bảo trì tiếp theo</span>
              <Badge className="bg-warning text-white">{busInfo.nextMaintenance}</Badge>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
