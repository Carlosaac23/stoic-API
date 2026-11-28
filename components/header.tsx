import Image from 'next/image';

export default function Header() {
  return (
    <header className='mb-20'>
      <div className='flex items-center justify-between'>
        <Image
          src='/images/stoic-api-logo.svg'
          width={45}
          height={45}
          alt='Stoic API official logo'
        />

        <h1 className='my-6 text-center text-3xl font-bold 3xl:my-12'>
          Stoic API
        </h1>
      </div>
    </header>
  );
}
