import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Trash2, Plus, Minus, ShoppingBag, Home } from "lucide-react";

export default function CartPage() {
  const { items, removeItem, updateQuantity, total, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-[calc(100vh-200px)] flex items-center justify-center px-4">
        <div className="text-center">
          <ShoppingBag className="w-24 h-24 text-muted-foreground mx-auto mb-6 opacity-50" />
          <h1 className="text-3xl font-bold text-foreground mb-3">
            Votre Panier est Vide
          </h1>
          <p className="text-lg text-muted-foreground mb-8">
            Commencez vos achats pour ajouter des articles à votre panier
          </p>
          <Link to="/">
            <Button
              size="lg"
              className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              <Home className="w-5 h-5" />
              Continuer vos Achats
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Panier d'Achat
          </h1>
          <p className="text-muted-foreground">
            {items.length} {items.length === 1 ? "article" : "articles"} dans
            votre panier
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-slate-900 rounded-xl shadow-md overflow-hidden">
              {items.map((item, index) => (
                <div
                  key={`${item.id}-${item.size}`}
                  className={`p-6 flex gap-6 items-start ${
                    index !== items.length - 1
                      ? "border-b border-border dark:border-slate-700"
                      : ""
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 object-cover rounded-lg"
                  />

                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-foreground mb-1">
                      {item.name}
                    </h3>
                    <p className="text-sm text-primary font-semibold mb-2">
                      Taille: {item.size}
                    </p>
                    <p className="text-sm text-muted-foreground mb-4">
                      {item.description}
                    </p>
                    <div className="text-lg font-bold text-primary">
                      {(item.price * item.quantity).toFixed(2)} MAD
                    </div>
                  </div>

                  <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-2 bg-muted rounded-lg p-2">
                      <button
                        onClick={() =>
                          updateQuantity(
                            `${item.id}-${item.size}`,
                            Math.max(1, item.quantity - 1),
                          )
                        }
                        className="p-1 hover:bg-background rounded transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-8 text-center font-semibold">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(
                            `${item.id}-${item.size}`,
                            item.quantity + 1,
                          )
                        }
                        className="p-1 hover:bg-background rounded transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(`${item.id}-${item.size}`)}
                      className="p-2 hover:bg-destructive/10 rounded-lg transition-colors text-destructive"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex gap-4">
              <Link to="/" className="flex-1">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full border-2 border-muted-foreground hover:bg-muted"
                >
                  Continuer vos Achats
                </Button>
              </Link>
              <Button
                variant="ghost"
                size="lg"
                onClick={clearCart}
                className="text-destructive hover:bg-destructive/10"
              >
                Vider le Panier
              </Button>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-slate-900 rounded-xl shadow-md p-8 sticky top-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">
                Résumé de la Commande
              </h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-muted-foreground">
                  <span>Sous-total</span>
                  <span>{total.toFixed(2)} MAD</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Livraison</span>
                  <span className="text-green-600 font-semibold">Gratuite</span>
                </div>
              </div>

              <div className="border-t border-border dark:border-slate-700 pt-4 mb-6">
                <div className="flex justify-between text-xl font-bold text-foreground">
                  <span>Total</span>
                  <span className="text-primary">{total.toFixed(2)} MAD</span>
                </div>
              </div>

              <Link to="/checkout" className="w-full">
                <Button
                  size="lg"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground hover:shadow-lg transform hover:scale-105 transition-all duration-300"
                >
                  Aller au Paiement
                </Button>
              </Link>

              <p className="text-xs text-muted-foreground text-center mt-4">
                Paiement sécurisé avec Twilio
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
