import { Results } from "@/components/main-content";
import FooterBar from "@/components/main-footer";
import HeaderBar from "@/components/main-header";
export default async function MainPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeaderBar />
      <main className="flex-grow">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <Results />
        </div>
      </main>
      <FooterBar />
    </div>
  );
}
