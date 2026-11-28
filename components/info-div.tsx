import { CircleAlert } from 'lucide-react';

type InfoDivProps = {
  text: string;
  className?: string;
};

export default function InfoDiv({ text, className = '' }: InfoDivProps) {
  return (
    <div
      className={`inline-block rounded-md border border-red-400 bg-red-50 px-6 py-4 text-sm text-red-500 ${className}`}
    >
      <div className='flex items-center gap-2'>
        <CircleAlert />
        {text}
      </div>
    </div>
  );
}
