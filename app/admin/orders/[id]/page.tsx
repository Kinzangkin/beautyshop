import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getOrderById, updateOrderStatus, confirmPayment } from "@/app/actions/orders";
import { notFound } from "next/navigation";

const statusOptions = ["BARU", "DIPROSES", "DIKIRIM", "SELESAI"];
const statusColors: Record<string, string> = {
  BARU: "bg-blue-100 text-blue-700",
  DIPROSES: "bg-yellow-100 text-yellow-700",
  DIKIRIM: "bg-purple-100 text-purple-700",
  SELESAI: "bg-green-100 text-green-700",
};

export default async function AdminOrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const order = await getOrderById(id);

  if (!order) {
    notFound();
  }

  const currentStatus = order.status;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/orders" className="w-8 h-8 flex items-center justify-center rounded-full border border-border hover:bg-muted transition-colors">
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <h1 className="text-2xl font-serif text-primary">Order Detail <span className="text-primary/40 text-lg">#{order.id.slice(0, 8)}</span></h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Items + Payment Proof */}
        <div className="lg:col-span-2 space-y-6">
          {/* Items */}
          <div className="bg-white rounded-2xl shadow-sm border border-border p-6">
            <h2 className="text-xl font-serif text-primary mb-6">Order Items</h2>
            <div className="space-y-4">
              {order.order_items.map((item: any) => {
                const product = Array.isArray(item.products) ? item.products[0] : item.products;
                return (
                  <div key={item.id} className="flex gap-4 items-center pb-4 border-b border-border last:border-0 last:pb-0">
                    <div className="w-16 h-16 bg-[#FFF8EE] rounded-lg relative overflow-hidden shrink-0">
                      <Image 
                        src={product?.image_url || "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=200&auto=format&fit=crop&q=60"} 
                        alt={product?.name || "Product"} 
                        fill 
                        className="object-cover" 
                      />
                    </div>
                    <div className="flex-1">
                      <p className="font-serif text-primary">{product?.name || "Product Unavailable"}</p>
                      <p className="text-sm text-primary/60">Qty: {item.quantity} × ${item.price.toFixed(2)}</p>
                    </div>
                    <p className="font-semibold text-primary">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Payment Proof */}
          <div className="bg-white rounded-2xl shadow-sm border border-border p-6">
            <h2 className="text-xl font-serif text-primary mb-4">Payment Proof</h2>
            {order.payment_proof ? (
              <div className="relative aspect-video rounded-xl overflow-hidden border border-border">
                 <Image src={order.payment_proof} alt="Payment Proof" fill className="object-contain bg-muted" />
              </div>
            ) : (
              <div className="bg-muted rounded-xl aspect-video flex items-center justify-center">
                <p className="text-primary/40 text-sm">No payment proof uploaded yet.</p>
              </div>
            )}
            
            {order.payment_status === "PENDING" && (
              <form action={async () => {
                'use server';
                await confirmPayment(id);
              }}>
                <button type="submit" className="mt-4 w-full bg-green-600 text-white py-2.5 rounded-full font-medium hover:bg-green-700 transition-colors">
                  Confirm Payment
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Right: Summary + Actions */}
        <div className="space-y-6">
          {/* Customer Info */}
          <div className="bg-white rounded-2xl shadow-sm border border-border p-6">
            <h2 className="text-xl font-serif text-primary mb-4">Customer</h2>
            <div className="text-sm space-y-2">
              <p className="font-semibold text-primary">{order.users?.name}</p>
              <p className="text-primary/60">{order.users?.email}</p>
              <p className="text-primary/60 mt-2">{order.shipping_address}</p>
            </div>
          </div>

          {/* Order Summary */}
          <div className="bg-white rounded-2xl shadow-sm border border-border p-6">
            <h2 className="text-xl font-serif text-primary mb-4">Summary</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-primary/60">Payment</span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${order.payment_status === 'DIBAYAR' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                  {order.payment_status}
                </span>
              </div>
              <div className="flex justify-between"><span className="text-primary/60">Shipping</span><span className="font-medium">{order.shipping_type}</span></div>
              <div className="flex justify-between"><span className="text-primary/60">Shipping Cost</span><span className="font-medium">${order.shipping_cost.toFixed(2)}</span></div>
              <div className="pt-3 border-t border-border flex justify-between font-serif text-lg text-primary"><span>Total</span><span>${order.total.toFixed(2)}</span></div>
            </div>
          </div>

          {/* Update Status */}
          <div className="bg-white rounded-2xl shadow-sm border border-border p-6">
            <h2 className="text-xl font-serif text-primary mb-4">Update Status</h2>
            <div className="space-y-2">
              {statusOptions.map((s) => (
                <form key={s} action={async () => {
                  'use server';
                  await updateOrderStatus(id, s);
                }}>
                  <button 
                    type="submit" 
                    className={`w-full py-2 rounded-lg text-sm font-medium border transition-colors ${currentStatus === s ? statusColors[s] + " border-transparent" : "border-border hover:bg-muted"}`}
                  >
                    {s}
                  </button>
                </form>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
