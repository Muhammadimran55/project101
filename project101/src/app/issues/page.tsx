export default function IssuesPage() {
  const issues = [
    "Climate change and environmental policies",
    "Global conflicts and peace treaties",
    "Economic inequality and trade wars",
    "Human rights violations",
    "Migration and refugee crises",
  ]

  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">Global Political Issues</h1>
      <ul className="space-y-4">
        {issues.map((issue, i) => (
          <li key={i} className="p-4 border rounded shadow hover:shadow-lg transition">
            ⚠️ {issue}
          </li>
        ))}
      </ul>
    </div>
  )
}
