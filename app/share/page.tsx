"use client";

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000";


export default function SharePage() {
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const payload = {
      title: formData.get("title"),
      description: formData.get("description"),
      category: formData.get("category"),
      condition: formData.get("condition"),
      location: formData.get("location"),
      imageUrl: formData.get("imageUrl") || null,
      postedBy: "You",
    };

    try {
      const res = await fetch(`${API_BASE}/items`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        alert("Something went wrong while sharing the item.");
        return;
      }

      alert("Item shared! Check the home page.");
      e.currentTarget.reset();
    } catch (err) {
      console.error(err);
      alert("Network error while sharing the item.");
    }
  }

  return (
    <main className="min-h-screen">
      <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight mb-2">
        Share an Item
      </h1>
      <p className="text-slate-300 text-sm mb-6">
        Offer something you don&apos;t need anymore so someone else can use it.
      </p>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 bg-slate-900/80 border border-slate-800 rounded-2xl p-4 md:p-6 max-w-xl"
      >
        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-200">
            Title <span className="text-red-400">*</span>
          </label>
            <input
            name="title"
            required
            placeholder="Kids winter jacket, extra rice, ladder..."
            className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white placeholder-slate-400 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
            />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-200">
            Description <span className="text-red-400">*</span>
          </label>
            <textarea
            name="description"
            required
            rows={3}
            placeholder="Condition, how many, any special notes, pickup time..."
            className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white placeholder-slate-400 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 resize-none"
            />
        </div>

        <div className="flex flex-col gap-3 md:flex-row">
          <div className="flex-1 space-y-1">
            <label className="text-xs font-medium text-slate-200">
              Category
            </label>
                <select
                name="category"
                defaultValue="Other"
                className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                >
              <option value="Food">Food</option>
              <option value="Clothes">Clothes</option>
              <option value="Electronics">Electronics</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="flex-1 space-y-1">
            <label className="text-xs font-medium text-slate-200">
              Condition
            </label>
            <select
              name="condition"
              defaultValue="Good"
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
            >
              <option value="New">New</option>
              <option value="Good">Good</option>
              <option value="Used">Used</option>
            </select>
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-200">
            Location <span className="text-red-400">*</span>
          </label>
          <input
            name="location"
            required
            placeholder="City, area (e.g., Leander, TX)"
            className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white placeholder-slate-400 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-200">
            Image URL (optional)
          </label>
          <input
            name="imageUrl"
            placeholder="Paste a photo link for now (we'll add real upload later)"
            className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white placeholder-slate-400 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
         />
          <p className="text-[10px] text-slate-400">
            If you leave this empty, we&apos;ll use a simple default image for now.
          </p>
        </div>

        <button
          type="submit"
          className="rounded-full bg-indigo-500 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-600 transition"
        >
          Share this item
        </button>
      </form>
    </main>
  );
}
