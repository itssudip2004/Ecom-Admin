export default function Stats() {
  const card = "rounded-lg border border-gray-200 p-4";
  const row = "border-b border-gray-100";

  return (
    <section className="mx-auto max-w-4xl space-y-8 p-4">
      <h1 className="text-2xl font-semibold">Store stats</h1>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <div className={card}>
          <p className="text-sm text-gray-600">Total revenue</p>
          <p className="text-2xl font-bold">₹1,24,500</p>
        </div>
        <div className={card}>
          <p className="text-sm text-gray-600">Total orders</p>
          <p className="text-2xl font-bold">186</p>
        </div>
        <div className={card}>
          <p className="text-sm text-gray-600">Customers</p>
          <p className="text-2xl font-bold">121</p>
        </div>
        <div className={card}>
          <p className="text-sm text-gray-600">Total products</p>
          <p className="text-2xl font-bold">42</p>
        </div>
      </div>

      <div className={card}>
        <h2 className="mb-3 text-lg font-medium">Order status</h2>
        <p className="flex justify-between"><span>Delivered</span><span>152</span></p>
        <p className="flex justify-between"><span>Pending</span><span>25</span></p>
        <p className="flex justify-between"><span>Cancelled</span><span>9</span></p>
      </div>

      <div className="overflow-x-auto">
        <h2 className="mb-3 text-lg font-medium">Top selling products</h2>
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-300">
              <th className="py-2">Product</th>
              <th>Sold</th>
              <th>Stock</th>
              <th>Revenue</th>
            </tr>
          </thead>
          <tbody>
            <tr className={row}>
              <td className="py-2">Wireless headphones</td>
              <td>48</td>
              <td>12</td>
              <td>₹47,952</td>
            </tr>
            <tr className={row}>
              <td className="py-2">Smart watch</td>
              <td>31</td>
              <td>8</td>
              <td>₹46,469</td>
            </tr>
            <tr className={row}>
              <td className="py-2">Backpack</td>
              <td>27</td>
              <td>20</td>
              <td>₹21,573</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}