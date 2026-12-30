import{d as g,h as O,u as e,b as i,r as N,g as w,S as M}from"./index-DL-IjXOD.js";import{m as y}from"./motion-shim-CvqHVE3O.js";async function E(l,p){const h=new AbortController,x=window.setTimeout(()=>h.abort(),8e3);let r;try{r=await fetch(`https://formsubmit.co/ajax/${i.email}`,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({_subject:l,_template:"table",_captcha:"false",...p}),signal:h.signal})}catch(o){throw o instanceof DOMException&&o.name==="AbortError"?new Error("Le message n’a pas pu partir. Réessayez, ou écrivez à "+i.email+"."):new Error("Le message n’a pas pu partir.")}finally{window.clearTimeout(x)}let m={};try{m=await r.json()}catch{throw new Error("Le message n’a pas pu partir.")}const t=m.success===!0||m.success==="true";if(!r.ok||!t){const o=m.message||"";throw/activat/i.test(o)?new Error(`Le formulaire doit d’abord être activé. Un e-mail a été envoyé à ${i.email}. Ouvrez-le, cliquez sur Activer, puis renvoyez le formulaire.`):new Error(o||"Le message n’a pas pu partir.")}return m.message||""}const v="font-normal border border-gray-300 rounded-lg px-3 py-2 w-full max-w-full box-border text-base";function u(l,p){return l.trim()?"":`${p} est obligatoire.`}const $=({compact:l=!1,showDevis:p=!0,showDiagnostic:h=!0,showCallback:x=!0})=>{const[r,m]=g({}),[t,o]=g({}),[s,V]=g({}),[S,L]=g(""),[q,C]=g(""),[z,D]=g(""),[A,F]=g(!1),[j,T]=g(!1),[B,I]=g(!1);return O(()=>{const c=b=>{b.persisted&&document.querySelectorAll("form.quote-form").forEach(a=>a.reset())};return window.addEventListener("pageshow",c),()=>window.removeEventListener("pageshow",c)},[]),e("div",{className:"mt-10 grid gap-8 w-full max-w-xl mx-auto text-left",children:[p?e("form",{id:"devis",noValidate:!0,className:"quote-form site-card scroll-mt-28",onSubmit:async c=>{c.preventDefault();const b=c.currentTarget,a=new FormData(b),n=String(a.get("email")||"").trim(),d={nom:u(String(a.get("nom")||""),"Le nom"),email:u(n,"L’e-mail"),activite:u(String(a.get("activite")||""),"L’activité"),message:u(String(a.get("message")||""),"Le projet")};if(d.email===""&&!n.includes("@")&&(d.email="Indiquez une adresse e-mail valide."),m(d),!Object.values(d).some(Boolean)){L(""),F(!0);try{await E("EVLE-Création — Demande de devis",{Demande:"devis",Nom:String(a.get("nom")||""),Email:n,Activité:String(a.get("activite")||""),Projet:String(a.get("message")||""),_replyto:n}),b.reset(),N({email:n,kind:"devis"}),w()}catch(f){L(f instanceof Error?f.message:"Le message n’a pas pu partir."),F(!1)}}},children:[e("h3",{className:"text-xl font-heading font-bold text-secondary mb-2",children:"Demander un devis"}),e("p",{className:"text-sm text-gray-700 mb-3",children:`Décrivez le projet. Le message part vers ${i.email}.`}),e("div",{className:"grid gap-3",children:[e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"devis-nom",children:"Nom"}),e("input",{id:"devis-nom",name:"nom",required:!0,autoComplete:"name","aria-invalid":!!r.nom,"aria-describedby":r.nom?"devis-nom-erreur":void 0,className:v}),r.nom&&e("p",{id:"devis-nom-erreur",className:"font-normal text-red-700",children:r.nom})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"devis-email",children:"E-mail"}),e("input",{id:"devis-email",name:"email",type:"email",required:!0,autoComplete:"email","aria-invalid":!!r.email,"aria-describedby":r.email?"devis-email-erreur":void 0,className:v}),r.email&&e("p",{id:"devis-email-erreur",className:"font-normal text-red-700",children:r.email})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"devis-activite",children:"Activité"}),e("input",{id:"devis-activite",name:"activite",required:!0,autoComplete:"organization","aria-invalid":!!r.activite,"aria-describedby":r.activite?"devis-activite-erreur":void 0,className:v}),r.activite&&e("p",{id:"devis-activite-erreur",className:"font-normal text-red-700",children:r.activite})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"devis-message",children:"Le projet"}),e("textarea",{id:"devis-message",name:"message",required:!0,rows:3,"aria-invalid":!!r.message,"aria-describedby":r.message?"devis-message-erreur":void 0,className:v}),r.message&&e("p",{id:"devis-message-erreur",className:"font-normal text-red-700",children:r.message})]}),e("button",{type:"submit",disabled:A,className:"btn-anim px-5 py-3 rounded-full bg-primary text-white font-semibold disabled:opacity-70",children:A?"Envoi en cours…":"Envoyer ma demande de devis"}),S&&e("p",{className:"text-sm text-red-700",role:"alert",children:S})]})]}):null,h?e("form",{id:p?"audit":"devis",noValidate:!0,className:"quote-form site-card scroll-mt-28",onSubmit:async c=>{c.preventDefault();const b=c.currentTarget,a=new FormData(b),n=String(a.get("email")||"").trim(),d={nom:u(String(a.get("nom")||""),"Le nom"),email:u(n,"L’e-mail"),site:u(String(a.get("site")||""),"L’adresse du site"),probleme:u(String(a.get("probleme")||""),"Ce qu’il faut vérifier")};if(d.email===""&&!n.includes("@")&&(d.email="Indiquez une adresse e-mail valide."),o(d),!Object.values(d).some(Boolean)){C(""),T(!0);try{await E("EVLE-Création — Demande de diagnostic ciblé",{Demande:"diagnostic ciblé",Nom:String(a.get("nom")||""),Email:n,Site:String(a.get("site")||""),Problème:String(a.get("probleme")||""),_replyto:n}),b.reset(),N({email:n,kind:"diagnostic"}),w()}catch(f){C(f instanceof Error?f.message:"Le message n’a pas pu partir."),T(!1)}}},children:[e("h3",{className:"text-xl font-heading font-bold text-secondary mb-2",children:l?"Demander un diagnostic ciblé":"Demander un diagnostic ciblé — 150 € TTC"}),e("p",{className:"text-sm text-gray-700 mb-6",children:l?`Indiquez le site. Le message part vers ${i.email}.`:`Le diagnostic ciblé à 150 € TTC sert à voir pourquoi le site n’attire pas d’appels. Inclus : lecture du parcours, contrôle des accès, des formulaires et du HTTPS, puis liste des corrections et un échange pour présenter les conclusions. Non inclus : les corrections elles-mêmes, la refonte et toute promesse de sécurité absolue. Indiquez le site ci-dessous. Le message part vers ${i.email}.`}),e("div",{className:"grid gap-4",children:[e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"audit-nom",children:"Nom"}),e("input",{id:"audit-nom",name:"nom",required:!0,autoComplete:"name","aria-invalid":!!t.nom,"aria-describedby":t.nom?"audit-nom-erreur":void 0,className:v}),t.nom&&e("p",{id:"audit-nom-erreur",className:"font-normal text-red-700",children:t.nom})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"audit-email",children:"E-mail"}),e("input",{id:"audit-email",name:"email",type:"email",required:!0,autoComplete:"email","aria-invalid":!!t.email,"aria-describedby":t.email?"audit-email-erreur":void 0,className:v}),t.email&&e("p",{id:"audit-email-erreur",className:"font-normal text-red-700",children:t.email})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"audit-site",children:"Adresse du site"}),e("input",{id:"audit-site",name:"site",type:"url",required:!0,placeholder:"https://",autoComplete:"url","aria-invalid":!!t.site,"aria-describedby":t.site?"audit-site-erreur":void 0,className:v}),t.site&&e("p",{id:"audit-site-erreur",className:"font-normal text-red-700",children:t.site})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"audit-probleme",children:"Ce qu’il faut vérifier"}),e("textarea",{id:"audit-probleme",name:"probleme",required:!0,rows:4,"aria-invalid":!!t.probleme,"aria-describedby":t.probleme?"audit-probleme-erreur":void 0,className:v}),t.probleme&&e("p",{id:"audit-probleme-erreur",className:"font-normal text-red-700",children:t.probleme})]}),e("button",{type:"submit",disabled:j,className:"btn-anim px-5 py-3 rounded-full bg-primary text-white font-semibold disabled:opacity-70",children:j?"Envoi en cours…":"Envoyer le diagnostic"}),q&&e("p",{className:"text-sm text-red-700",role:"alert",children:q})]})]}):null,l||!x?null:e("form",{id:"appel",noValidate:!0,className:"quote-form site-card scroll-mt-28 bg-[#1A1A1A] text-white",onSubmit:async c=>{c.preventDefault();const b=c.currentTarget,a=new FormData(b),n=String(a.get("telephone")||"").trim(),d={nom:u(String(a.get("nom")||""),"Le nom"),telephone:u(n,"Le numéro à appeler"),moment:u(String(a.get("moment")||""),"Le moment pour l’appel")};if(V(d),!Object.values(d).some(Boolean)){D(""),I(!0);try{await E("EVLE-Création — Demande d'appel",{Demande:"appel",Nom:String(a.get("nom")||""),Téléphone:n,Moment:String(a.get("moment")||"")}),b.reset(),N({phone:n,kind:"appel"}),w()}catch(f){D(f instanceof Error?f.message:"Le message n’a pas pu partir."),I(!1)}}},children:[e("h3",{className:"text-xl font-heading font-bold mb-2",children:"Appeler"}),e("p",{className:"text-sm text-white mb-6",children:[e("a",{href:i.phoneHref,className:"underline font-semibold",children:"Appelez"}),". Ou laissez le numéro sur lequel vous voulez être rappelé."]}),e("div",{className:"grid gap-4",children:[e("div",{className:"grid gap-1 text-sm font-semibold",children:[e("label",{htmlFor:"appel-nom",children:"Nom"}),e("input",{id:"appel-nom",name:"nom",required:!0,autoComplete:"name","aria-invalid":!!s.nom,"aria-describedby":s.nom?"appel-nom-erreur":void 0,className:"font-normal text-secondary border border-gray-300 rounded-lg px-3 py-2 w-full max-w-full box-border text-base"}),s.nom&&e("p",{id:"appel-nom-erreur",className:"font-normal text-red-200",children:s.nom})]}),e("div",{className:"grid gap-1 text-sm font-semibold",children:[e("label",{htmlFor:"appel-telephone",children:"Numéro à appeler"}),e("input",{id:"appel-telephone",name:"telephone",type:"tel",required:!0,autoComplete:"tel","aria-invalid":!!s.telephone,"aria-describedby":s.telephone?"appel-telephone-erreur":void 0,className:"font-normal text-secondary border border-gray-300 rounded-lg px-3 py-2 w-full max-w-full box-border text-base"}),s.telephone&&e("p",{id:"appel-telephone-erreur",className:"font-normal text-red-200",children:s.telephone})]}),e("div",{className:"grid gap-1 text-sm font-semibold",children:[e("label",{htmlFor:"appel-moment",children:"Moment pour l’appel"}),e("input",{id:"appel-moment",name:"moment",required:!0,placeholder:"Aujourd’hui, en fin de journée","aria-invalid":!!s.moment,"aria-describedby":s.moment?"appel-moment-erreur":void 0,className:"font-normal text-secondary border border-gray-300 rounded-lg px-3 py-2 w-full max-w-full box-border text-base"}),s.moment&&e("p",{id:"appel-moment-erreur",className:"font-normal text-red-200",children:s.moment})]}),e("button",{type:"submit",disabled:B,className:"btn-anim px-5 py-3 rounded-full bg-white text-secondary font-semibold disabled:opacity-70",children:B?"Envoi en cours…":"Demander l’appel"}),z&&e("p",{className:"text-sm text-red-200",role:"alert",children:z})]})]})]})},P=({compact:l=!1,showDevis:p=!0,showDiagnostic:h=!0,showCallback:x=!0,showDetails:r=!0})=>{const m=i.email?.trim()||"",t=m?`mailto:${m}`:"#";return e("section",{id:"contact",className:`
        py-4
        bg-[#f7f7f8]
        text-secondary
        relative
        overflow-hidden
      `,children:[e(y.div,{animate:{rotate:360},transition:{duration:50,repeat:1/0,ease:"linear"},className:`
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
        `}),e(y.div,{animate:{rotate:-360},transition:{duration:60,repeat:1/0,ease:"linear"},className:`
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
        `,children:[e(y.h2,{initial:{opacity:1,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.2},className:`
            text-2xl
            sm:text-3xl
            font-heading
            font-bold
            mb-2
          `,children:l&&h&&!p?"Demander un diagnostic ciblé":"Contact"}),e(y.p,{initial:{opacity:1},whileInView:{opacity:1},viewport:{once:!0,amount:.2},transition:{delay:.2},className:`
            text-gray-600
            mb-3
            max-w-2xl
            mx-auto

            text-base
            leading-relaxed
          `,children:l&&h&&!p?"Indiquez le site à vérifier.":"Décrivez le projet."}),r?e(M,{children:[e("p",{className:"text-secondary font-semibold mb-1",children:"EVLE-Création"}),e("p",{className:"text-gray-700 mb-1",children:["Téléphone"," ",e("a",{href:i.phoneHref,className:"text-primary font-semibold",children:i.phone})]}),e("p",{className:"text-gray-700 mb-1",children:["E-mail"," ",e("a",{href:t,className:"text-primary font-semibold",children:m})]}),e("p",{className:"text-gray-700 mb-1",children:["Site"," ",e("a",{href:"https://evle-dev.fr/",className:"text-primary font-semibold",children:"evle-dev.fr"})]}),e("p",{className:"text-gray-700 mb-1",children:["Horaires : ",i.hours]}),e("p",{className:"text-gray-700 mb-3",children:e("a",{href:i.googleMaps,className:"text-primary font-semibold",children:"Voir sur Google Maps"})})]}):null,r?e(y.div,{initial:{opacity:1,scale:.9},whileInView:{opacity:1,scale:1},viewport:{once:!0,amount:.2},transition:{delay:.4},className:`
            flex
            justify-center
            gap-6
            sm:gap-8
            mb-3
          `,children:i.socials.map(o=>e("a",{href:o.url,target:"_blank",rel:"noopener noreferrer",className:`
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
              `,"aria-label":`Me suivre sur ${o.name}`,children:e(o.icon,{size:24,className:"text-secondary"})},o.name))}):null,e($,{compact:l,showDevis:p,showDiagnostic:h,showCallback:x})]})]})};export{P as default};
