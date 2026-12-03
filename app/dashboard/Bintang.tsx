import { Star } from 'lucide-react';

export default function Bintang({ nilai }: { nilai: number }) {
  return (
    <span className="pn-stars" aria-label={`${nilai} dari 5 bintang`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} size={18} color={n <= nilai ? '#f59e0b' : '#cbd5e1'} fill={n <= nilai ? '#f59e0b' : 'none'} />
      ))}
    </span>
  );
}