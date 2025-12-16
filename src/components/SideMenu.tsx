import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "./ui/sheet"
import { Separator } from "./ui/separator"
import { Button } from "./ui/button"
import { LogOut, User } from "lucide-react"

interface SideMenuProps {
  open: boolean
  onClose: () => void
  onLogout: () => void
  userName: string
  subscription: {
    tier: string
    remainingQuizzes: number
  }
  onNavigate: (path: string) => void
}

export function SideMenu({
  open,
  onClose,
  onLogout,
  userName,
  subscription,
  onNavigate,
}: SideMenuProps) {
  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent side="left">
        <SheetHeader>
          <SheetTitle>메뉴</SheetTitle>
          <SheetDescription>
            {userName}
          </SheetDescription>
        </SheetHeader>
        
        <div className="mt-6 space-y-4">
          <div className="space-y-2">
            <p className="text-sm font-medium">구독 정보</p>
            <p className="text-sm text-muted-foreground">
              {subscription.tier} 플랜
            </p>
            <p className="text-sm text-muted-foreground">
              남은 퀴즈: {subscription.remainingQuizzes}개
            </p>
          </div>
          
          <Separator />
          
          <Button
            variant="ghost"
            className="w-full justify-start"
            onClick={() => {
              onNavigate("/history")
              onClose()
            }}
          >
            학습 기록
          </Button>
          
          <Separator />
          
          <Button
            variant="ghost"
            className="w-full justify-start"
            onClick={onLogout}
          >
            <LogOut className="mr-2 h-4 w-4" />
            로그아웃
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
