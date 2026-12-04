import HeroSlider from "@/components/HeroSlider";

export const metadata = {
  title: "Home | PEF USP",
};

export default function HomePage() {
  return (
    <>
      {/* Hero e Notícias lado a lado em telas largas; empilhados quando não couberem */}
      <div className="home-top-grid">
        <HeroSlider />

        {/* ===== NOTÍCIAS (LinkedIn Widget) ===== */}
        <section className="section home-news-section" aria-labelledby="noticias-title">
          <div className="container">
            <div className="news-panel">
              <div className="section-head">
                <div>
                  <span className="eyebrow">Fique por dentro</span>
                  <h2 className="section-title" id="noticias-title">
                    Confira as últimas <span>notícias</span> do
                    Depto. de Engenharia de Estruturas e Geotécnica
                  </h2>
                </div>
                <a href="https://www.linkedin.com" target="_blank" rel="noopener" className="link-arrow">
                  Ver perfil no LinkedIn →
                </a>
              </div>
              <iframe
                className="news-iframe"
                src="https://widgets.sociablekit.com/linkedin-profile-posts/iframe/25706836"
                frameBorder="0"
                width="100%"
                height="1000px"
              ></iframe>
            </div>
          </div>
        </section>
      </div>


      {/* ===== CONTATO ===== */}
      <section
        className="section section--alt"
        id="contato"
        aria-labelledby="contato-title">

        <div className="container contact-wrap">
          <div className="contact-info">
            <span className="eyebrow">Contato</span>
            <h3 id="contato-title">
              Departamento de Engenharia de Estruturas e Geotécnica
            </h3>
            <p>Preencha o formulário abaixo ou entre em contato pelos números</p>

            <div className="addr">
              <p>
                <strong>E-mail</strong>
              </p>
              <p>pef@usp.br</p>
            </div>

            <div className="addr">
              <p>
                <strong>Endereço</strong>
              </p>
              <p>Av. Professor Almeida Prado, Travessa 2, Nº 83</p>
              <p>Edifício de Engenharia Civil</p>
              <p>Cidade Universitária, São Paulo-SP</p>
              <p>CEP: 05508-070</p>
            </div>

            <div className="addr">
              <p>
                <strong>Tel:</strong> +55 (11) 3091-5489
              </p>
              <p>+55 (11) 3091-5680</p>
            </div>

            <form className="contact-form" noValidate>
              <input type="text" placeholder="Nome" required aria-required="true" />
              <input type="email" placeholder="Email" required aria-required="true" />
              <textarea placeholder="Mensagem" required aria-required="true"></textarea>
              <button type="submit" className="btn btn--solid">
                Enviar
              </button>
            </form>
          </div>

          <div className="map-wrapper">
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7314.581823833933!2d-46.735055508301194!3d-23.557993130523478!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce561711108d01%3A0x4eb80256f0feffcf!2sEPUSP%20-%20Pr%C3%A9dio%20da%20Engenharia%20Civil%20-%20Edif%C3%ADcio%20Paula%20Souza!5e0!3m2!1spt-BR!2sbr!4v1796413615641!5m2!1spt-BR!2sbr" width="600" height="450" style={{ border: 0 }} allowFullScreen="" loading="lazy" referrerPolicy="strict-origin-when-cross-origin"></iframe>
          </div>
        </div>
      </section>
    </>
  );
}
