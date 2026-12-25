import{d as g,h as k,u as e,P as l,r as N,g as w}from"./index-Dpdv6R7t.js";import{m as x}from"./motion-shim-CO6IWltf.js";async function E(i,c){const b=new AbortController,y=window.setTimeout(()=>b.abort(),8e3);let r;try{r=await fetch(`https://formsubmit.co/ajax/${l.email}`,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({_subject:i,_template:"table",_captcha:"false",...c}),signal:b.signal})}catch(v){throw v instanceof DOMException&&v.name==="AbortError"?new Error("Le message n’a pas pu partir. Réessayez, ou écrivez à "+l.email+"."):new Error("Le message n’a pas pu partir.")}finally{window.clearTimeout(y)}let u={};try{u=await r.json()}catch{throw new Error("Le message n’a pas pu partir.")}const t=u.success===!0||u.success==="true";if(!r.ok||!t){const v=u.message||"";throw/activat/i.test(v)?new Error(`Le formulaire doit d’abord être activé. Un e-mail a été envoyé à ${l.email}. Ouvrez-le, cliquez sur Activer, puis renvoyez le formulaire.`):new Error(v||"Le message n’a pas pu partir.")}return u.message||""}const h="font-normal border border-gray-300 rounded-lg px-3 py-2 w-full max-w-full box-border text-base";function m(i,c){return i.trim()?"":`${c} est obligatoire.`}const O=({compact:i=!1,showDevis:c=!0,showDiagnostic:b=!0,showCallback:y=!0})=>{const[r,u]=g({}),[t,v]=g({}),[o,I]=g({}),[S,L]=g(""),[q,C]=g(""),[z,D]=g(""),[j,A]=g(!1),[F,T]=g(!1),[V,B]=g(!1);return k(()=>{const d=p=>{p.persisted&&document.querySelectorAll("form.quote-form").forEach(a=>a.reset())};return window.addEventListener("pageshow",d),()=>window.removeEventListener("pageshow",d)},[]),e("div",{className:"mt-10 grid gap-8 w-full max-w-xl mx-auto text-left",children:[c?e("form",{id:"devis",noValidate:!0,className:"quote-form site-card scroll-mt-28",onSubmit:async d=>{d.preventDefault();const p=d.currentTarget,a=new FormData(p),n=String(a.get("email")||"").trim(),s={nom:m(String(a.get("nom")||""),"Le nom"),email:m(n,"L’e-mail"),activite:m(String(a.get("activite")||""),"L’activité"),message:m(String(a.get("message")||""),"Le projet")};if(s.email===""&&!n.includes("@")&&(s.email="Indiquez une adresse e-mail valide."),u(s),!Object.values(s).some(Boolean)){L(""),A(!0);try{await E("EVLE-Création — Demande de devis",{Demande:"devis",Nom:String(a.get("nom")||""),Email:n,Activité:String(a.get("activite")||""),Projet:String(a.get("message")||""),_replyto:n}),p.reset(),N({email:n,kind:"devis"}),w()}catch(f){L(f instanceof Error?f.message:"Le message n’a pas pu partir."),A(!1)}}},children:[e("h3",{className:"text-xl font-heading font-bold text-secondary mb-2",children:i?"Votre message":"Demander un devis"}),e("p",{className:"text-sm text-gray-700 mb-3",children:`Décrivez le projet. Le message part vers ${l.email}.`}),e("div",{className:"grid gap-3",children:[e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"devis-nom",children:"Nom"}),e("input",{id:"devis-nom",name:"nom",required:!0,autoComplete:"name","aria-invalid":!!r.nom,"aria-describedby":r.nom?"devis-nom-erreur":void 0,className:h}),r.nom&&e("p",{id:"devis-nom-erreur",className:"font-normal text-red-700",children:r.nom})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"devis-email",children:"E-mail"}),e("input",{id:"devis-email",name:"email",type:"email",required:!0,autoComplete:"email","aria-invalid":!!r.email,"aria-describedby":r.email?"devis-email-erreur":void 0,className:h}),r.email&&e("p",{id:"devis-email-erreur",className:"font-normal text-red-700",children:r.email})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"devis-activite",children:"Activité"}),e("input",{id:"devis-activite",name:"activite",required:!0,autoComplete:"organization","aria-invalid":!!r.activite,"aria-describedby":r.activite?"devis-activite-erreur":void 0,className:h}),r.activite&&e("p",{id:"devis-activite-erreur",className:"font-normal text-red-700",children:r.activite})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"devis-message",children:"Le projet"}),e("textarea",{id:"devis-message",name:"message",required:!0,rows:3,"aria-invalid":!!r.message,"aria-describedby":r.message?"devis-message-erreur":void 0,className:h}),r.message&&e("p",{id:"devis-message-erreur",className:"font-normal text-red-700",children:r.message})]}),e("button",{type:"submit",disabled:j,className:"btn-anim px-5 py-3 rounded-full bg-primary text-white font-semibold disabled:opacity-70",children:j?"Envoi en cours…":"Envoyer le devis"}),S&&e("p",{className:"text-sm text-red-700",role:"alert",children:S})]})]}):null,b?e("form",{id:c?"audit":"devis",noValidate:!0,className:"quote-form site-card scroll-mt-28",onSubmit:async d=>{d.preventDefault();const p=d.currentTarget,a=new FormData(p),n=String(a.get("email")||"").trim(),s={nom:m(String(a.get("nom")||""),"Le nom"),email:m(n,"L’e-mail"),site:m(String(a.get("site")||""),"L’adresse du site"),probleme:m(String(a.get("probleme")||""),"Ce qu’il faut vérifier")};if(s.email===""&&!n.includes("@")&&(s.email="Indiquez une adresse e-mail valide."),v(s),!Object.values(s).some(Boolean)){C(""),T(!0);try{await E("EVLE-Création — Demande de diagnostic ciblé",{Demande:"diagnostic ciblé",Nom:String(a.get("nom")||""),Email:n,Site:String(a.get("site")||""),Problème:String(a.get("probleme")||""),_replyto:n}),p.reset(),N({email:n,kind:"diagnostic"}),w()}catch(f){C(f instanceof Error?f.message:"Le message n’a pas pu partir."),T(!1)}}},children:[e("h3",{className:"text-xl font-heading font-bold text-secondary mb-2",children:i?"Demander un diagnostic ciblé":"Demander un diagnostic ciblé — 150 € TTC"}),e("p",{className:"text-sm text-gray-700 mb-6",children:i?`Indiquez le site. Le message part vers ${l.email}.`:`Le diagnostic ciblé à 150 € TTC sert à voir pourquoi le site n’attire pas d’appels. Inclus : lecture du parcours, contrôle des accès, des formulaires et du HTTPS, puis liste des corrections et un échange pour présenter les conclusions. Non inclus : les corrections elles-mêmes, la refonte et toute promesse de sécurité absolue. Indiquez le site ci-dessous. Le message part vers ${l.email}.`}),e("div",{className:"grid gap-4",children:[e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"audit-nom",children:"Nom"}),e("input",{id:"audit-nom",name:"nom",required:!0,autoComplete:"name","aria-invalid":!!t.nom,"aria-describedby":t.nom?"audit-nom-erreur":void 0,className:h}),t.nom&&e("p",{id:"audit-nom-erreur",className:"font-normal text-red-700",children:t.nom})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"audit-email",children:"E-mail"}),e("input",{id:"audit-email",name:"email",type:"email",required:!0,autoComplete:"email","aria-invalid":!!t.email,"aria-describedby":t.email?"audit-email-erreur":void 0,className:h}),t.email&&e("p",{id:"audit-email-erreur",className:"font-normal text-red-700",children:t.email})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"audit-site",children:"Adresse du site"}),e("input",{id:"audit-site",name:"site",type:"url",required:!0,placeholder:"https://",autoComplete:"url","aria-invalid":!!t.site,"aria-describedby":t.site?"audit-site-erreur":void 0,className:h}),t.site&&e("p",{id:"audit-site-erreur",className:"font-normal text-red-700",children:t.site})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"audit-probleme",children:"Ce qu’il faut vérifier"}),e("textarea",{id:"audit-probleme",name:"probleme",required:!0,rows:4,"aria-invalid":!!t.probleme,"aria-describedby":t.probleme?"audit-probleme-erreur":void 0,className:h}),t.probleme&&e("p",{id:"audit-probleme-erreur",className:"font-normal text-red-700",children:t.probleme})]}),e("button",{type:"submit",disabled:F,className:"btn-anim px-5 py-3 rounded-full bg-primary text-white font-semibold disabled:opacity-70",children:F?"Envoi en cours…":"Envoyer le diagnostic"}),q&&e("p",{className:"text-sm text-red-700",role:"alert",children:q})]})]}):null,i||!y?null:e("form",{id:"appel",noValidate:!0,className:"quote-form site-card scroll-mt-28 bg-[#1A1A1A] text-white",onSubmit:async d=>{d.preventDefault();const p=d.currentTarget,a=new FormData(p),n=String(a.get("telephone")||"").trim(),s={nom:m(String(a.get("nom")||""),"Le nom"),telephone:m(n,"Le numéro à appeler"),moment:m(String(a.get("moment")||""),"Le moment pour l’appel")};if(I(s),!Object.values(s).some(Boolean)){D(""),B(!0);try{await E("EVLE-Création — Demande d'appel",{Demande:"appel",Nom:String(a.get("nom")||""),Téléphone:n,Moment:String(a.get("moment")||"")}),p.reset(),N({phone:n,kind:"appel"}),w()}catch(f){D(f instanceof Error?f.message:"Le message n’a pas pu partir."),B(!1)}}},children:[e("h3",{className:"text-xl font-heading font-bold mb-2",children:"Appeler"}),e("p",{className:"text-sm text-white mb-6",children:[e("a",{href:l.phoneHref,className:"underline font-semibold",children:"Appelez"}),". Ou laissez le numéro sur lequel vous voulez être rappelé."]}),e("div",{className:"grid gap-4",children:[e("div",{className:"grid gap-1 text-sm font-semibold",children:[e("label",{htmlFor:"appel-nom",children:"Nom"}),e("input",{id:"appel-nom",name:"nom",required:!0,autoComplete:"name","aria-invalid":!!o.nom,"aria-describedby":o.nom?"appel-nom-erreur":void 0,className:"font-normal text-secondary border border-gray-300 rounded-lg px-3 py-2 w-full max-w-full box-border text-base"}),o.nom&&e("p",{id:"appel-nom-erreur",className:"font-normal text-red-200",children:o.nom})]}),e("div",{className:"grid gap-1 text-sm font-semibold",children:[e("label",{htmlFor:"appel-telephone",children:"Numéro à appeler"}),e("input",{id:"appel-telephone",name:"telephone",type:"tel",required:!0,autoComplete:"tel","aria-invalid":!!o.telephone,"aria-describedby":o.telephone?"appel-telephone-erreur":void 0,className:"font-normal text-secondary border border-gray-300 rounded-lg px-3 py-2 w-full max-w-full box-border text-base"}),o.telephone&&e("p",{id:"appel-telephone-erreur",className:"font-normal text-red-200",children:o.telephone})]}),e("div",{className:"grid gap-1 text-sm font-semibold",children:[e("label",{htmlFor:"appel-moment",children:"Moment pour l’appel"}),e("input",{id:"appel-moment",name:"moment",required:!0,placeholder:"Aujourd’hui, en fin de journée","aria-invalid":!!o.moment,"aria-describedby":o.moment?"appel-moment-erreur":void 0,className:"font-normal text-secondary border border-gray-300 rounded-lg px-3 py-2 w-full max-w-full box-border text-base"}),o.moment&&e("p",{id:"appel-moment-erreur",className:"font-normal text-red-200",children:o.moment})]}),e("button",{type:"submit",disabled:V,className:"btn-anim px-5 py-3 rounded-full bg-white text-secondary font-semibold disabled:opacity-70",children:V?"Envoi en cours…":"Demander l’appel"}),z&&e("p",{className:"text-sm text-red-200",role:"alert",children:z})]})]})]})},$=({compact:i=!1,showDevis:c=!0,showDiagnostic:b=!0,showCallback:y=!0})=>{const r=l.email?.trim()||"",u=r?`mailto:${r}`:"#";return e("section",{id:"contact",className:`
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
          `,children:i&&b&&!c?"Demander un diagnostic ciblé":"Contact"}),e(x.p,{initial:{opacity:1},whileInView:{opacity:1},viewport:{once:!0,amount:.2},transition:{delay:.2},className:`
            text-gray-600
            mb-3
            max-w-2xl
            mx-auto

            text-base
            leading-relaxed
          `,children:i?b&&!c?"Indiquez le site à vérifier.":"Décrivez le projet.":"EVLE-Création conçoit des sites internet vitrine et des boutiques en ligne pour les artisans, commerçants, petites entreprises et formateurs. J’interviens aussi pour la reprise et la refonte de sites, la maintenance, le référencement et les diagnostics ciblés de sécurité. Chaque site est pensé pour le mobile et pour faciliter les appels, les demandes de devis, les inscriptions ou les ventes."}),e("p",{className:"text-secondary font-semibold mb-1",children:"EVLE-Création"}),e("p",{className:"text-gray-700 mb-1",children:["Téléphone"," ",e("a",{href:l.phoneHref,className:"text-primary font-semibold",children:l.phone})]}),e("p",{className:"text-gray-700 mb-1",children:["E-mail"," ",e("a",{href:u,className:"text-primary font-semibold",children:r})]}),e("p",{className:"text-gray-700 mb-1",children:["Site"," ",e("a",{href:"https://evle-dev.fr/",className:"text-primary font-semibold",children:"evle-dev.fr"})]}),e("p",{className:"text-gray-700 mb-3",children:[e("a",{href:l.googleMaps,className:"text-primary font-semibold",target:"_blank",rel:"noopener noreferrer",children:"Voir la fiche Google"})," · ",e("a",{href:l.googleMaps,className:"text-primary font-semibold",target:"_blank",rel:"noopener noreferrer",children:"Voir sur Google Maps"})]}),e(x.div,{initial:{opacity:1,scale:.9},whileInView:{opacity:1,scale:1},viewport:{once:!0,amount:.2},transition:{delay:.4},className:`
            flex
            justify-center
            gap-6
            sm:gap-8
            mb-3
          `,children:l.socials.map(t=>e("a",{href:t.url,target:"_blank",rel:"noopener noreferrer",className:`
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
              `,"aria-label":`Me suivre sur ${t.name}`,children:e(t.icon,{size:24,className:"text-secondary"})},t.name))}),i?null:e("div",{className:"flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 mb-4",children:e(x.a,{whileHover:{scale:1.05},whileTap:{scale:.95},href:u,onClick:t=>{r||(t.preventDefault(),alert("Veuillez configurer votre adresse email dans constants.ts"))},className:"btn-anim inline-flex items-center justify-center px-8 py-4 bg-primary text-white font-bold rounded-full hover:bg-[#5b3ad6] transition-all shadow-lg hover:shadow-primary/50 text-lg focus:outline-none focus:ring-2 focus:ring-white",children:"Écrire pour un devis"})}),e(O,{compact:i,showDevis:c,showDiagnostic:b,showCallback:y})]})]})};export{$ as default};
