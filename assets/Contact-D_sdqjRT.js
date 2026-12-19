import{d as m,u as e,P as a}from"./index-CP9NqEef.js";import{m as s}from"./motion-shim-Ddc82vl6.js";function c(i,o,t){const d=encodeURIComponent(o.join(`
`));window.location.href=`mailto:${a.email}?subject=${encodeURIComponent(i)}&body=${d}`,t()}const l="font-normal border border-gray-300 rounded-lg px-3 py-2",g=()=>{const[i,o]=m(!1),[t,d]=m(!1),[u,p]=m(!1);return e("div",{className:"mt-10 grid gap-8 max-w-xl mx-auto text-left",children:[e("form",{id:"devis",className:"scroll-mt-28 bg-white border border-gray-200 rounded-2xl p-5 sm:p-8 shadow-sm",onSubmit:r=>{r.preventDefault();const n=new FormData(r.currentTarget);c("EVLE-Création — Demande de devis",["Demande : devis",`Nom : ${String(n.get("nom")||"")}`,`E-mail : ${String(n.get("email")||"")}`,`Activité : ${String(n.get("activite")||"")}`,"",String(n.get("message")||"")],()=>o(!0))},children:[e("h3",{className:"text-xl font-heading font-bold text-secondary mb-2",children:"Demander un devis"}),e("p",{className:"text-sm text-gray-600 mb-6",children:["Décrivez le site à créer ou à reprendre. Le message part vers ",a.email,"."]}),e("div",{className:"grid gap-4",children:[e("label",{className:"grid gap-1 text-sm font-semibold text-secondary",children:["Nom",e("input",{name:"nom",required:!0,autoComplete:"name",className:l})]}),e("label",{className:"grid gap-1 text-sm font-semibold text-secondary",children:["E-mail",e("input",{name:"email",type:"email",required:!0,autoComplete:"email",className:l})]}),e("label",{className:"grid gap-1 text-sm font-semibold text-secondary",children:["Activité",e("input",{name:"activite",required:!0,className:l})]}),e("label",{className:"grid gap-1 text-sm font-semibold text-secondary",children:["Le projet",e("textarea",{name:"message",required:!0,rows:5,className:l})]}),e("button",{type:"submit",className:"btn-anim px-5 py-3 rounded-full bg-primary text-white font-semibold",children:"Envoyer le devis"}),i&&e("p",{className:"text-sm text-gray-600",children:"Votre messagerie s’ouvre avec la demande de devis."})]})]}),e("form",{id:"audit",className:"scroll-mt-28 bg-white border border-gray-200 rounded-2xl p-5 sm:p-8 shadow-sm",onSubmit:r=>{r.preventDefault();const n=new FormData(r.currentTarget);c("EVLE-Création — Demande d'audit",["Demande : audit",`Nom : ${String(n.get("nom")||"")}`,`E-mail : ${String(n.get("email")||"")}`,`Adresse du site : ${String(n.get("site")||"")}`,"",String(n.get("probleme")||"")],()=>d(!0))},children:[e("h3",{className:"text-xl font-heading font-bold text-secondary mb-2",children:"Demander un audit"}),e("p",{className:"text-sm text-gray-600 mb-6",children:["Indiquez le site à vérifier : fonctionnement, sécurité, mobile et référencement. Le message part vers ",a.email,"."]}),e("div",{className:"grid gap-4",children:[e("label",{className:"grid gap-1 text-sm font-semibold text-secondary",children:["Nom",e("input",{name:"nom",required:!0,autoComplete:"name",className:l})]}),e("label",{className:"grid gap-1 text-sm font-semibold text-secondary",children:["E-mail",e("input",{name:"email",type:"email",required:!0,autoComplete:"email",className:l})]}),e("label",{className:"grid gap-1 text-sm font-semibold text-secondary",children:["Adresse du site",e("input",{name:"site",type:"url",required:!0,placeholder:"https://",className:l})]}),e("label",{className:"grid gap-1 text-sm font-semibold text-secondary",children:["Ce qu’il faut vérifier",e("textarea",{name:"probleme",required:!0,rows:4,className:l})]}),e("button",{type:"submit",className:"btn-anim px-5 py-3 rounded-full bg-primary text-white font-semibold",children:"Envoyer l’audit"}),t&&e("p",{className:"text-sm text-gray-600",children:"Votre messagerie s’ouvre avec la demande d’audit."})]})]}),e("form",{id:"appel",className:"scroll-mt-28 bg-[#1A1A1A] text-white rounded-2xl p-5 sm:p-8 shadow-sm",onSubmit:r=>{r.preventDefault();const n=new FormData(r.currentTarget);c("EVLE-Création — Demande d'appel",["Demande : appel",`Nom : ${String(n.get("nom")||"")}`,`Téléphone à appeler : ${String(n.get("telephone")||"")}`,`Moment : ${String(n.get("moment")||"")}`],()=>p(!0))},children:[e("h3",{className:"text-xl font-heading font-bold mb-2",children:"Appeler"}),e("p",{className:"text-sm text-white/80 mb-6",children:["Appelez le ",e("a",{href:a.phoneHref,className:"underline font-semibold",children:a.phone}),". Ou laissez le numéro sur lequel vous voulez être rappelé."]}),e("div",{className:"grid gap-4",children:[e("label",{className:"grid gap-1 text-sm font-semibold",children:["Nom",e("input",{name:"nom",required:!0,autoComplete:"name",className:"font-normal text-secondary border border-gray-300 rounded-lg px-3 py-2"})]}),e("label",{className:"grid gap-1 text-sm font-semibold",children:["Numéro à appeler",e("input",{name:"telephone",type:"tel",required:!0,autoComplete:"tel",className:"font-normal text-secondary border border-gray-300 rounded-lg px-3 py-2"})]}),e("label",{className:"grid gap-1 text-sm font-semibold",children:["Moment pour l’appel",e("input",{name:"moment",required:!0,placeholder:"Aujourd’hui, en fin de journée",className:"font-normal text-secondary border border-gray-300 rounded-lg px-3 py-2"})]}),e("button",{type:"submit",className:"btn-anim px-5 py-3 rounded-full bg-white text-secondary font-semibold",children:"Demander l’appel"}),u&&e("p",{className:"text-sm text-white/80",children:"Votre messagerie s’ouvre avec la demande d’appel."})]})]})]})},x=()=>{const i=a.email?.trim()||"",o=i?`mailto:${i}`:"#";return e("section",{id:"contact",className:`
        py-24
        bg-[#f7f7f8]
        text-secondary
        relative
        overflow-hidden
      `,children:[e(s.div,{animate:{rotate:360},transition:{duration:50,repeat:1/0,ease:"linear"},className:`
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
        `}),e(s.div,{animate:{rotate:-360},transition:{duration:60,repeat:1/0,ease:"linear"},className:`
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
        `,children:[e(s.h2,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.2},className:`
            text-3xl
            font-heading
            font-bold
            mb-8
          `,children:"Demander un devis"}),e(s.p,{initial:{opacity:0},whileInView:{opacity:1},viewport:{once:!0,amount:.2},transition:{delay:.2},className:`
            text-gray-600
            mb-12
            max-w-2xl
            mx-auto

            text-lg
            leading-relaxed
          `,children:"Décrivez votre activité et l'objectif du site : appels, devis, réservations, inscriptions ou ventes. EVLE-Création étudie le projet et vous répond avec une proposition adaptée."}),e(s.div,{initial:{opacity:0,scale:.9},whileInView:{opacity:1,scale:1},viewport:{once:!0,amount:.2},transition:{delay:.4},className:`
            flex
            justify-center
            gap-6
            sm:gap-8
            mb-12
          `,children:a.socials.map(t=>e("a",{href:t.url,target:"_blank",rel:"noopener noreferrer",className:`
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
              `,"aria-label":`Me suivre sur ${t.name}`,children:e(t.icon,{size:24,className:"text-secondary"})},t.name))}),e(s.a,{whileHover:{scale:1.05},whileTap:{scale:.95},href:o,onClick:t=>{i||(t.preventDefault(),alert("Veuillez configurer votre adresse email dans constants.ts"))},className:`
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
          `,children:"Écrire pour un devis"}),e("a",{href:a.phoneHref,className:"btn-anim btn-call inline-flex items-center justify-center mt-4 px-8 py-4 bg-secondary text-white font-bold rounded-lg text-lg",children:["Appeler le ",a.phone]}),e(g,{})]})]})};export{x as default};
//# sourceMappingURL=Contact-D_sdqjRT.js.map
