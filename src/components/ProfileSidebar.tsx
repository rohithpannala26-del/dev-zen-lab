import { X, User, Settings, BookOpen, Trophy, Bell, CreditCard, HelpCircle, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";

interface ProfileSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const ProfileSidebar = ({ isOpen, onClose }: ProfileSidebarProps) => {
  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 lg:hidden"
        onClick={onClose}
      />
      
      {/* Sidebar */}
      <div className={`fixed right-0 top-0 h-full w-80 bg-card border-l border-border z-50 transform transition-transform duration-300 ease-in-out ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="text-lg font-semibold text-foreground">Profile</h2>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Profile Section */}
        <div className="p-4">
          <div className="flex items-center space-x-3 mb-4">
            <Avatar className="h-12 w-12">
              <AvatarImage src="" alt="Profile" />
              <AvatarFallback className="bg-primary/10">
                <User className="h-6 w-6 text-primary" />
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h3 className="font-medium text-foreground">John Doe</h3>
              <p className="text-sm text-muted-foreground">john.doe@example.com</p>
              <div className="flex items-center space-x-2 mt-1">
                <Badge variant="secondary" className="text-xs">Pro Member</Badge>
                <Badge variant="outline" className="text-xs">Level 12</Badge>
              </div>
            </div>
          </div>

          {/* Progress Stats */}
          <div className="bg-muted/30 rounded-lg p-3 mb-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-foreground">Course Progress</span>
              <span className="text-sm font-medium text-primary">75%</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div className="bg-gradient-primary h-2 rounded-full" style={{ width: '75%' }}></div>
            </div>
            <div className="flex justify-between text-xs text-muted-foreground mt-2">
              <span>12 Completed</span>
              <span>4 Remaining</span>
            </div>
          </div>
        </div>

        <Separator />

        {/* Menu Items */}
        <div className="p-2">
          <nav className="space-y-1">
            <Button variant="ghost" className="w-full justify-start" size="sm">
              <User className="h-4 w-4 mr-3" />
              Edit Profile
            </Button>
            <Button variant="ghost" className="w-full justify-start" size="sm">
              <BookOpen className="h-4 w-4 mr-3" />
              My Courses
            </Button>
            <Button variant="ghost" className="w-full justify-start" size="sm">
              <Trophy className="h-4 w-4 mr-3" />
              Achievements
            </Button>
            <Button variant="ghost" className="w-full justify-start" size="sm">
              <Bell className="h-4 w-4 mr-3" />
              Notifications
            </Button>
            <Button variant="ghost" className="w-full justify-start" size="sm">
              <CreditCard className="h-4 w-4 mr-3" />
              Billing
            </Button>
            <Button variant="ghost" className="w-full justify-start" size="sm">
              <Settings className="h-4 w-4 mr-3" />
              Settings
            </Button>
            <Button variant="ghost" className="w-full justify-start" size="sm">
              <HelpCircle className="h-4 w-4 mr-3" />
              Help & Support
            </Button>
          </nav>
        </div>

        <Separator />

        {/* Account Actions */}
        <div className="p-4 mt-auto">
          <Button variant="outline" className="w-full mb-2" size="sm">
            Upgrade to Pro
          </Button>
          <Button variant="ghost" className="w-full justify-start text-destructive hover:text-destructive hover:bg-destructive/10" size="sm">
            <LogOut className="h-4 w-4 mr-3" />
            Sign Out
          </Button>
        </div>
      </div>
    </>
  );
};

export default ProfileSidebar;