import { Link } from "wouter";
import { Instagram, MapPin, Phone, Mail, MessageCircle, ExternalLink } from "lucide-react";
import { SiNaver, SiKakaotalk } from "react-icons/si";
import logoImg from "@assets/image_1771996267910.png";

export function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-white/70 py-20 border-t border-white/5">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand Column */}
          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white p-1.5 rounded-xl shadow-lg">
                <img src={logoImg} alt="디자인위쇼" className="w-full h-full object-contain" />
              </div>
              <span className="font-bold text-2xl text-white tracking-tight">디자인위쇼</span>
            </div>
            <p className="text-base leading-relaxed text-balance">
              비계획적이고 감각적인 공간을 지향하는 인테리어 디자인 그룹, 디자인위쇼입니다. <br />
              당신의 일상이 작품이 되는 공간을 제안합니다.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="#" className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-[#2DB400] hover:text-white transition-all duration-300">
                <SiNaver className="w-5 h-5" />
              </a>
              <a href="#" className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-[#FEE500] hover:text-black transition-all duration-300">
                <SiKakaotalk className="w-6 h-6" />
              </a>
              <a href="#" className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300">
                <MessageCircle className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-xl mb-8">회사소개</h4>
            <ul className="space-y-4 text-base">
              <li><Link href="/services" className="hover:text-primary transition-colors">서비스 안내</Link></li>
              <li><Link href="/projects" className="hover:text-primary transition-colors">시공 사례</Link></li>
              <li><Link href="/estimate" className="hover:text-primary transition-colors">상담 신청</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">제휴 문의</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">고객 지원</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-12">
            <div>
              <h4 className="text-white font-bold text-xl mb-8">회사 정보</h4>
              <ul className="space-y-4 text-base">
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-primary" />
                  <span>대표번호: 010-2482-0678</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-primary" />
                  <span>사무실번호: 051-724-0622</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-primary" />
                  <span>대표메일: wmenc@kakao.com</span>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary shrink-0 mt-1" />
                  <span>회사위치: 부산시 기장군 기장해안로 98<br/>A 219호 (오시리아 스퀘어 2층)</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold text-xl mb-8">사업자 정보</h4>
              <ul className="space-y-4 text-sm text-white/50">
                <li>대표이사: 장기승</li>
                <li></li>
                <li className="pt-4">
                  <div className="w-full h-32 bg-white/5 rounded-2xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-500">
                    <img src="https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&w=600&q=80" alt="지도" className="w-full h-full object-cover opacity-50" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-xs font-bold text-white bg-black/50 px-3 py-1 rounded-full">지도 보기</span>
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-sm">
          <p>© {new Date().getFullYear()} DESIGN WISHOW. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">이용약관</a>
            <a href="#" className="hover:text-white transition-colors">개인정보처리방침</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
