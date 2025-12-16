import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { Copy } from "lucide-react";
import { toast } from "sonner";

interface ShareDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  quizId: string;
  score: number;
}

export function ShareDialog({ open, onOpenChange, quizId, score }: ShareDialogProps) {
  const quizUrl = `${window.location.origin}/quiz/${quizId}`;
  const shareText = `퀴즈 결과: ${score}점을 받았어요! 🎉`;

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(quizUrl);
      toast.success("URL이 복사되었습니다!");
      onOpenChange(false);
    } catch (err) {
      toast.error("URL 복사에 실패했습니다.");
    }
  };

  const handleKakaoShare = () => {
    // 카카오톡 공유 프로세스:
    // 1. 공유 버튼 클릭 시 카카오톡 앱 실행
    // 2. 친구/채팅방 선택 화면 노출
    // 3. 사용자가 친구 선택
    // 4. 확인/전송 버튼 클릭하여 최종 전송
    
    // 카카오 SDK가 로드되어 있는지 확인
    if (typeof window !== 'undefined' && (window as any).Kakao) {
      const Kakao = (window as any).Kakao;
      
      // 카카오 SDK 초기화 (앱 키는 나중에 설정)
      if (!Kakao.isInitialized()) {
        // 여기에 카카오 앱 키를 설정해야 합니다
        // Kakao.init('YOUR_KAKAO_APP_KEY');
        toast.info("카카오톡 공유를 사용하려면 카카오 앱 키가 필요합니다.");
        return;
      }
      
      // 카카오톡 링크 공유
      Kakao.Link.sendDefault({
        objectType: 'feed',
        content: {
          title: '퀴즈 결과',
          description: shareText,
          imageUrl: '', // 이미지 URL (선택사항)
          link: {
            mobileWebUrl: quizUrl,
            webUrl: quizUrl,
          },
        },
        buttons: [
          {
            title: '퀴즈 보기',
            link: {
              mobileWebUrl: quizUrl,
              webUrl: quizUrl,
            },
          },
        ],
      });
      
      onOpenChange(false);
      return;
    }
    
    // 카카오 SDK가 없거나 모바일인 경우 URL 스킴 사용
    const kakaoTalkUrl = `kakaotalk://sendurl?url=${encodeURIComponent(quizUrl)}&text=${encodeURIComponent(shareText)}`;
    
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    
    if (isMobile) {
      // 모바일: 카카오톡 앱 열기 - 친구 선택 화면이 자동으로 표시됨
      try {
        // 카카오톡 앱 열기
        window.location.href = kakaoTalkUrl;
        
        // 다이얼로그 닫기
        setTimeout(() => {
          onOpenChange(false);
        }, 100);
      } catch (err) {
        toast.error("카카오톡 앱을 열 수 없습니다.");
      }
    } else {
      // 데스크톱: 클립보드에 복사
      navigator.clipboard.writeText(`${shareText}\n${quizUrl}`).then(() => {
        toast.success("링크가 복사되었습니다. 카카오톡 데스크톱 앱에 붙여넣어주세요.");
        onOpenChange(false);
      }).catch(() => {
        toast.error("링크 복사에 실패했습니다.");
      });
    }
  };

  const handleInstagramShare = async () => {
    // 인스타그램 DM으로 보내기
    const instagramText = `${shareText}\n${quizUrl}`;
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    
    if (isMobile) {
      // 모바일: 클립보드에 복사하고 인스타그램 앱 열기 (DM 화면)
      try {
        await navigator.clipboard.writeText(instagramText);
        
        // 인스타그램 앱 열기 - DM 화면으로 이동
        // 인스타그램은 직접 DM URL 스킴이 없으므로 앱을 열고 사용자가 직접 붙여넣도록 함
        window.location.href = "instagram://direct-inbox";
        
        toast.success("링크가 복사되었습니다. 인스타그램 DM에서 붙여넣어주세요.");
      } catch {
        toast.info("인스타그램 앱을 설치해주세요.");
      }
    } else {
      // 데스크톱: 클립보드에 복사
      try {
        await navigator.clipboard.writeText(instagramText);
        toast.success("링크가 복사되었습니다. 인스타그램에 붙여넣어주세요.");
      } catch {
        toast.error("링크 복사에 실패했습니다.");
      }
    }
  };

  // 카카오톡 로고 SVG
  const KakaoLogo = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 3C6.48 3 2 6.13 2 10c0 2.38 1.56 4.47 3.89 5.59L5 21l5.5-3.5c.5.05 1 .08 1.5.08 5.52 0 10-3.13 10-7s-4.48-7-10-7z" fill="#000000" fillOpacity="0.9"/>
      <circle cx="8" cy="10" r="1.5" fill="#000000" fillOpacity="0.9"/>
      <circle cx="12" cy="10" r="1.5" fill="#000000" fillOpacity="0.9"/>
      <circle cx="16" cy="10" r="1.5" fill="#000000" fillOpacity="0.9"/>
    </svg>
  );

  // 인스타그램 로고 SVG
  const InstagramLogo = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" fill="white"/>
    </svg>
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>공유하기</DialogTitle>
          <DialogDescription>
            퀴즈 결과를 공유하세요
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-3 py-4">
          <Button
            variant="outline"
            className="w-full justify-start"
            onClick={handleCopyUrl}
          >
            <Copy className="mr-2 h-4 w-4" />
            URL 복사
          </Button>
          <Button
            className="w-full justify-start bg-[#FEE500] hover:bg-[#FEE500]/90 text-[#000000] border-none"
            onClick={handleKakaoShare}
          >
            <span className="mr-2">
              <KakaoLogo />
            </span>
            카카오톡 공유
          </Button>
          <Button
            className="w-full justify-start bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 hover:from-purple-700 hover:via-pink-700 hover:to-orange-600 text-white border-none"
            onClick={handleInstagramShare}
          >
            <span className="mr-2">
              <InstagramLogo />
            </span>
            인스타그램 공유
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

