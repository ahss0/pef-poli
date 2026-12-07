export const metadata = {
  title: "Pós-Graduação | PEF-USP",
};

const janusUrl = (codare) =>
  `https://uspdigital.usp.br/janus/componente/disciplinasOferecidasInicial.jsf?action=2&codcpg=3&codare=${codare}`;

const areas = [
  { nome: "Engenharia Geotécnica", codare: 3145 },
  { nome: "Engenharia de Estruturas", codare: 3144 },
];

export default function PosGraduacaoPage() {
  return (
    <main>
      <section className="container pos">
        <div className="pos-intro">
          <h1>Disciplinas de Pós-Graduação</h1>
          <p>
            Informações sobre as disciplinas de pós-graduação oferecidas pelo
            Departamento de Engenharia de Estruturas e Geotécnica (PEF) podem
            ser encontradas nos links abaixo, separados por área.
          </p>
        </div>

        <ul className="ensino-links">
          {areas.map((area) => (
            <li key={area.codare}>
              <h2>{area.nome}</h2>
              <a
                href={janusUrl(area.codare)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Disciplinas de ${area.nome} no Janus`}
              >
                Disciplinas ativas
              </a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
