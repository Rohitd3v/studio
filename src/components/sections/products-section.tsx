import { Server, Database, Shield } from 'lucide-react';
import ProductCard from '@/components/product-card';
import AnimatedSection from '../animated-section';

const products = [
  {
    icon: Server,
    name: 'Elastic Compute',
    description: 'Scalable virtual servers for any workload.',
    features: [
      'On-demand instances',
      '99.99% uptime SLA',
      'Pay-as-you-go pricing',
      'Global availability',
    ],
    price: '$25',
    pricePeriod: '/mo',
  },
  {
    icon: Database,
    name: 'Managed Databases',
    description: 'Fully managed SQL and NoSQL databases.',
    features: [
      'Automated backups',
      'High availability replicas',
      'Vertical & horizontal scaling',
      'Robust security features',
    ],
    price: '$70',
    pricePeriod: '/mo',
  },
  {
    icon: Shield,
    name: 'Cloud Firewall',
    description: 'Advanced network security for your infrastructure.',
    features: [
      'DDoS protection',
      'Intrusion detection system',
      'Custom rule configuration',
      'Real-time traffic monitoring',
    ],
    price: '$150',
    pricePeriod: '/mo',
  },
];

export default function ProductsSection() {
  return (
    <AnimatedSection id="products" className="w-full bg-secondary">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-primary md:text-4xl">
            Our Top Products
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Discover our suite of cloud solutions designed for performance, reliability, and security.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.name} {...product} />
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
