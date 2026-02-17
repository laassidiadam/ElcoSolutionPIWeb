import { useTheme } from '../../contexts/ThemeContext';
import { cn } from '../ui/utils';

import LogoColored from '../../../../Assets/Logo_colored.png';
import LogoWhite from '../../../../Assets/Logo_white.png';

type BrandLogoProps = {
  className?: string;
  alt?: string;
};

export function BrandLogo({ className, alt = 'ELC Solutions' }: BrandLogoProps) {
  const { theme } = useTheme();
  const src = theme === 'dark' ? LogoWhite : LogoColored;

  return (
    <img
      src={src}
      alt={alt}
      draggable={false}
      className={cn('select-none', className)}
    />
  );
}

