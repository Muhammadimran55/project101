export default function LeadersPage() {
  const leaders = [
    "Joe Biden - President of USA",
    "Xi Jinping - President of China",
    "Emmanuel Macron - President of France",
    "Rishi Sunak - Prime Minister of UK",
    "Ursula von der Leyen - President of European Commission",
  ]

  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">World Leaders</h1>
      <ul className="space-y-4">
        {leaders.map((leader, i) => (
          <li key={i} className="p-4 border rounded shadow hover:shadow-lg transition">
            👤 {leader}
          </li>
        ))}
      </ul>
    </div>
  )
}
