import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";
import {
  Phone,
  Mail,
  MapPin,
  Lock,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

const SIZES = ["XS", "S", "M", "L", "XL", "XXL", "3XL", "4XL"];

export default function CheckoutPage() {
  const { items, total, clearCart, removeItem, addItem } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
  });

  if (items.length === 0) {
    return (
      <div className="min-h-[calc(100vh-200px)] flex items-center justify-center px-4">
        <div className="text-center">
          <AlertCircle className="w-24 h-24 text-destructive mx-auto mb-6 opacity-50" />
          <h1 className="text-3xl font-bold text-foreground mb-3">
            Panier Vide
          </h1>
          <p className="text-lg text-muted-foreground mb-8">
            Ajoutez des articles avant de finaliser votre commande
          </p>
          <Link to="/">
            <Button
              size="lg"
              className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              Retour aux Achats
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSizeChange = (item: (typeof items)[0], newSize: string) => {
    if (newSize !== item.size) {
      // Remove old item and add new one with updated size
      removeItem(`${item.id}-${item.size}`);
      addItem({
        id: item.id,
        name: item.name,
        price: item.price,
        image: item.image,
        description: item.description,
        size: newSize,
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer: {
            name: formData.fullName,
            email: formData.email,
            phone: formData.phone,
            address: {
              street: formData.address,
              city: formData.city,
            },
          },
          items: items,
          total: total,
        }),
      });

      if (!response.ok) {
        throw new Error("Order processing failed");
      }

      const data = await response.json();
      setOrderComplete(true);
      clearCart();

      setTimeout(() => {
        navigate("/order-confirmation", { state: { order: data } });
      }, 2000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  if (orderComplete) {
    return (
      <div className="min-h-[calc(100vh-200px)] flex items-center justify-center px-4">
        <div className="text-center animate-fade-in">
          <CheckCircle className="w-24 h-24 text-green-500 mx-auto mb-6" />
          <h1 className="text-3xl font-bold text-foreground mb-3">
            Commande Confirmée!
          </h1>
          <p className="text-lg text-muted-foreground mb-2">
            Merci pour votre achat. Une confirmation WhatsApp sera envoyée à
            votre numéro.
          </p>
          <p className="text-sm text-muted-foreground">
            Redirection vers la page de confirmation...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Paiement</h1>
          <p className="text-muted-foreground">
            Finalisez votre achat de manière s��curisée
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-6">
            {error && (
              <div className="bg-destructive/10 border border-destructive rounded-lg p-4 flex gap-3">
                <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-destructive">Erreur</h3>
                  <p className="text-sm text-destructive/90">{error}</p>
                </div>
              </div>
            )}

            {/* Shipping Information */}
            <div className="bg-white dark:bg-slate-900 rounded-xl shadow-md p-8">
              <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
                <MapPin className="w-6 h-6 text-primary" />
                Informations de Livraison
              </h2>

              <div className="space-y-4">
                <input
                  type="text"
                  name="fullName"
                  placeholder="Nom Complet"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Adresse Email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Numéro de Téléphone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <input
                  type="text"
                  name="address"
                  placeholder="Adresse"
                  value={formData.address}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="city"
                    placeholder="Ville"
                    value={formData.city}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>
            </div>

            {/* WhatsApp Confirmation */}
            <div className="bg-white dark:bg-slate-900 rounded-xl shadow-md p-8">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-green-100">
                    <svg
                      className="h-6 w-6 text-green-600"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M17.507 14.828l-.469-.147c-.188-.059-1.335-.414-1.54-.46-.205-.047-.354-.047-.502.147-.148.194-.573.72-.701.868-.128.148-.257.166-.445.055-.59-.294-1.23-.647-1.756-1.104-.472-.414-.89-.922-1.227-1.487-.087-.165-.009-.3.066-.398.151-.18.334-.468.502-.702.128-.18.064-.334-.032-.468-.096-.133-.502-1.21-.688-1.655-.181-.43-.364-.372-.502-.379-.128-.008-.275-.008-.424-.008-.148 0-.389.055-.594.274-.205.22-.783.764-.783 1.865 0 1.1.803 2.162 .914 2.311.111.148 1.565 2.389 3.793 3.35 2.228.961 2.228.642 2.628.604.4-.038 1.29-.527 1.472-1.035.182-.508.182-.942.127-1.035-.055-.093-.201-.148-.419-.207z" />
                    </svg>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    Confirmation par WhatsApp
                  </h3>
                  <p className="text-sm text-muted-foreground mt-2">
                    Vous recevrez une confirmation de commande et les détails de
                    suivi sur WhatsApp.
                  </p>
                </div>
              </div>
            </div>

            <Button
              type="submit"
              size="lg"
              disabled={loading}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground hover:shadow-lg transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Traitement de la commande..." : "Finaliser l'Achat"}
            </Button>
          </form>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-slate-900 rounded-xl shadow-md p-8 sticky top-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">
                Résumé de la Commande
              </h2>

              <div className="space-y-6 mb-6 max-h-96 overflow-y-auto">
                {items.map((item) => (
                  <div
                    key={`${item.id}-${item.size}`}
                    className="border-b border-border dark:border-slate-700 pb-4 last:border-b-0"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <p className="font-semibold text-foreground">
                          {item.name}
                        </p>
                        <p className="text-muted-foreground text-xs">
                          Qty: {item.quantity}
                        </p>
                      </div>
                      <p className="font-bold text-primary">
                        {(item.price * item.quantity).toFixed(2)} MAD
                      </p>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-foreground mb-2">
                        Taille: {item.size}
                      </label>
                      <div className="grid grid-cols-4 gap-1">
                        {SIZES.map((size) => (
                          <button
                            key={size}
                            onClick={() => handleSizeChange(item, size)}
                            className={`py-1 px-2 text-xs font-semibold rounded transition-all ${
                              item.size === size
                                ? "bg-primary text-primary-foreground border border-primary"
                                : "bg-muted text-foreground border border-border hover:border-primary"
                            }`}
                          >
                            {size}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-border dark:border-slate-700 pt-4 space-y-3">
                <div className="flex justify-between text-muted-foreground">
                  <span>Sous-total</span>
                  <span>{total.toFixed(2)} MAD</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Livraison</span>
                  <span className="text-green-600 font-semibold">Gratuite</span>
                </div>
                <div className="flex justify-between text-xl font-bold text-foreground border-t border-border dark:border-slate-700 pt-3">
                  <span>Total</span>
                  <span className="text-primary">{total.toFixed(2)} MAD</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
