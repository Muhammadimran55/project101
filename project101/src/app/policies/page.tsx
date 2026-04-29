export default function PoliciesPage() {
  const policies = [
    "Paris Climate Agreement",
    "United Nations Sustainable Development Goals",
    "Trade agreements and economic sanctions",
    "International human rights conventions",
    "Global health initiatives",
  ]

  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">Global Policies & Agreements</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {policies.map((policy, i) => (
          <div key={i} className="p-6 bg-white border rounded shadow hover:shadow-lg transition">
            <h3 className="font-bold text-xl mb-2">{policy}</h3>
          </div>
        ))}
      </div>
    </div>
  )
}
