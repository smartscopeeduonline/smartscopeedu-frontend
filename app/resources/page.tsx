export default function Resources() {
  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold mb-4">Free Notes & Worksheets</h1>
      <p className="mb-6">
        Download English grammar notes, handwriting practice sheets,
        communication cheat sheets and more.
      </p>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="p-4 bg-white shadow rounded">Grammar Notes PDF</div>
        <div className="p-4 bg-white shadow rounded">Essay Writing Guide</div>
        <div className="p-4 bg-white shadow rounded">Handwriting Practice</div>
      </div>
    </main>
  );
}
