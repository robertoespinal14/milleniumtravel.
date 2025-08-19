export default function Home() {
  return (
    <>
      <nav className="nav">
        <div className="container" style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'12px 0'}}>
          <div className="logo">
            <img src="/logo-millenium-placeholder.svg" alt="Millenium Travel Tours" width="44" height="44"/>
            <div>
              <h1>MILLENIUM <span className="accent">TRAVEL</span> TOURS</h1>
              <div className="small">Agencia de Viajes & IATA Accredited</div>
            </div>
          </div>
          <div style={{display:'flex',gap:'12px'}}>
            <a className="badge" href="#servicios">Servicios</a>
            <a className="badge" href="#paquetes">Paquetes</a>
            <a className="badge" href="#cotiza">Cotiza</a>
            <a className="btn" href="https://wa.me/50497773479?text=Hola%20Millenium%20Travel%20Tours%2C%20quiero%20cotizar%20un%20viaje">WhatsApp</a>
          </div>
        </div>
      </nav>

      <header className="hero">
        <img src="/hero.jpg" alt="Destinos"/>
        <div className="overlay" />
        <div className="content container">
          <h2 style={{fontSize:'2.6rem',margin:0,fontWeight:900}}>Viaja con expertos. <span style={{color:'var(--accent)'}}>Cotiza y compra</span> con confianza.</h2>
          <p className="small" style={{color:'#fff',opacity:.9,marginTop:8}}>Boletos aéreos, hoteles, autos, cruceros y seguros.</p>
          <div style={{display:'flex',gap:12,marginTop:16}}>
            <a className="btn" href="#cotiza">Cotizar ahora</a>
            <a className="btn secondary" href="https://wa.me/50497773479?text=Hola%20Millenium%20Travel%20Tours%2C%20quiero%20cotizar%20un%20viaje">WhatsApp</a>
          </div>
        </div>
      </header>

      <main className="container" style={{padding:'32px 0'}}>
        <section id="servicios">
          <h3 style={{fontSize:'1.8rem'}}>Servicios</h3>
          <p className="small">Todo para tu viaje, en un solo lugar.</p>
          <div className="grid grid-3" style={{marginTop:16}}>
            <div className="card"><h4>Boletos Aéreos</h4><p className="small">Emisión con Amadeus. Asesoría completa.</p></div>
            <div className="card"><h4>Hoteles</h4><p className="small">Tarifas corporativas y flexibles.</p></div>
            <div className="card"><h4>Renta de Autos</h4><p className="small">Cobertura y asistencia 24/7.</p></div>
            <div className="card"><h4>Cruceros</h4><p className="small">Caribe, Mediterráneo y más.</p></div>
            <div className="card"><h4>Seguros</h4><p className="small">Coberturas médicas y de viaje.</p></div>
            <div className="card"><h4>Eventos & Tours</h4><p className="small">Conciertos y experiencias.</p></div>
          </div>
        </section>

        <section id="paquetes" style={{marginTop:40}}>
          <div style={{display:'flex',alignItems:'flex-end',justifyContent:'space-between'}}>
            <div>
              <h3 style={{fontSize:'1.8rem'}}>Paquetes destacados</h3>
              <p className="small">Europa y Sudamérica listos para ti.</p>
            </div>
          </div>

          <div className="grid grid-3" style={{marginTop:16}}>
            {[
              {name:'Madrid Soñado', code:'MAD', img:'/pack-madrid.jpg', base:999},
              {name:'Buenos Aires & Tango', code:'EZE', img:'/pack-buenosaires.jpg', base:899},
              {name:'Cartagena Dorada', code:'CTG', img:'/pack-cartagena.jpg', base:749}
            ].map((p) => (
              <article className="card" key={p.code}>
                <img src={p.img} alt={p.name} style={{width:'100%',height:160,objectFit:'cover',borderRadius:12}}/>
                <h4 style={{marginTop:12}}>{p.name}</h4>
                <p className="small">Aéreo + hotel + traslados</p>
                <div className="price" data-base={p.base}>${p.base}</div>
                <a className="btn" href={`https://wa.me/50497773479?text=Quiero%20info%20del%20paquete%20${encodeURIComponent(p.name)}`}>Reservar</a>
              </article>
            ))}
          </div>
        </section>

        <section id="cotiza" style={{marginTop:40}}>
          <h3 style={{fontSize:'1.8rem'}}>Cotiza vuelos (demo)</h3>
          <p className="small">Prueba rápida: origen <code>SAP</code>, destino <code>MAD</code>, salida <code>2025-10-13</code>.</p>
          <form id="search" className="card" onSubmit={(e)=>{e.preventDefault();search();}}>
            <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit, minmax(160px, 1fr))', gap:12}}>
              <label>Origen <input id="origin" defaultValue="SAP"/></label>
              <label>Destino <input id="destination" defaultValue="MAD"/></label>
              <label>Fecha salida <input id="date" type="date" defaultValue="2025-10-13"/></label>
              <label>Adultos <input id="adults" type="number" min="1" defaultValue="1"/></label>
            </div>
            <div style={{marginTop:12}}>
              <button className="btn" type="submit">Buscar vuelos</button>
            </div>
          </form>
          <div id="results" style={{marginTop:16}} className="grid grid-3"></div>
        </section>
      </main>

      <footer>
        <div className="container" style={{padding:'20px 0',display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <div className="small">© <span id="year"></span> Millenium Travel Tours.</div>
          <div className="small">ventas@milleniumtravelhn.com • 8804-0142</div>
        </div>
      </footer>

      <script dangerouslySetInnerHTML={{__html:`
        document.getElementById('year').textContent = new Date().getFullYear();
        async function search() {
          const origin = document.getElementById('origin').value.trim();
          const destination = document.getElementById('destination').value.trim();
          const date = document.getElementById('date').value;
          const adults = document.getElementById('adults').value;
          const u = '/api/flight-search?origin=' + origin + '&destination=' + destination + '&date=' + date + '&adults=' + adults;
          const res = await fetch(u);
          const data = await res.json();
          const el = document.getElementById('results');
          el.innerHTML = '';
          data.offers.forEach((o)=>{
            const card = document.createElement('article');
            card.className = 'card';
            card.innerHTML = '<h4>' + o.title + '</h4>' +
              '<div class="small">' + o.summary + '</div>' +
              '<div style="margin-top:8px"><span class="badge">Base: $' + o.prices.base + '</span> ' +
              '<span class="badge">Markup: $' + o.prices.markup + '</span> ' +
              '<span class="badge">Total cliente: $' + o.prices.total + '</span></div>' +
              '<a class="btn" style="margin-top:12px" href="https://wa.me/50497773479?text=Cotizaci%C3%B3n%20' + encodeURIComponent(o.title) + '%20Total:%20$' + o.prices.total + '">Reservar</a>';
            el.appendChild(card);
          });
        }
      `}}/>
    </>
  );
}
