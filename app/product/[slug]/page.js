import Link from "next/link";
import { notFound } from "next/navigation";
import { FEATURED_PRODUCTS, findProduct } from "@/app/data/tantaraData";
import ImagePlaceholder from "@/app/components/tantara/ImagePlaceholder";
import ProductBuyPanel from "@/app/components/tantara/ProductBuyPanel";
import StoreHeader from "@/app/components/tantara/StoreHeader";
import FooterSection from "@/app/components/tantara/FooterSection";
import { MotionReveal } from "@/app/components/tantara/MotionReveal";

export function generateStaticParams() {
  return FEATURED_PRODUCTS.map((product) => ({ slug: product.id }));
}

// Local data only — blocking route is fine, avoids instant-shell validation.
export const instant = false;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = findProduct(slug);
  if (!product) return {};

  return {
    title: `${product.name} — TANTARA`,
    description: product.description,
    openGraph: {
      title: `${product.name} — TANTARA`,
      description: product.description,
      images: [{ url: product.image }],
    },
  };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = findProduct(slug);
  if (!product) notFound();

  const related = FEATURED_PRODUCTS.filter(
    (item) => item.id !== product.id
  ).slice(0, 3);

  return (
    <>
      <StoreHeader />

      <main className="bg-[#EAE2D7] text-[#4A3029]">
        <div className="tantara-container py-8 md:py-12">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 font-sans text-[11px] tracking-[1.2px] text-[#806E60] uppercase"
          >
            <Link href="/" className="transition-colors hover:text-[#A65E43]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href="/#featured"
              className="transition-colors hover:text-[#A65E43]"
            >
              Pieces
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#4A3029]">{product.name}</span>
          </nav>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1.08fr_1fr] lg:gap-16">
            <MotionReveal y={18} className="lg:sticky lg:top-[108px] lg:self-start">
              <div className="group relative aspect-[3/4] w-full overflow-hidden bg-[#E2D7CA]">
                <ImagePlaceholder
                  src={product.image}
                  alt={product.name}
                  label={product.placeholderLabel}
                  tone={product.tone}
                  priority
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  imgClassName="object-top"
                  className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <p className="mt-3 font-sans text-[11px] tracking-[1.2px] text-[#806E60] uppercase">
                {product.placeholderLabel.replace("· 3:4", "")} · Detail study
              </p>
            </MotionReveal>

            <MotionReveal y={18} delay={0.08}>
              <ProductBuyPanel product={product} />
            </MotionReveal>
          </div>

          <section className="mt-20 border-t border-[#4A3029]/12 pt-12 md:mt-24">
            <MotionReveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="tantara-eyebrow text-[#A65E43]">
                  FROM THE SAME ARCHIVE
                </p>
                <h2 className="mt-3 font-display text-[clamp(1.8rem,1.5rem+1.4vw,2.8rem)] font-normal leading-tight">
                  You may also love.
                </h2>
              </div>
              <Link
                href="/#featured"
                className="tantara-link-line font-sans text-[11px] font-medium tracking-[1.5px] uppercase"
              >
                View all pieces →
              </Link>
            </MotionReveal>

            <div className="mt-8 grid grid-cols-2 gap-x-[14px] gap-y-8 md:gap-x-6 lg:grid-cols-3">
              {related.map((item, index) => (
                <MotionReveal key={item.id} delay={index * 0.08} y={20}>
                  <Link href={`/product/${item.id}`} className="group block">
                    <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#E2D7CA]">
                      <ImagePlaceholder
                        src={item.image}
                        alt={item.name}
                        label={item.placeholderLabel}
                        tone={item.tone}
                        sizes="(max-width: 768px) 50vw, 33vw"
                        imgClassName="object-top"
                        className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="mt-3 flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-[19px] font-normal leading-snug">
                        {item.name}
                      </h3>
                      <span className="shrink-0 font-sans text-[12px]">
                        {item.priceFormatted}
                      </span>
                    </div>
                    <p className="mt-0.5 font-sans text-[11px] tracking-[0.3px] text-[#806E60]">
                      {item.fabric}
                    </p>
                  </Link>
                </MotionReveal>
              ))}
            </div>
          </section>
        </div>
      </main>

      <FooterSection />
    </>
  );
}
