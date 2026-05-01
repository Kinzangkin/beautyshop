import Link from "next/link";
import { getAdminOrders } from "@/app/actions/orders";
import dayjs from "dayjs";

const statusColors: Record<string, string> = {
  BARU: "bg-blue-100 text-blue-700",
  DIPROSES: "bg-yellow-100 text-yellow-700",
  DIKIRIM: "bg-purple-100 text-purple-700",
  SELESAI: "bg-green-100 text-green-700",
};

const paymentColors: Record<string, string> = {
  PENDING: "bg-red-100 text-red-700",
  DIBAYAR: "bg-green-100 text-green-700",
};

export default async function AdminOrdersPage() {
  const orders = await getAdminOrders();

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-serif text-primary">All Orders</h1>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                <th className="p-4 text-xs font-bold uppercase tracking-widest text-primary/40">Order ID</th>
                <th className="p-4 text-xs font-bold uppercase tracking-widest text-primary/40">Customer</th>
                <th className="p-4 text-xs font-bold uppercase tracking-widest text-primary/40">Total</th>
                <th className="p-4 text-xs font-bold uppercase tracking-widest text-primary/40">Status</th>
                <th className="p-4 text-xs font-bold uppercase tracking-widest text-primary/40">Payment</th>
                <th className="p-4 text-xs font-bold uppercase tracking-widest text-primary/40">Date</th>
                <th className="p-4 text-xs font-bold uppercase tracking-widest text-primary/40 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {orders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-primary/60 text-sm">
                    No orders found.
                  </td>
                </tr>
              ) : (
                orders.map((order: any) => (
                  <tr key={order.id} className="hover:bg-muted/30 transition-colors">
                    <td className="p-4 text-sm font-medium text-primary">#{order.id.slice(0, 8)}</td>
                    <td className="p-4 text-sm text-primary">
                      <div>{order.users?.name}</div>
                      <div className="text-xs text-primary/40">{order.users?.email}</div>
                    </td>
                    <td className="p-4 text-sm font-semibold text-primary">${order.total.toFixed(2)}</td>
                    <td className="p-4 text-xs font-bold">
                      <span className={`px-2 py-1 rounded-full ${statusColors[order.status] || "bg-gray-100"}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="p-4 text-xs font-bold">
                      <span className={`px-2 py-1 rounded-full ${paymentColors[order.payment_status] || "bg-gray-100"}`}>
                        {order.payment_status}
                      </span>
                    </td>
                    <td className="p-4 text-sm text-primary/60">
                      {dayjs(order.created_at).format("DD MMM YYYY, HH:mm")}
                    </td>
                    <td className="p-4 text-right">
                      <Link 
                        href={`/admin/orders/${order.id}`}
                        className="text-xs font-bold text-gold hover:underline"
                      >
                        VIEW DETAILS
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
