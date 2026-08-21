import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

function AdminCoupons() {
  const { token } = useAuth();

  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    code: "",
    discountType: "percentage",
    discountValue: "",
    minimumOrderAmount: "",
    maximumDiscount: "",
    expiryDate: "",
    usageLimit: "",
  });

  // ==========================================
  // FETCH COUPONS
  // ==========================================

  const fetchCoupons = async () => {
    try {
      const response = await fetch(
        "http://https://ecommerce-website-seven-ashen.vercel.app/api/coupons",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (response.ok) {
        setCoupons(data);
      }
    } catch (error) {
      console.error("Fetch coupons error:", error);
    }
  };

  useEffect(() => {
    if (token) {
      fetchCoupons();
    }
  }, [token]);

  // ==========================================
  // INPUT CHANGE
  // ==========================================

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // ==========================================
  // CREATE COUPON
  // ==========================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const response = await fetch(
        "http://https://ecommerce-website-seven-ashen.vercel.app/api/coupons",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            code: form.code,
            discountType: form.discountType,
            discountValue: Number(
              form.discountValue
            ),
            minimumOrderAmount: Number(
              form.minimumOrderAmount || 0
            ),
            maximumDiscount:
              form.maximumDiscount
                ? Number(form.maximumDiscount)
                : null,
            expiryDate: form.expiryDate,
            usageLimit:
              form.usageLimit
                ? Number(form.usageLimit)
                : null,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Failed to create coupon");
        return;
      }

      alert("Coupon created successfully!");

      setForm({
        code: "",
        discountType: "percentage",
        discountValue: "",
        minimumOrderAmount: "",
        maximumDiscount: "",
        expiryDate: "",
        usageLimit: "",
      });

      fetchCoupons();
    } catch (error) {
      console.error("Create coupon error:", error);
      alert("Server error");
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // DELETE COUPON
  // ==========================================

  const deleteCoupon = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this coupon?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `http://https://ecommerce-website-seven-ashen.vercel.app/api/coupons/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Delete failed");
        return;
      }

      fetchCoupons();
    } catch (error) {
      console.error("Delete coupon error:", error);
    }
  };

  return (
    <div className="min-h-screen bg-[#f6f7f5] p-6">
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#173f35]">
            Coupons
          </h1>

          <p className="text-gray-500 mt-1">
            Create and manage discount coupons
          </p>
        </div>

        {/* CREATE COUPON */}

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-8">

          <h2 className="text-xl font-bold mb-6">
            Create New Coupon
          </h2>

          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          >

            {/* CODE */}

            <div>
              <label className="block text-sm font-medium mb-2">
                Coupon Code
              </label>

              <input
                type="text"
                name="code"
                value={form.code}
                onChange={handleChange}
                placeholder="SAVE20"
                className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-[#173f35]"
                required
              />
            </div>

            {/* DISCOUNT TYPE */}

            <div>
              <label className="block text-sm font-medium mb-2">
                Discount Type
              </label>

              <select
                name="discountType"
                value={form.discountType}
                onChange={handleChange}
                className="w-full border rounded-xl px-4 py-3 outline-none"
              >
                <option value="percentage">
                  Percentage
                </option>

                <option value="fixed">
                  Fixed Amount
                </option>
              </select>
            </div>

            {/* DISCOUNT VALUE */}

            <div>
              <label className="block text-sm font-medium mb-2">
                Discount Value
              </label>

              <input
                type="number"
                name="discountValue"
                value={form.discountValue}
                onChange={handleChange}
                placeholder={
                  form.discountType === "percentage"
                    ? "20"
                    : "500"
                }
                className="w-full border rounded-xl px-4 py-3 outline-none"
                required
              />
            </div>

            {/* MINIMUM ORDER */}

            <div>
              <label className="block text-sm font-medium mb-2">
                Minimum Order Amount
              </label>

              <input
                type="number"
                name="minimumOrderAmount"
                value={form.minimumOrderAmount}
                onChange={handleChange}
                placeholder="5000"
                className="w-full border rounded-xl px-4 py-3 outline-none"
              />
            </div>

            {/* MAX DISCOUNT */}

            <div>
              <label className="block text-sm font-medium mb-2">
                Maximum Discount
              </label>

              <input
                type="number"
                name="maximumDiscount"
                value={form.maximumDiscount}
                onChange={handleChange}
                placeholder="1000"
                className="w-full border rounded-xl px-4 py-3 outline-none"
              />
            </div>

            {/* EXPIRY */}

            <div>
              <label className="block text-sm font-medium mb-2">
                Expiry Date
              </label>

              <input
                type="date"
                name="expiryDate"
                value={form.expiryDate}
                onChange={handleChange}
                className="w-full border rounded-xl px-4 py-3 outline-none"
                required
              />
            </div>

            {/* USAGE LIMIT */}

            <div>
              <label className="block text-sm font-medium mb-2">
                Usage Limit
              </label>

              <input
                type="number"
                name="usageLimit"
                value={form.usageLimit}
                onChange={handleChange}
                placeholder="100"
                className="w-full border rounded-xl px-4 py-3 outline-none"
              />
            </div>

            {/* BUTTON */}

            <div className="flex items-end">
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#173f35] text-white rounded-xl px-5 py-3 font-semibold hover:bg-[#245c4d] transition disabled:opacity-50"
              >
                {loading
                  ? "Creating..."
                  : "Create Coupon"}
              </button>
            </div>

          </form>
        </div>

        {/* COUPON LIST */}

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">

          <h2 className="text-xl font-bold mb-6">
            All Coupons
          </h2>

          {coupons.length === 0 ? (
            <p className="text-gray-500">
              No coupons created yet.
            </p>
          ) : (
            <div className="overflow-x-auto">

              <table className="w-full text-left">

                <thead>
                  <tr className="border-b">
                    <th className="py-3">Code</th>
                    <th className="py-3">Discount</th>
                    <th className="py-3">Minimum Order</th>
                    <th className="py-3">Expiry</th>
                    <th className="py-3">Used</th>
                    <th className="py-3">Action</th>
                  </tr>
                </thead>

                <tbody>

                  {coupons.map((coupon) => (
                    <tr
                      key={coupon._id}
                      className="border-b"
                    >

                      <td className="py-4">
                        <span className="font-bold text-[#173f35]">
                          {coupon.code}
                        </span>
                      </td>

                      <td className="py-4">
                        {coupon.discountType ===
                        "percentage"
                          ? `${coupon.discountValue}%`
                          : `PKR ${coupon.discountValue}`}
                      </td>

                      <td className="py-4">
                        PKR{" "}
                        {coupon.minimumOrderAmount}
                      </td>

                      <td className="py-4">
                        {new Date(
                          coupon.expiryDate
                        ).toLocaleDateString()}
                      </td>

                      <td className="py-4">
                        {coupon.usedCount}
                        {coupon.usageLimit !== null
                          ? ` / ${coupon.usageLimit}`
                          : ""}
                      </td>

                      <td className="py-4">
                        <button
                          onClick={() =>
                            deleteCoupon(
                              coupon._id
                            )
                          }
                          className="px-4 py-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100"
                        >
                          Delete
                        </button>
                      </td>

                    </tr>
                  ))}

                </tbody>

              </table>

            </div>
          )}

        </div>

      </div>
    </div>
  );
}

export default AdminCoupons;