import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { VoucherList } from "@/components/voucher-list";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <section className="py-12 md:py-16">
          <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
            <VoucherList />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
