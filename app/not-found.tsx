import { Monogram } from "@/components/brand/Logo";
import { Button } from "@/components/ui/primitives";

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-center bg-ink pt-24">
      <div className="container-x flex flex-col items-center text-center">
        <Monogram className="h-14 w-14 text-gold" title="" />
        <p className="display mt-10 text-[6rem] leading-none md:text-[9rem]">404</p>
        <h1 className="mincho mt-6 text-lg">お探しのページは見つかりませんでした。</h1>
        <p className="mt-4 text-sm text-ivory/70">URL が変更されたか、ページが削除された可能性があります。</p>
        <div className="mt-12">
          <Button href="/" variant="solid">Back to Home</Button>
        </div>
      </div>
    </section>
  );
}
