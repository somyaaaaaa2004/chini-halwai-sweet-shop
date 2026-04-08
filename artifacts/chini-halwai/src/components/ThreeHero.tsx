import { useEffect, useRef } from 'react';

interface FloatingSweet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  type: 'ladoo' | 'barfi' | 'kaju';
  color: string;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
}

const sweetColors = [
  '#f6b93b', '#e55039', '#C9A84C', '#f1a1a8', '#a29bfe',
  '#fd79a8', '#fdcb6e', '#e17055', '#74b9ff', '#55efc4'
];

export function ThreeHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const sweetsRef = useRef<FloatingSweet[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const types: ('ladoo' | 'barfi' | 'kaju')[] = ['ladoo', 'barfi', 'kaju'];
    sweetsRef.current = Array.from({ length: 22 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
      size: Math.random() * 30 + 15,
      type: types[Math.floor(Math.random() * 3)],
      color: sweetColors[Math.floor(Math.random() * sweetColors.length)],
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.02,
      opacity: Math.random() * 0.35 + 0.15,
    }));

    const drawLadoo = (ctx: CanvasRenderingContext2D, s: FloatingSweet) => {
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.rotate(s.rotation);
      ctx.globalAlpha = s.opacity;
      
      const gradient = ctx.createRadialGradient(-s.size * 0.3, -s.size * 0.3, 0, 0, 0, s.size);
      gradient.addColorStop(0, '#fff');
      gradient.addColorStop(0.4, s.color);
      gradient.addColorStop(1, s.color + '88');
      
      ctx.beginPath();
      ctx.arc(0, 0, s.size, 0, Math.PI * 2);
      ctx.fillStyle = gradient;
      ctx.fill();
      ctx.strokeStyle = s.color + 'cc';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
    };

    const drawBarfi = (ctx: CanvasRenderingContext2D, s: FloatingSweet) => {
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.rotate(s.rotation);
      ctx.globalAlpha = s.opacity;
      
      const gradient = ctx.createLinearGradient(-s.size, -s.size * 0.4, s.size, s.size * 0.4);
      gradient.addColorStop(0, '#fff');
      gradient.addColorStop(0.5, s.color);
      gradient.addColorStop(1, s.color + '88');
      
      ctx.beginPath();
      const w = s.size * 1.8;
      const h = s.size * 0.7;
      const r = 4;
      ctx.moveTo(-w/2 + r, -h/2);
      ctx.lineTo(w/2 - r, -h/2);
      ctx.arcTo(w/2, -h/2, w/2, -h/2 + r, r);
      ctx.lineTo(w/2, h/2 - r);
      ctx.arcTo(w/2, h/2, w/2 - r, h/2, r);
      ctx.lineTo(-w/2 + r, h/2);
      ctx.arcTo(-w/2, h/2, -w/2, h/2 - r, r);
      ctx.lineTo(-w/2, -h/2 + r);
      ctx.arcTo(-w/2, -h/2, -w/2 + r, -h/2, r);
      ctx.closePath();
      ctx.fillStyle = gradient;
      ctx.fill();
      ctx.strokeStyle = s.color + 'cc';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
    };

    const drawKaju = (ctx: CanvasRenderingContext2D, s: FloatingSweet) => {
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.rotate(s.rotation);
      ctx.globalAlpha = s.opacity;
      
      const gradient = ctx.createLinearGradient(0, -s.size, 0, s.size);
      gradient.addColorStop(0, '#fff');
      gradient.addColorStop(0.4, s.color);
      gradient.addColorStop(1, s.color + '88');
      
      ctx.beginPath();
      ctx.moveTo(0, -s.size);
      ctx.lineTo(s.size * 0.6, 0);
      ctx.lineTo(0, s.size);
      ctx.lineTo(-s.size * 0.6, 0);
      ctx.closePath();
      ctx.fillStyle = gradient;
      ctx.fill();
      ctx.strokeStyle = s.color + 'cc';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      sweetsRef.current.forEach(s => {
        s.x += s.vx;
        s.y += s.vy;
        s.rotation += s.rotationSpeed;

        if (s.x < -s.size * 2) s.x = canvas.width + s.size;
        if (s.x > canvas.width + s.size * 2) s.x = -s.size;
        if (s.y < -s.size * 2) s.y = canvas.height + s.size;
        if (s.y > canvas.height + s.size * 2) s.y = -s.size;

        if (s.type === 'ladoo') drawLadoo(ctx, s);
        else if (s.type === 'barfi') drawBarfi(ctx, s);
        else drawKaju(ctx, s);
      });

      animRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ pointerEvents: 'none' }}
    />
  );
}
