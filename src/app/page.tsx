// On met tout dans ce fichier pour voir le résultat tout de suite !

async function getPortfolio() {
  // Fausses données de test
  return [
    { id: '1', nom: 'Table en chêne massif', image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80', desc: 'Bois local, finition mate.', cat: 'Menuiserie' },
    { id: '2', nom: 'Lampe industrielle', image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=800&q=80', desc: 'Acier brossé et laiton.', cat: 'Métallurgie' }
  ];
}

export default async function PortfolioPage() {
  const projets = await getPortfolio();

  return (
    <div className="bg-white min-h-screen text-slate-900 font-sans">
      <nav className="p-8 flex justify-between items-center max-w-7xl mx-auto border-b border-slate-100">
        <span className="text-xl font-black tracking-tighter uppercase">Atelier Signature</span>
        <span className="text-sm font-medium uppercase tracking-widest cursor-pointer hover:text-amber-600">Contact</span>
      </nav>

      <header className="max-w-4xl mx-auto text-center py-24 px-6">
        <h1 className="text-5xl md:text-7xl font-serif mb-6 italic text-slate-800">L'art du geste.</h1>
        <p className="text-lg text-slate-500 leading-relaxed max-w-2xl mx-auto">
          Créations artisanales uniques façonnées avec passion. Le fruit d'un savoir-faire ancestral allié à un design contemporain.
        </p>
      </header>

      <main className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 pb-32">
        {projets.map((p: any) => (
          <div key={p.id} className="group space-y-4 cursor-pointer">
            <div className="aspect-[4/5] overflow-hidden bg-slate-100 rounded-lg shadow-sm">
              <img src={p.image} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105" alt={p.nom} />
            </div>
            <div className="flex justify-between items-start pt-2">
              <div>
                <h3 className="font-serif text-2xl italic text-slate-800">{p.nom}</h3>
                <p className="text-slate-400 text-sm font-medium mt-1">{p.cat}</p>
              </div>
              <p className="max-w-xs text-right text-sm text-slate-500 leading-snug">{p.desc}</p>
            </div>
          </div>
        ))}
      </main>

      <a href="https://wa.me/33600000000" target="_blank" className="fixed bottom-10 right-10 bg-slate-900 text-white px-8 py-4 rounded-full shadow-2xl hover:bg-amber-600 hover:scale-105 transition-all duration-300 font-bold uppercase text-xs tracking-[0.2em] z-50">
        Demander un devis
      </a>
    </div>
  );
}