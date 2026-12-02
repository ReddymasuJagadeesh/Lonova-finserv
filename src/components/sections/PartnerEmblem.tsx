import { Building2, Landmark, ShieldCheck } from 'lucide-react';

export function PartnerEmblem({ id }: { id: string }) {
  const Icon = id === 'public-sector-banks' ? Landmark : id === 'private-banks' ? Building2 : ShieldCheck;

  return (
    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-brand-gold/45 bg-gradient-to-br from-brand-ivory via-white to-brand-lavenderSurface shadow-sm">
      <Icon className="h-7 w-7 text-brand-deepLavender" strokeWidth={1.8} aria-hidden="true" />
    </div>
  );
}
