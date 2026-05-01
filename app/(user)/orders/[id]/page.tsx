import Image from "next/image";
import Link from "next/link";

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div className="container mx-auto px-4 md:px-8 py-12 min-h-[60vh]">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-primary/60 mb-8">
        <Link href="/orders/history" className="hover:text-gold transition-colors">Order History</Link>
        <span>/</span>
        <span className="text-primary">#{id}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Order Items */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-border p-6">
            <h2 className="text-xl font-serif text-primary mb-6">Order Items</h2>
            <div className="space-y-6">
              {[1, 2].map((i) => (
                <div key={i} className="flex gap-4 pb-6 border-b border-border last:border-0 last:pb-0">
                  <div className="w-20 h-20 bg-[#FFF8EE] rounded-xl flex items-center justify-center relative">
                    <Image
                      src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=200&auto=format&fit=crop&q=60"
                      alt="Product"
                      fill
                      className="object-contain p-2 rounded-xl"
                    />
                  </div>
                  <div className="flex-1">
                    <p className="font-serif text-primary">Luminous Moisturizer</p>
                    <p className="text-sm text-primary/60 mt-1">Qty: {i}</p>
                  </div>
                  <p className="font-semibold text-primary">${(48 * i).toFixed(2)}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Upload Bukti Pembayaran */}
          <div className="bg-white rounded-2xl shadow-sm border border-border p-6">
            <h2 className="text-xl font-serif text-primary mb-4">Upload Payment Proof</h2>
            <p className="text-sm text-primary/60 mb-4">
              Transfer to <span className="font-semibold text-primary">BCA 1234-5678-9012</span> a/n LUXE BEAUTÉ
            </p>
            <div className="border-2 border-dashed border-border rounded-xl p-8 text-center cursor-pointer hover:border-gold transition-colors">
              <p className="text-primary/40 text-sm">Click or drag your transfer receipt here</p>
            </div>
            <button className="mt-4 w-full bg-gold text-white py-2.5 rounded-full font-medium hover:bg-gold/90 transition-colors">
              Submit Proof
            </button>
          </div>
        </div>

        {/* Order Summary */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-border p-6">
            <h2 className="text-xl font-serif text-primary mb-4">Order Summary</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-primary/70"><span>Order ID</span><span className="font-medium text-primary">#{id}</span></div>
              <div className="flex justify-between text-primary/70"><span>Date</span><span className="font-medium text-primary">Nov 10, 2023</span></div>
              <div className="flex justify-between text-primary/70"><span>Status</span><span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold">BARU</span></div>
              <div className="flex justify-between text-primary/70"><span>Payment</span><span className="px-2 py-0.5 bg-red-100 text-red-700 rounded-full text-xs font-semibold">PENDING</span></div>
              <div className="pt-3 border-t border-border flex justify-between font-serif text-lg text-primary"><span>Total</span><span>$96.00</span></div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-border p-6">
            <h2 className="text-xl font-serif text-primary mb-4">Shipping Info</h2>
            <div className="text-sm text-primary/70 space-y-1">
              <p className="font-medium text-primary">Customer Name</p>
              <p>Jl. Sudirman No. 1, Jakarta Pusat</p>
              <p>DKI Jakarta, 10220</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
