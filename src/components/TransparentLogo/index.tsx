import { useEffect, useState } from 'react';
import { removeWhiteBackground } from '@/utils/removeWhiteBackground';

interface TransparentLogoProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
}

const TransparentLogo = ({ src, alt, width, height, className }: TransparentLogoProps) => {
  const [processedSvg, setProcessedSvg] = useState<string>('');

  useEffect(() => {
    const processSvg = async () => {
      try {
        const response = await fetch(src);
        const svgContent = await response.text();
        const processed = removeWhiteBackground(svgContent);
        setProcessedSvg(processed);
      } catch (error) {
        console.error('Lỗi khi xử lý SVG:', error);
      }
    };

    processSvg();
  }, [src]);

  if (!processedSvg) {
    return null;
  }

  return (
    <div
      className={className}
      dangerouslySetInnerHTML={{ __html: processedSvg }}
      style={{ width, height }}
    />
  );
};

export default TransparentLogo; 