export default function PolitiqueConfidentialite() {
  const sections = [
    {
      title: '1. Responsable du traitement',
      content: (
        <>
          <p>Les données personnelles collectées sur le site <strong>www.onlyclik.com</strong> sont traitées par <strong>Only Cloz</strong> (nom commercial OnlyClik), EURL au capital de 1 000 €, RCS Tours 130 043 474, 310 route de la Lande, 37460 Genillé, représentée par Paul Lelievre, gérant.</p>
          <p className="mt-4">Contact pour toute question sur vos données : <a className="font-medium hover:text-primary" href="mailto:contact@onlyclik.com">contact@onlyclik.com</a></p>
        </>
      ),
    },
    {
      title: '2. Données collectées',
      content: (
        <>
          <p>Nous collectons uniquement les données que vous nous transmettez via le formulaire de contact ou par email :</p>
          <ul className="mt-3 list-disc space-y-1 pl-5"><li>Nom et prénom</li><li>Adresse email</li><li>Numéro de téléphone</li><li>Nom de l’entreprise</li><li>Contenu de votre message</li></ul>
          <p className="mt-4">Nous collectons aussi des données de navigation (pages consultées, type d’appareil, adresse IP) via des cookies, uniquement avec votre accord pour les cookies non essentiels.</p>
        </>
      ),
    },
    {
      title: '3. Pourquoi nous utilisons vos données',
      content: (
        <ul className="list-disc space-y-2 pl-5">
          <li>Répondre à votre demande et vous recontacter : base légale, votre consentement et les mesures précontractuelles prises à votre demande.</li>
          <li>Établir un devis et exécuter nos prestations : base légale, l’exécution du contrat.</li>
          <li>Mesurer l’audience du site et l’améliorer : base légale, votre consentement.</li>
          <li>Respecter nos obligations comptables et fiscales : base légale, l’obligation légale.</li>
        </ul>
      ),
    },
    {
      title: '4. Qui a accès à vos données',
      content: (
        <>
          <p>Vos données sont réservées à Only Cloz et à ses équipes. Elles ne sont jamais vendues ni louées. Elles peuvent être transmises uniquement aux prestataires techniques nécessaires au fonctionnement du site et de nos services :</p>
          <ul className="mt-3 list-disc space-y-1 pl-5"><li>OVH SAS, hébergeur du site (Roubaix, France)</li><li>Nos outils de gestion de la relation client et de téléphonie</li></ul>
        </>
      ),
    },
    {
      title: '5. Durée de conservation',
      content: (
        <ul className="list-disc space-y-1 pl-5">
          <li>Demandes de contact et prospects : 3 ans à compter du dernier échange.</li>
          <li>Clients : durée de la relation commerciale, puis 3 ans.</li>
          <li>Factures et pièces comptables : 10 ans.</li>
          <li>Cookies : 13 mois maximum.</li>
        </ul>
      ),
    },
    {
      title: '6. Sécurité',
      content: <p>Nous mettons en place des mesures techniques et organisationnelles pour protéger vos données : accès limité aux seules personnes qui en ont besoin, mots de passe robustes, hébergement sécurisé.</p>,
    },
    {
      title: '7. Vos droits',
      content: (
        <>
          <p>Conformément au RGPD et à la loi Informatique et Libertés, vous disposez des droits suivants :</p>
          <ul className="mt-3 list-disc space-y-1 pl-5"><li>Droit d’accès à vos données</li><li>Droit de rectification</li><li>Droit à l’effacement</li><li>Droit d’opposition et de limitation du traitement</li><li>Droit à la portabilité</li><li>Droit de retirer votre consentement à tout moment</li></ul>
          <p className="mt-4">Pour exercer ces droits, écrivez à <a className="font-medium hover:text-primary" href="mailto:contact@onlyclik.com">contact@onlyclik.com</a> en précisant votre demande. Nous répondons sous un mois maximum.</p>
          <p className="mt-4">Si vous estimez que vos droits ne sont pas respectés, vous pouvez déposer une réclamation auprès de la CNIL : <a className="font-medium hover:text-primary" href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">www.cnil.fr</a>, 3 place de Fontenoy, TSA 80715, 75334 Paris Cedex 07.</p>
        </>
      ),
    },
    {
      title: '8. Cookies',
      content: (
        <>
          <p>Conformément aux exigences européennes et à la réglementation applicable en France, les traceurs sont distingués selon leur finalité :</p>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li><strong>Cookies strictement nécessaires :</strong> ils permettent au site de fonctionner correctement et ne nécessitent pas de consentement préalable.</li>
            <li><strong>Cookies facultatifs :</strong> mesure d’audience, statistiques ou amélioration des fonctionnalités. Ils sont bloqués jusqu’à votre consentement libre, spécifique, éclairé et univoque.</li>
          </ul>
          <p className="mt-4">Lors de votre première visite, un bandeau vous permet d’accepter tous les cookies ou de les refuser. Vous pouvez également rouvrir vos préférences à tout moment depuis le lien « Cookies » visible en bas de page.</p>
          <p className="mt-4">Pour les cookies soumis à consentement, vous pouvez retirer votre accord à tout moment, avec effet pour l’avenir, sans incidence sur les traitements déjà réalisés. Vous pouvez également supprimer les cookies ou les bloquer depuis les paramètres de votre navigateur.</p>
          <p className="mt-4">Le consentement est conservé pendant une durée limitée conformément aux recommandations applicables. Le délai maximal indiqué pour les cookies non essentiels est de 13 mois. À l’issue de cette période, votre consentement pourra vous être de nouveau demandé.</p>
        </>
      ),
    },
    {
      title: '9. Modification de la politique',
      content: <><p>Cette politique peut être mise à jour. La version en vigueur est celle publiée sur le site.</p><p className="mt-4 font-medium">Dernière mise à jour : 7 décembre 2026.</p></>,
    },
  ]

  return (
    <main>
      <section className="container-page py-16 sm:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Protection des données</p>
        <h1 className="mt-4 font-display text-[clamp(2.3rem,5.5vw,3.75rem)] leading-[1.05]">Politique de confidentialité et RGPD</h1>
        <p className="mt-5 text-base text-foreground/65">www.onlyclik.com</p>

        <div className="mt-10 space-y-5">
          {sections.map((section) => (
            <section key={section.title} className="rounded-3xl border border-border bg-card p-6 sm:p-8">
              <h2 className="font-display text-2xl leading-tight">{section.title}</h2>
              <div className="mt-4 text-sm leading-7 text-foreground/75 sm:text-base">{section.content}</div>
            </section>
          ))}
        </div>
      </section>
    </main>
  )
}
