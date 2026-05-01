import Link from "next/link";

const statusColors: Record<string, string> = {
  BARU: "bg-blue-100 text-blue-700",
  DIPROSES: "bg-yellow-100 text-yellow-700",
  DIKIRIM: "bg-purple-100 text-purple-700",
  SELESAI: "bg-green-100 text-green-700",
};

export default function OrderHistoryPage() {
  const orders = [
    { id: "ORD-9001", date: "Oct 25, 2023", total: 96, status: "SELESAI", paymentStatus: "DIBAYAR", items: 2 },
    { id: "ORD-9002", date: "Nov 3, 2023", total: 48, status: "DIKIRIM", paymentStatus: "DIBAYAR", items: 1 },
    { id: "ORD-9003", date: "Nov 10, 2023", total: 132, status: "BARU", paymentStatus: "PENDING", items: 3 },
  ];

  return (
    <div className="container mx-auto px-4 md:px-8 py-12 min-h-[60vh]">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl md:text-4xl font-serif text-primary">Order History</h1>
        <Link href="/orders" className="text-gold hover:text-primary transition-colors text-sm font-medium">Active Orders</Link>
      </div>

      <div className="space-y-4">
        {orders.map((order) => (
          <Link href={`/orders/${order.id}`} key={order.id}>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-border hover:shadow-md transition-shadow flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer">
              <div>
                <p className="font-semibold text-primary">#{order.id}</p>
                <p className="text-sm text-primary/60 mt-1">{order.date} · {order.items} item(s)</p>
              </div>
              <div className="flex items-center gap-4">
                <span className={`px-3 py-1 text-xs rounded-full font-semibold ${statusColors[order.status]}`}>
                  {order.status}
                </span>
                <span className={`px-3 py-1 text-xs rounded-full font-semibold ${order.paymentStatus === "DIBAYAR" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                  {order.paymentStatus}
                </span>
                <p className="font-serif text-lg text-primary">${order.total.toFixed(2)}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
