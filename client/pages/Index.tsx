import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";

const PRODUCTS = [
  {
    id: "1",
    name: "Hoodie Blanc C&W Studios",
    price: 249,
    description: "Hoodie premium blanc avec logo C&W Studios. Confort et style réunis.",
    image: "https://cdn.builder.io/api/v1/image/assets%2F11bcdda99c8940bd852374c24fd521cb%2Fbeb697050f1e41df8b3a98607324c173?format=webp&width=800",
    rating: 5.0,
    reviews: 12,
  },
  {
    id: "2",
    name: "Hoodie Noir C&W Studios",
    price: 249,
    description: "Hoodie noir premium avec design exclusif. Qualité supérieure et détails raffinés.",
    image: "https://cdn.builder.io/api/v1/image/assets%2F11bcdda99c8940bd852374c24fd521cb%2F024899ed072d4451ba928e0000cd2b6d?format=webp&width=800",
    rating: 5.0,
    reviews: 15,
  },
];

export default function Index() {
  return (
    <div className="min-h-screen bg-background">
      {/* Products Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">Nos Produits</h2>
            <p className="text-lg text-muted-foreground">
              Collection exclusive C&W Studios
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center">
            <Link to="/cart">
              <Button
                size="lg"
                className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground hover:shadow-lg transform hover:scale-105 transition-all duration-300 text-lg px-8 py-6"
              >
                <ShoppingCart className="w-6 h-6" />
                Voir le Panier
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
