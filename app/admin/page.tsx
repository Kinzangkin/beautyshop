import { DollarSign, ShoppingBag, Users, TrendingUp } from "lucide-react";

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-border">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-primary/60 font-medium">Total Revenue</p>
              <h3 className="text-3xl font-serif text-primary mt-2">$24,500</h3>
            </div>
            <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center text-green-600">
              <DollarSign className="w-6 h-6" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm text-green-600">
            <TrendingUp className="w-4 h-4 mr-1" />
            <span>+12.5% from last month</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-border">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-primary/60 font-medium">New Orders</p>
              <h3 className="text-3xl font-serif text-primary mt-2">156</h3>
            </div>
            <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
              <ShoppingBag className="w-6 h-6" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm text-green-600">
            <TrendingUp className="w-4 h-4 mr-1" />
            <span>+8.2% from last month</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-border">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-primary/60 font-medium">Total Customers</p>
              <h3 className="text-3xl font-serif text-primary mt-2">1,240</h3>
            </div>
            <div className="w-12 h-12 rounded-full bg-purple-50 flex items-center justify-center text-purple-600">
              <Users className="w-6 h-6" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm text-green-600">
            <TrendingUp className="w-4 h-4 mr-1" />
            <span>+4.1% from last month</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-border p-6">
        <h3 className="text-xl font-serif text-primary mb-6">Recent Orders</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border">
                <th className="pb-4 font-medium text-primary/60">Order ID</th>
                <th className="pb-4 font-medium text-primary/60">Customer</th>
                <th className="pb-4 font-medium text-primary/60">Date</th>
                <th className="pb-4 font-medium text-primary/60">Amount</th>
                <th className="pb-4 font-medium text-primary/60">Status</th>
              </tr>
            </thead>
            <tbody>
              {[1, 2, 3, 4, 5].map((i) => (
                <tr key={i} className="border-b border-border/50 last:border-0 hover:bg-black/5">
                  <td className="py-4 text-sm font-medium">#ORD-{9000 + i}</td>
                  <td className="py-4 text-sm">Customer Name {i}</td>
                  <td className="py-4 text-sm text-primary/60">Oct {20 + i}, 2023</td>
                  <td className="py-4 text-sm font-medium text-gold">${(i * 45).toFixed(2)}</td>
                  <td className="py-4">
                    <span className="px-3 py-1 text-xs rounded-full bg-green-100 text-green-700 font-medium">Completed</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
