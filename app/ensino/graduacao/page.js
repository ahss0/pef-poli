export const metadata = {
  title: "Graduação | PEF-USP",
};

const JUPITER_URL =
  "https://uspdigital.usp.br/jupiterweb/jupDisciplinaLista?codcg=3&pfxdisval=PEF&tipo=T";

export default function GraduacaoPage() {
  return (
    <main>
      <section className="container grad">
        <div className="grad-intro">
          <h1>Disciplinas de Graduação</h1>
          <p>
            Informações sobre as disciplinas de graduação oferecidas pelo
            Departamento de Engenharia de Estruturas e Geotécnica (PEF) podem
            ser encontradas no link abaixo.
          </p>
        </div>

        <ul className="ensino-links">
          <li>
            <a href={JUPITER_URL} target="_blank" rel="noopener noreferrer">
              Disciplinas ativas
            </a>
          </li>
        </ul>
      </section>
    </main>
  );
}
