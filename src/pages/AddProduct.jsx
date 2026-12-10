
export default function AddProduct() {
    const input =
    "rounded-md border border-gray-300 px-3 py-2 text-base focus:outline-2 focus:outline-blue-600";
  const label = "flex flex-col gap-1 text-sm font-medium";

  return (
    <section className="mx-auto max-w-xl p-4">
      <h1 className="mb-6 text-2xl font-semibold">Add product</h1>

      <form className="grid gap-4 sm:grid-cols-2">
        <label className={`${label} sm:col-span-2`}>
          Product name
          <input name="name" type="text" className={input} />
        </label>

        <label className={`${label} sm:col-span-2`}>
          Category
          <input name="category" type="text" className={input} />
        </label>

        <label className={label}>
          Selling price
          <input name="price" type="number" min="0" className={input} />
        </label>

        <label className={label}>
          Original price
          <input name="originalPrice" type="number" min="0" className={input} />
        </label>

        <label className={`${label} sm:col-span-2`}>
          Product image
          <input name="image" type="file" accept="image/*" className={input} />
        </label>

        <label className="flex items-center gap-2">
          <input name="trending" type="checkbox" className="h-4 w-4" />
          Trending
        </label>

        <label className="flex items-center gap-2">
          <input name="offer" type="checkbox" className="h-4 w-4" />
          Offer
        </label>

        <button
          type="button"
          className="rounded-md bg-blue-600 py-2 font-medium text-white hover:bg-blue-700 sm:col-span-2"
        >
          Add product
        </button>
      </form>
    </section>
  )
}
