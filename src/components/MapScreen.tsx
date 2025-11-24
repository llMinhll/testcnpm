import { ArrowLeft, Navigation, MapPin, Bus, Search, Filter } from "lucide-react";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Card } from "./ui/card";
import { Button } from "./ui/button";

interface MapScreenProps {
  onBack: () => void;
  onSelectBus: (busId: string) => void;
}

const activeBuses = [
  { id: "1", route: "01", location: "Đại học Bách Khoa", lat: 10.7722, lng: 106.6587 },
  { id: "2", route: "08", location: "Chợ Bến Thành", lat: 10.7720, lng: 106.6981 },
  { id: "3", route: "19", location: "Bến xe An Sương", lat: 10.8456, lng: 106.6093 },
  { id: "4", route: "36", location: "Bến xe Miền Tây", lat: 10.7392, lng: 106.6178 },
  { id: "5", route: "52", location: "Sân bay TSN", lat: 10.8184, lng: 106.6519 },
];

export function MapScreen({ onBack, onSelectBus }: MapScreenProps) {
  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="bg-white p-4 shadow-sm sticky top-0 z-10">
        <div className="flex items-center gap-4 mb-3">
          <button
            onClick={onBack}
            className="w-10 h-10 bg-primary/10 hover:bg-primary/20 rounded-full flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5 text-primary" />
          </button>
          <h1 className="text-xl">Bản đồ định vị</h1>
        </div>

        {/* Search and Filter */}
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Tìm tuyến xe..."
              className="pl-10 h-10 bg-input-background"
            />
          </div>
          <Button variant="outline" size="icon" className="h-10 w-10">
            <Filter className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Map Area */}
      <div className="relative h-[400px] bg-gradient-to-br from-blue-50 to-blue-100">
        {/* Mock Map with Grid */}
        <div className="absolute inset-0 opacity-10">
          <div className="grid grid-cols-8 h-full">
            {Array.from({ length: 64 }).map((_, i) => (
              <div key={i} className="border border-primary" />
            ))}
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center p-6">
            <MapPin className="w-16 h-16 text-primary mx-auto mb-4" />
            <p className="text-muted-foreground">
              Tích hợp bản đồ Google Maps
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              Hiển thị vị trí thời gian thực của xe bus
            </p>
          </div>
        </div>

        {/* Mock Bus Markers */}
        <div className="absolute top-1/4 left-1/4">
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center shadow-lg animate-pulse">
            <Bus className="w-5 h-5 text-white" />
          </div>
        </div>
        <div className="absolute top-1/2 right-1/3">
          <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center shadow-lg animate-pulse">
            <Bus className="w-5 h-5 text-white" />
          </div>
        </div>
        <div className="absolute bottom-1/4 left-1/2">
          <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center shadow-lg animate-pulse">
            <Bus className="w-5 h-5 text-white" />
          </div>
        </div>

        {/* My Location Button */}
        <button className="absolute bottom-4 right-4 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50">
          <Navigation className="w-5 h-5 text-primary" />
        </button>
      </div>

      {/* Active Buses List */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl">Xe đang hoạt động</h2>
          <Badge className="bg-success text-white">{activeBuses.length} xe</Badge>
        </div>

        <div className="space-y-3">
          {activeBuses.map((bus) => (
            <Card
              key={bus.id}
              className="p-4 hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => onSelectBus(bus.id)}
            >
              <div className="flex items-center gap-4">
                {/* Bus Icon */}
                <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center shrink-0">
                  <Bus className="w-6 h-6 text-white" />
                </div>

                {/* Bus Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-lg text-primary">Tuyến {bus.route}</span>
                    <Badge className="bg-success text-white">Đang chạy</Badge>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    <span className="truncate">{bus.location}</span>
                  </div>
                </div>

                {/* Location Coordinates */}
                <div className="text-right">
                  <p className="text-xs text-muted-foreground">
                    {bus.lat.toFixed(4)}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {bus.lng.toFixed(4)}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
