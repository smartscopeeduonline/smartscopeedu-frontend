export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <section className="text-center py-20 bg-blue-600 text-white">
        <h1 className="text-4xl font-bold">SmartScopeEdu</h1>
        <p className="mt-3 text-lg">
          Learn Smart. Grow Confident. Build Your Future.
        </p>

        <div className="mt-6 flex justify-center gap-4">
          <a
            href="https://youtube.com/@SmartScopeEdu"
            target="_blank"
            className="bg-red-600 px-6 py-3 rounded font-semibold"
          >
            Subscribe on YouTube
          </a>
          <a
            href="/resources"
            className="bg-white text-blue-600 px-6 py-3 rounded font-semibold"
          >
            Download Free Notes
          </a>
        </div>
      </section>

      <section className="py-16 text-center">
        <h2 className="text-2xl font-bold mb-6">What You Will Get</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="bg-white p-6 shadow rounded">English Worksheets</div>
          <div className="bg-white p-6 shadow rounded">Daily Job Updates</div>
          <div className="bg-white p-6 shadow rounded">Internship Alerts</div>
        </div>
      </section>
    </main>
  );
}
