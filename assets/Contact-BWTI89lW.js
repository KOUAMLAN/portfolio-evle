import{d as b,h as k,u as e,P as o,r as N,g as w,e as O}from"./index-C4J52DP5.js";import{m as x}from"./motion-shim-8eT3IWXQ.js";async function E(l,p){const h=new AbortController,y=window.setTimeout(()=>h.abort(),8e3);let r;try{r=await fetch(`https://formsubmit.co/ajax/${o.email}`,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({_subject:l,_template:"table",_captcha:"false",...p}),signal:h.signal})}catch(i){throw i instanceof DOMException&&i.name==="AbortError"?new Error("Le message n’a pas pu partir. Réessayez, ou écrivez à "+o.email+"."):new Error("Le message n’a pas pu partir.")}finally{window.clearTimeout(y)}let s={};try{s=await r.json()}catch{throw new Error("Le message n’a pas pu partir.")}const a=s.success===!0||s.success==="true";if(!r.ok||!a){const i=s.message||"";throw/activat/i.test(i)?new Error(`Le formulaire doit d’abord être activé. Un e-mail a été envoyé à ${o.email}. Ouvrez-le, cliquez sur Activer, puis renvoyez le formulaire.`):new Error(i||"Le message n’a pas pu partir.")}return s.message||""}const v="font-normal border border-gray-300 rounded-lg px-3 py-2 w-full max-w-full box-border text-base";function u(l,p){return l.trim()?"":`${p} est obligatoire.`}const M=({compact:l=!1,showDevis:p=!0,showDiagnostic:h=!0,showCallback:y=!0})=>{const[r,s]=b({}),[a,i]=b({}),[d,I]=b({}),[S,L]=b(""),[q,C]=b(""),[z,j]=b(""),[D,A]=b(!1),[F,T]=b(!1),[B,V]=b(!1);return k(()=>{const c=g=>{g.persisted&&document.querySelectorAll("form.quote-form").forEach(t=>t.reset())};return window.addEventListener("pageshow",c),()=>window.removeEventListener("pageshow",c)},[]),e("div",{className:"mt-10 grid gap-8 w-full max-w-xl mx-auto text-left",children:[p?e("form",{id:"devis",noValidate:!0,className:"quote-form site-card scroll-mt-28",onSubmit:async c=>{c.preventDefault();const g=c.currentTarget,t=new FormData(g),n=String(t.get("email")||"").trim(),m={nom:u(String(t.get("nom")||""),"Le nom"),email:u(n,"L’e-mail"),activite:u(String(t.get("activite")||""),"L’activité"),message:u(String(t.get("message")||""),"Le projet")};if(m.email===""&&!n.includes("@")&&(m.email="Indiquez une adresse e-mail valide."),s(m),!Object.values(m).some(Boolean)){L(""),A(!0);try{await E("EVLE-Création — Demande de devis",{Demande:"devis",Nom:String(t.get("nom")||""),Email:n,Activité:String(t.get("activite")||""),Projet:String(t.get("message")||""),_replyto:n}),g.reset(),N({email:n,kind:"devis"}),w()}catch(f){L(f instanceof Error?f.message:"Le message n’a pas pu partir."),A(!1)}}},children:[e("h3",{className:"text-xl font-heading font-bold text-secondary mb-2",children:l?"Votre message":"Demander un devis"}),e("p",{className:"text-sm text-gray-700 mb-3",children:`Décrivez le projet. Le message part vers ${o.email}.`}),e("div",{className:"grid gap-3",children:[e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"devis-nom",children:"Nom"}),e("input",{id:"devis-nom",name:"nom",required:!0,autoComplete:"name","aria-invalid":!!r.nom,"aria-describedby":r.nom?"devis-nom-erreur":void 0,className:v}),r.nom&&e("p",{id:"devis-nom-erreur",className:"font-normal text-red-700",children:r.nom})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"devis-email",children:"E-mail"}),e("input",{id:"devis-email",name:"email",type:"email",required:!0,autoComplete:"email","aria-invalid":!!r.email,"aria-describedby":r.email?"devis-email-erreur":void 0,className:v}),r.email&&e("p",{id:"devis-email-erreur",className:"font-normal text-red-700",children:r.email})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"devis-activite",children:"Activité"}),e("input",{id:"devis-activite",name:"activite",required:!0,autoComplete:"organization","aria-invalid":!!r.activite,"aria-describedby":r.activite?"devis-activite-erreur":void 0,className:v}),r.activite&&e("p",{id:"devis-activite-erreur",className:"font-normal text-red-700",children:r.activite})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"devis-message",children:"Le projet"}),e("textarea",{id:"devis-message",name:"message",required:!0,rows:3,"aria-invalid":!!r.message,"aria-describedby":r.message?"devis-message-erreur":void 0,className:v}),r.message&&e("p",{id:"devis-message-erreur",className:"font-normal text-red-700",children:r.message})]}),e("button",{type:"submit",disabled:D,className:"btn-anim px-5 py-3 rounded-full bg-primary text-white font-semibold disabled:opacity-70",children:D?"Envoi en cours…":"Envoyer le devis"}),S&&e("p",{className:"text-sm text-red-700",role:"alert",children:S})]})]}):null,h?e("form",{id:p?"audit":"devis",noValidate:!0,className:"quote-form site-card scroll-mt-28",onSubmit:async c=>{c.preventDefault();const g=c.currentTarget,t=new FormData(g),n=String(t.get("email")||"").trim(),m={nom:u(String(t.get("nom")||""),"Le nom"),email:u(n,"L’e-mail"),site:u(String(t.get("site")||""),"L’adresse du site"),probleme:u(String(t.get("probleme")||""),"Ce qu’il faut vérifier")};if(m.email===""&&!n.includes("@")&&(m.email="Indiquez une adresse e-mail valide."),i(m),!Object.values(m).some(Boolean)){C(""),T(!0);try{await E("EVLE-Création — Demande de diagnostic ciblé",{Demande:"diagnostic ciblé",Nom:String(t.get("nom")||""),Email:n,Site:String(t.get("site")||""),Problème:String(t.get("probleme")||""),_replyto:n}),g.reset(),N({email:n,kind:"diagnostic"}),w()}catch(f){C(f instanceof Error?f.message:"Le message n’a pas pu partir."),T(!1)}}},children:[e("h3",{className:"text-xl font-heading font-bold text-secondary mb-2",children:l?"Demander un diagnostic ciblé":"Demander un diagnostic ciblé — 150 € TTC"}),e("p",{className:"text-sm text-gray-700 mb-6",children:l?`Indiquez le site. Le message part vers ${o.email}.`:`Le diagnostic ciblé à 150 € TTC sert à voir pourquoi le site n’attire pas d’appels. Inclus : lecture du parcours, contrôle des accès, des formulaires et du HTTPS, puis liste des corrections et un échange pour présenter les conclusions. Non inclus : les corrections elles-mêmes, la refonte et toute promesse de sécurité absolue. Indiquez le site ci-dessous. Le message part vers ${o.email}.`}),e("div",{className:"grid gap-4",children:[e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"audit-nom",children:"Nom"}),e("input",{id:"audit-nom",name:"nom",required:!0,autoComplete:"name","aria-invalid":!!a.nom,"aria-describedby":a.nom?"audit-nom-erreur":void 0,className:v}),a.nom&&e("p",{id:"audit-nom-erreur",className:"font-normal text-red-700",children:a.nom})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"audit-email",children:"E-mail"}),e("input",{id:"audit-email",name:"email",type:"email",required:!0,autoComplete:"email","aria-invalid":!!a.email,"aria-describedby":a.email?"audit-email-erreur":void 0,className:v}),a.email&&e("p",{id:"audit-email-erreur",className:"font-normal text-red-700",children:a.email})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"audit-site",children:"Adresse du site"}),e("input",{id:"audit-site",name:"site",type:"url",required:!0,placeholder:"https://",autoComplete:"url","aria-invalid":!!a.site,"aria-describedby":a.site?"audit-site-erreur":void 0,className:v}),a.site&&e("p",{id:"audit-site-erreur",className:"font-normal text-red-700",children:a.site})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"audit-probleme",children:"Ce qu’il faut vérifier"}),e("textarea",{id:"audit-probleme",name:"probleme",required:!0,rows:4,"aria-invalid":!!a.probleme,"aria-describedby":a.probleme?"audit-probleme-erreur":void 0,className:v}),a.probleme&&e("p",{id:"audit-probleme-erreur",className:"font-normal text-red-700",children:a.probleme})]}),e("button",{type:"submit",disabled:F,className:"btn-anim px-5 py-3 rounded-full bg-primary text-white font-semibold disabled:opacity-70",children:F?"Envoi en cours…":"Envoyer le diagnostic"}),q&&e("p",{className:"text-sm text-red-700",role:"alert",children:q})]})]}):null,l||!y?null:e("form",{id:"appel",noValidate:!0,className:"quote-form site-card scroll-mt-28 bg-[#1A1A1A] text-white",onSubmit:async c=>{c.preventDefault();const g=c.currentTarget,t=new FormData(g),n=String(t.get("telephone")||"").trim(),m={nom:u(String(t.get("nom")||""),"Le nom"),telephone:u(n,"Le numéro à appeler"),moment:u(String(t.get("moment")||""),"Le moment pour l’appel")};if(I(m),!Object.values(m).some(Boolean)){j(""),V(!0);try{await E("EVLE-Création — Demande d'appel",{Demande:"appel",Nom:String(t.get("nom")||""),Téléphone:n,Moment:String(t.get("moment")||"")}),g.reset(),N({phone:n,kind:"appel"}),w()}catch(f){j(f instanceof Error?f.message:"Le message n’a pas pu partir."),V(!1)}}},children:[e("h3",{className:"text-xl font-heading font-bold mb-2",children:"Appeler"}),e("p",{className:"text-sm text-white mb-6",children:[e("a",{href:o.phoneHref,className:"underline font-semibold",children:"Appelez"}),". Ou laissez le numéro sur lequel vous voulez être rappelé."]}),e("div",{className:"grid gap-4",children:[e("div",{className:"grid gap-1 text-sm font-semibold",children:[e("label",{htmlFor:"appel-nom",children:"Nom"}),e("input",{id:"appel-nom",name:"nom",required:!0,autoComplete:"name","aria-invalid":!!d.nom,"aria-describedby":d.nom?"appel-nom-erreur":void 0,className:"font-normal text-secondary border border-gray-300 rounded-lg px-3 py-2 w-full max-w-full box-border text-base"}),d.nom&&e("p",{id:"appel-nom-erreur",className:"font-normal text-red-200",children:d.nom})]}),e("div",{className:"grid gap-1 text-sm font-semibold",children:[e("label",{htmlFor:"appel-telephone",children:"Numéro à appeler"}),e("input",{id:"appel-telephone",name:"telephone",type:"tel",required:!0,autoComplete:"tel","aria-invalid":!!d.telephone,"aria-describedby":d.telephone?"appel-telephone-erreur":void 0,className:"font-normal text-secondary border border-gray-300 rounded-lg px-3 py-2 w-full max-w-full box-border text-base"}),d.telephone&&e("p",{id:"appel-telephone-erreur",className:"font-normal text-red-200",children:d.telephone})]}),e("div",{className:"grid gap-1 text-sm font-semibold",children:[e("label",{htmlFor:"appel-moment",children:"Moment pour l’appel"}),e("input",{id:"appel-moment",name:"moment",required:!0,placeholder:"Aujourd’hui, en fin de journée","aria-invalid":!!d.moment,"aria-describedby":d.moment?"appel-moment-erreur":void 0,className:"font-normal text-secondary border border-gray-300 rounded-lg px-3 py-2 w-full max-w-full box-border text-base"}),d.moment&&e("p",{id:"appel-moment-erreur",className:"font-normal text-red-200",children:d.moment})]}),e("button",{type:"submit",disabled:B,className:"btn-anim px-5 py-3 rounded-full bg-white text-secondary font-semibold disabled:opacity-70",children:B?"Envoi en cours…":"Demander l’appel"}),z&&e("p",{className:"text-sm text-red-200",role:"alert",children:z})]})]})]})},P=({compact:l=!1,showDevis:p=!0,showDiagnostic:h=!0,showCallback:y=!0,showDetails:r=!0})=>{const s=o.email?.trim()||"",a=s?`mailto:${s}`:"#";return e("section",{id:"contact",className:`
        py-4
        bg-[#f7f7f8]
        text-secondary
        relative
        overflow-hidden
      `,children:[e(x.div,{animate:{rotate:360},transition:{duration:50,repeat:1/0,ease:"linear"},className:`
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
        `}),e(x.div,{animate:{rotate:-360},transition:{duration:60,repeat:1/0,ease:"linear"},className:`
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
          w-full
          box-border

          text-center

          relative
          z-10
        `,children:[e(x.h2,{initial:{opacity:1,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.2},className:`
            text-2xl
            sm:text-3xl
            font-heading
            font-bold
            mb-2
          `,children:l&&h&&!p?"Demander un diagnostic ciblé":"Contact"}),e(x.p,{initial:{opacity:1},whileInView:{opacity:1},viewport:{once:!0,amount:.2},transition:{delay:.2},className:`
            text-gray-600
            mb-3
            max-w-2xl
            mx-auto

            text-base
            leading-relaxed
          `,children:l&&h&&!p?"Indiquez le site à vérifier.":"Décrivez le projet."}),r?e(O,{children:[e("p",{className:"text-secondary font-semibold mb-1",children:"EVLE-Création"}),e("p",{className:"text-gray-700 mb-1",children:["Téléphone"," ",e("a",{href:o.phoneHref,className:"text-primary font-semibold",children:o.phone})]}),e("p",{className:"text-gray-700 mb-1",children:["E-mail"," ",e("a",{href:a,className:"text-primary font-semibold",children:s})]}),e("p",{className:"text-gray-700 mb-1",children:["Site"," ",e("a",{href:"https://evle-dev.fr/",className:"text-primary font-semibold",children:"evle-dev.fr"})]}),e("p",{className:"text-gray-700 mb-3",children:[e("a",{href:o.googleMaps,className:"text-primary font-semibold",target:"_blank",rel:"noopener noreferrer",children:"Voir la fiche Google"})," · ",e("a",{href:o.googleMaps,className:"text-primary font-semibold",target:"_blank",rel:"noopener noreferrer",children:"Voir sur Google Maps"})]})]}):null,r?e(x.div,{initial:{opacity:1,scale:.9},whileInView:{opacity:1,scale:1},viewport:{once:!0,amount:.2},transition:{delay:.4},className:`
            flex
            justify-center
            gap-6
            sm:gap-8
            mb-3
          `,children:o.socials.map(i=>e("a",{href:i.url,target:"_blank",rel:"noopener noreferrer",className:`
                p-2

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
              `,"aria-label":`Me suivre sur ${i.name}`,children:e(i.icon,{size:24,className:"text-secondary"})},i.name))}):null,l?null:e("div",{className:"flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 mb-4",children:e(x.a,{whileHover:{scale:1.05},whileTap:{scale:.95},href:a,onClick:i=>{s||(i.preventDefault(),alert("Veuillez configurer votre adresse email dans constants.ts"))},className:"btn-anim inline-flex items-center justify-center px-8 py-4 bg-primary text-white font-bold rounded-full hover:bg-[#5b3ad6] transition-all shadow-lg hover:shadow-primary/50 text-lg focus:outline-none focus:ring-2 focus:ring-white",children:"Écrire pour un devis"})}),e(M,{compact:l,showDevis:p,showDiagnostic:h,showCallback:y})]})]})};export{P as default};
