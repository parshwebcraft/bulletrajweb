export type Bike = {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  price: number;
  engine_cc: number;
  power: string;
  torque: string;
  top_speed: string;
  hero_image: string;
  gallery: string[];
  description: string;
  featured?: boolean;
};

export type LeadState = {
  success: boolean;
  message: string;
};
