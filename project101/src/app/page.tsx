export default function HomePage() {
  return (
    <div>
      <section className="h-[500px] flex flex-col items-center justify-center text-center bg-gradient-to-r from-blue-900 to-indigo-700 text-white rounded-lg shadow-xl">
        <h1 className="text-5xl font-extrabold mb-4">Global Politics Awareness</h1>
        <p className="text-lg mb-6">Understanding issues, policies, and leadership worldwide 🌍</p>
        <a href="/issues" className="bg-yellow-400 text-black px-6 py-3 rounded font-bold hover:bg-yellow-300">
          Explore Issues
        </a>
      </section>

      <section className="mt-20 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { title: "Issues", desc: "Explore global political challenges.", link: "/issues" },
          { title: "Policies", desc: "Understand international policies.", link: "/policies" },
          { title: "Leaders", desc: "Know global leaders & their roles.", link: "/leaders" },
          { title: "Contact", desc: "Join discussions and initiatives.", link: "/contact" },
        ].map((item, i) => (
          <div key={i} className="p-6 bg-white border rounded shadow hover:border-blue-700 hover:shadow-lg transition">
            <h3 className="font-bold text-xl mb-2">{item.title}</h3>
            <p className="text-gray-600 mb-4">{item.desc}</p>
            <a href={item.link} className="text-blue-700 font-semibold">Read More →</a>
          </div>
        ))}
      </section>
    </div>
  )
}
