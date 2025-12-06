import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Store() {
  const { t } = useLanguage();
  const products = [
    { id: 1, name: t("product.jersey"), price: "$59.99", image: "/images/merch-bg.jpg", category: t("store.apparel") },
    { id: 2, name: t("product.hoodie"), price: "$79.99", image: "/images/merch-bg.jpg", category: t("store.apparel") },
    { id: 3, name: t("product.mousepad"), price: "$29.99", image: "/images/merch-bg.jpg", category: t("store.accessories") },
    { id: 4, name: t("product.cap"), price: "$24.99", image: "/images/merch-bg.jpg", category: t("store.accessories") },
    { id: 5, name: t("product.sleeve"), price: "$19.99", image: "/images/merch-bg.jpg", category: t("store.accessories") },
    { id: 6, name: t("product.flag"), price: "$14.99", image: "/images/merch-bg.jpg", category: t("store.accessories") },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      <div className="pt-32 pb-12 container">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-white/10 pb-6">
          <div>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-2">
              {t("store.title")} <span className="text-primary">{t("store.title_accent")}</span>
            </h1>
            <p className="text-muted-foreground font-mono">{t("store.subtitle")}</p>
          </div>
          
          <div className="flex gap-4 mt-6 md:mt-0">
            <Button variant="outline" className="border-white/20 text-white hover:border-primary">{t("store.all")}</Button>
            <Button variant="ghost" className="text-muted-foreground hover:text-white">{t("store.apparel")}</Button>
            <Button variant="ghost" className="text-muted-foreground hover:text-white">{t("store.accessories")}</Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className="group bg-card border border-white/5 hover:border-primary/50 transition-all duration-300 overflow-hidden clip-corner-br">
              <div className="aspect-square relative overflow-hidden bg-black/50">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-black/80 text-white text-xs font-mono px-2 py-1">
                  {product.category}
                </div>
                
                {/* Add to cart overlay */}
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Button className="bg-primary text-black hover:bg-white font-bold">
                    {t("store.add_to_cart")}
                  </Button>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-display font-bold text-white group-hover:text-primary transition-colors">
                    {product.name}
                  </h3>
                  <span className="text-lg font-mono font-bold text-white">{product.price}</span>
                </div>
                <p className="text-sm text-muted-foreground">{t("store.merchandise")}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
