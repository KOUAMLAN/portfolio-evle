import{d as s,h as p,u as e,P as l}from"./index-gYvxFQ5c.js";import{m as i}from"./motion-shim-DsfZsBoA.js";const g=["Devis","Audit du site","Création de site","Boutique en ligne","Formation","Référencement","Sécurité","Maintenance","Rappel téléphonique"],b=()=>{const[o,r]=s("Devis"),[t,d]=s(!1);return p(()=>{const n=new URLSearchParams(window.location.search).get("besoin");n==="audit"&&r("Audit du site"),n==="rappel"&&r("Rappel téléphonique"),n==="devis"&&r("Devis")},[]),e("form",{id:"devis",onSubmit:n=>{n.preventDefault();const a=new FormData(n.currentTarget),m=[`Besoin : ${String(a.get("besoin")||"")}`,`Nom : ${String(a.get("nom")||"")}`,`E-mail : ${String(a.get("email")||"")}`,`Téléphone : ${String(a.get("telephone")||"")}`,`Activité : ${String(a.get("activite")||"")}`,"",String(a.get("message")||"")],c=encodeURIComponent(`EVLE-DEV — ${String(a.get("besoin")||"Devis")}`),u=encodeURIComponent(m.join(`
`));window.location.href=`mailto:${l.email}?subject=${c}&body=${u}`,d(!0)},className:"mt-10 text-left bg-white border border-gray-200 rounded-2xl p-5 sm:p-8 shadow-sm max-w-xl mx-auto",children:[e("h3",{className:"text-xl font-heading font-bold text-secondary mb-2",children:"Formulaire de devis"}),e("p",{className:"text-sm text-gray-600 mb-6",children:["Décrivez le site. Le message part vers ",l.email,". Pour un rappel, indiquez votre numéro."]}),e("div",{className:"grid gap-4",children:[e("label",{className:"grid gap-1 text-sm font-semibold text-secondary",children:["Besoin",e("select",{name:"besoin",value:o,onChange:n=>r(n.target.value),className:"font-normal border border-gray-300 rounded-lg px-3 py-2",children:g.map(n=>e("option",{children:n},n))})]}),e("label",{className:"grid gap-1 text-sm font-semibold text-secondary",children:["Nom",e("input",{name:"nom",required:!0,autoComplete:"name",className:"font-normal border border-gray-300 rounded-lg px-3 py-2"})]}),e("label",{className:"grid gap-1 text-sm font-semibold text-secondary",children:["E-mail",e("input",{name:"email",type:"email",required:!0,autoComplete:"email",className:"font-normal border border-gray-300 rounded-lg px-3 py-2"})]}),e("label",{className:"grid gap-1 text-sm font-semibold text-secondary",children:["Téléphone",e("input",{name:"telephone",type:"tel",autoComplete:"tel",className:"font-normal border border-gray-300 rounded-lg px-3 py-2"})]}),e("label",{className:"grid gap-1 text-sm font-semibold text-secondary",children:["Activité",e("input",{name:"activite",required:!0,className:"font-normal border border-gray-300 rounded-lg px-3 py-2"})]}),e("label",{className:"grid gap-1 text-sm font-semibold text-secondary",children:["Message",e("textarea",{name:"message",required:!0,rows:5,className:"font-normal border border-gray-300 rounded-lg px-3 py-2"})]}),e("button",{type:"submit",className:"px-5 py-3 rounded-full bg-primary text-white font-semibold",children:"Envoyer la demande"}),t&&e("p",{className:"text-sm text-gray-600",children:"Votre logiciel de messagerie va s’ouvrir avec le message prêt à envoyer."})]})]})},f=()=>{const o=l.email?.trim()||"",r=o?`mailto:${o}`:"#";return e("section",{id:"contact",className:`
        py-24
        bg-[#f7f7f8]
        text-secondary
        relative
        overflow-hidden
      `,children:[e(i.div,{animate:{rotate:360},transition:{duration:50,repeat:1/0,ease:"linear"},className:`
          absolute
          top-0
          left-0
          w-64
          h-64
          bg-primary/10
          rounded-full
          blur-3xl
          -translate-x-1/2
          -translate-y-1/2
        `}),e(i.div,{animate:{rotate:-360},transition:{duration:60,repeat:1/0,ease:"linear"},className:`
          absolute
          bottom-0
          right-0
          w-96
          h-96
          bg-accent/10
          rounded-full
          blur-3xl
          translate-x-1/2
          translate-y-1/2
        `}),e("div",{className:`
          max-w-4xl
          mx-auto
          px-4
          sm:px-6
          lg:px-8

          text-center

          relative
          z-10
        `,children:[e(i.h2,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.2},className:`
            text-3xl
            font-heading
            font-bold
            mb-8
          `,children:"Demander un devis"}),e(i.p,{initial:{opacity:0},whileInView:{opacity:1},viewport:{once:!0,amount:.2},transition:{delay:.2},className:`
            text-gray-600
            mb-12
            max-w-2xl
            mx-auto

            text-lg
            leading-relaxed
          `,children:"Décrivez votre activité et l'objectif du site : appels, devis, réservations, inscriptions ou ventes. EVLE-DEV étudie le projet et vous répond avec une proposition adaptée."}),e(i.div,{initial:{opacity:0,scale:.9},whileInView:{opacity:1,scale:1},viewport:{once:!0,amount:.2},transition:{delay:.4},className:`
            flex
            justify-center
            gap-6
            sm:gap-8
            mb-12
          `,children:l.socials.map(t=>e("a",{href:t.url,target:"_blank",rel:"noopener noreferrer",className:`
                p-4

                bg-white
                text-secondary
                border
                border-gray-200

                rounded-full

                hover:bg-primary

                transition-all

                duration-300

                hover:-translate-y-1

                hover:shadow-lg

                focus:outline-none

                focus:ring-2

                focus:ring-white
              `,"aria-label":`Me suivre sur ${t.name}`,children:e(t.icon,{size:24,className:"text-secondary"})},t.name))}),e(i.a,{whileHover:{scale:1.05},whileTap:{scale:.95},href:r,onClick:t=>{o||(t.preventDefault(),alert("Veuillez configurer votre adresse email dans constants.ts"))},className:`
            inline-flex

            items-center

            justify-center


            px-8

            py-4


            bg-primary


            text-white


            font-bold


            rounded-lg


            hover:bg-blue-600


            transition-all


            shadow-lg


            hover:shadow-primary/50


            text-lg


            focus:outline-none


            focus:ring-2


            focus:ring-white
          `,children:"Écrire pour un devis"}),e(b,{})]})]})};export{f as default};
//# sourceMappingURL=Contact-Dqa8di5Z.js.map
