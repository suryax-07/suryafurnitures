import type { Product } from '@/data/productData';
import { getCategoryById } from '@/data/productData';

export const COMPANY = {
  name: 'Surya Furnitures',
  tagline: 'Industrial Lockers, Storage Systems & Steel Furniture Manufacturer',
  experience: '15+ Years',
  phone: '+91 98407 58151',
  phoneRaw: '919840758151',
  email: 'suryafurnitures1@gmail.com',
  website: 'suryafurnitures.in',
  domain: 'https://suryafurnitures.in',
  address: 'No. 2, Bharathi Nagar, Urapakkam, Adhanur, Chennai – 603202, Tamil Nadu, India',
  coordinates: { lat: 12.8706, lng: 80.056985 },
  cataloguePath: '/products/SURYA FURNITURES-CATALOGUE.pdf',
};

export function buildWhatsAppMessage(product: Product): string {
  const category = getCategoryById(product.category);
  const lines = [
    `Hello Surya Furnitures,`,
    ``,
    `I would like a quotation for:`,
    ``,
    `Product: ${product.name}`,
    `Category: ${category?.name ?? product.category}`,
    `Material: ${product.material}`,
    `Size: ${product.size}`,
  ];

  if (product.color) lines.push(`Color: ${product.color}`);
  if (product.finish) lines.push(`Finish: ${product.finish}`);

  lines.push(
    ``,
    `Please provide:`,
    `Pricing`,
    `Delivery Details`,
    `Technical Information`,
    ``,
    `Thank You.`
  );

  return encodeURIComponent(lines.join('\n'));
}

export function buildWhatsAppUrl(product: Product): string {
  return `https://wa.me/${COMPANY.phoneRaw}?text=${buildWhatsAppMessage(product)}`;
}

export function buildQuoteWhatsAppUrl(
  items: { product: Product; quantity: number }[],
  requirements: string
): string {
  const lines = [
    `Hello ${COMPANY.name},`,
    '',
    'I would like a quotation for these products:',
    '',
  ];

  items.forEach(({ product, quantity }, index) => {
    const category = getCategoryById(product.category);
    lines.push(
      `${index + 1}. ${product.name}`,
      `   Quantity: ${quantity}`,
      `   Category: ${category?.name ?? product.category}`,
      `   Material: ${product.material}`,
      `   Standard size: ${product.size}`
    );
    if (product.color) lines.push(`   Color: ${product.color}`);
    if (product.finish) lines.push(`   Finish: ${product.finish}`);
    lines.push('');
  });

  if (requirements.trim()) {
    lines.push('Project requirements:', requirements.trim(), '');
  }

  lines.push('Please share suitable options, delivery timelines, and technical details.', '', 'Thank you.');
  return `https://wa.me/${COMPANY.phoneRaw}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildGeneralWhatsAppUrl(): string {
  const msg = encodeURIComponent(
    `Hello Surya Furnitures,\n\nI would like to inquire about your industrial furniture and storage products.\n\nPlease contact me.\n\nThank You.`
  );
  return `https://wa.me/${COMPANY.phoneRaw}?text=${msg}`;
}

export function buildTelUrl(): string {
  return `tel:+${COMPANY.phoneRaw}`;
}

export function buildMailtoUrl(subject?: string): string {
  return `mailto:${COMPANY.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;
}

export function buildProductDatasheet(product: Product): string {
  const category = getCategoryById(product.category);
  const lines = [
    `${product.name}`,
    `${'='.repeat(product.name.length)}`,
    ``,
    `Category: ${category?.name ?? product.category}`,
    `Material: ${product.material}`,
    `Size: ${product.size}`,
  ];
  if (product.color) lines.push(`Color: ${product.color}`);
  if (product.finish) lines.push(`Finish: ${product.finish}`);
  lines.push(`Price: ${product.price}`);
  lines.push('', 'Features:');
  product.features.forEach((f) => lines.push(`  - ${f}`));
  lines.push('', 'Applications:');
  product.applications.forEach((a) => lines.push(`  - ${a}`));
  lines.push('', 'Industries Served:');
  product.industries.forEach((i) => lines.push(`  - ${i}`));
  lines.push('', 'Description:');
  lines.push(product.description);
  lines.push('', `Surya Furnitures`, COMPANY.address, `Phone: ${COMPANY.phone}`, `Email: ${COMPANY.email}`);
  return lines.join('\n');
}

export function downloadDatasheet(product: Product): void {
  const content = buildProductDatasheet(product);
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${product.slug}-datasheet.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
