import { User, Mail, Phone, MapPin, Edit, LogOut, Settings, Bell, Shield } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Avatar } from "./ui/avatar";

interface ProfileScreenProps {
  isAdmin: boolean;
  onLogout: () => void;
}

const userProfile = {
  name: "Nguyễn Văn Minh",
  email: "nguyenvanminh@email.com",
  phone: "0901234567",
  address: "123 Đường ABC, Quận 1, TP.HCM",
  memberSince: "Tháng 1, 2024",
  tripsCount: 45,
  favoriteRoutes: ["01", "08", "19"],
};

export function ProfileScreen({ isAdmin, onLogout }: ProfileScreenProps) {
  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-secondary text-white p-6 rounded-b-3xl">
        <h1 className="text-2xl mb-6">Hồ sơ cá nhân</h1>

        {/* User Avatar and Info */}
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center">
            <User className="w-10 h-10 text-white" />
          </div>
          <div className="flex-1">
            <h2 className="text-xl mb-1">{userProfile.name}</h2>
            <p className="text-white/80 text-sm">{userProfile.email}</p>
            {isAdmin && (
              <div className="mt-2">
                <span className="px-3 py-1 bg-white/20 rounded-full text-xs">
                  Quản trị viên
                </span>
              </div>
            )}
          </div>
          <button className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center">
            <Edit className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="p-6 space-y-4">
        {/* Stats */}
        <div className="grid grid-cols-2 gap-3">
          <Card className="p-4 text-center">
            <p className="text-3xl text-primary mb-1">{userProfile.tripsCount}</p>
            <p className="text-sm text-muted-foreground">Chuyến đi</p>
          </Card>
          <Card className="p-4 text-center">
            <p className="text-3xl text-secondary mb-1">
              {userProfile.favoriteRoutes.length}
            </p>
            <p className="text-sm text-muted-foreground">Tuyến yêu thích</p>
          </Card>
        </div>

        {/* Personal Information */}
        <Card className="p-6">
          <h2 className="text-xl mb-4">Thông tin cá nhân</h2>

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <User className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Họ và tên</p>
                <p>{userProfile.name}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Mail className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Email</p>
                <p>{userProfile.email}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Phone className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Số điện thoại</p>
                <p>{userProfile.phone}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Địa chỉ</p>
                <p>{userProfile.address}</p>
              </div>
            </div>
          </div>

          <Button variant="outline" className="w-full mt-6">
            <Edit className="w-4 h-4 mr-2" />
            Chỉnh sửa thông tin
          </Button>
        </Card>

        {/* Settings */}
        <Card className="p-6">
          <h2 className="text-xl mb-4">Cài đặt</h2>

          <div className="space-y-2">
            <button className="w-full flex items-center gap-3 p-3 hover:bg-accent rounded-lg transition-colors">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Bell className="w-5 h-5 text-primary" />
              </div>
              <span className="flex-1 text-left">Thông báo</span>
            </button>

            <button className="w-full flex items-center gap-3 p-3 hover:bg-accent rounded-lg transition-colors">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-primary" />
              </div>
              <span className="flex-1 text-left">Bảo mật</span>
            </button>

            <button className="w-full flex items-center gap-3 p-3 hover:bg-accent rounded-lg transition-colors">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Settings className="w-5 h-5 text-primary" />
              </div>
              <span className="flex-1 text-left">Cài đặt chung</span>
            </button>
          </div>
        </Card>

        {/* Favorite Routes */}
        <Card className="p-6">
          <h2 className="text-xl mb-4">Tuyến yêu thích</h2>
          <div className="flex gap-2 flex-wrap">
            {userProfile.favoriteRoutes.map((route) => (
              <div
                key={route}
                className="px-4 py-2 bg-primary text-white rounded-lg"
              >
                Tuyến {route}
              </div>
            ))}
          </div>
        </Card>

        {/* Logout Button */}
        <Button
          onClick={onLogout}
          variant="outline"
          className="w-full h-12 text-destructive border-destructive hover:bg-destructive hover:text-white"
        >
          <LogOut className="w-5 h-5 mr-2" />
          Đăng xuất
        </Button>

        {/* Member Info */}
        <p className="text-center text-sm text-muted-foreground">
          Thành viên từ {userProfile.memberSince}
        </p>
      </div>
    </div>
  );
}
