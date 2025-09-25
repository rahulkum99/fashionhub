declare module 'lucide-react' {
  import { ComponentType, SVGProps } from 'react';
  
  export interface LucideProps extends SVGProps<SVGSVGElement> {
    size?: string | number;
    color?: string;
    strokeWidth?: string | number;
  }
  
  export const Search: ComponentType<LucideProps>;
  export const ShoppingBag: ComponentType<LucideProps>;
  export const Heart: ComponentType<LucideProps>;
  export const User: ComponentType<LucideProps>;
  export const Menu: ComponentType<LucideProps>;
  export const X: ComponentType<LucideProps>;
  export const ArrowRight: ComponentType<LucideProps>;
  export const Star: ComponentType<LucideProps>;
  export const Eye: ComponentType<LucideProps>;
  export const Facebook: ComponentType<LucideProps>;
  export const Instagram: ComponentType<LucideProps>;
  export const Twitter: ComponentType<LucideProps>;
  export const Youtube: ComponentType<LucideProps>;
  export const Mail: ComponentType<LucideProps>;
  export const Phone: ComponentType<LucideProps>;
  export const MapPin: ComponentType<LucideProps>;
  export const Quote: ComponentType<LucideProps>;
}
