import {
  BadgeCheck, Building2, Bus, Car, CloudRain, CreditCard, Droplets, Flame, Flower2, GraduationCap, HandHeart, House, Landmark, Library, Lightbulb, Map as MapIcon, Plug,
  ReceiptText, Recycle, Shield, Store, Tractor, TrafficCone, Trash2, Trees, Waves, Zap, type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  droplets: Droplets, plug: Plug, zap: Zap, waves: Waves, recycle: Recycle, trash: Trash2, cone: TrafficCone, rain: CloudRain, lightbulb: Lightbulb, card: CreditCard, receipt: ReceiptText,
  hand: HandHeart, house: House, building: Building2, map: MapIcon, store: Store, badge: BadgeCheck, car: Car, flame: Flame, shield: Shield, trees: Trees, flower: Flower2, library: Library,
  hall: Landmark, bus: Bus, tractor: Tractor, education: GraduationCap,
};

export function ServiceIcon({ name, className }: { name: string; className?: string }) {
  const Icon = icons[name] ?? Building2;
  return <Icon aria-hidden strokeWidth={1.5} className={className} />;
}
