import{d as u,h as P,u as e,r as w,g as E,b as v,S as k}from"./index-BWZPkoRQ.js";import{m as y}from"./motion-shim-B97hoIUC.js";const $=`https://gforms.org/ajax/${v.formInbox}`,N="Le message n’a pas pu partir. Réessayez, ou appelez le "+v.phone+".";async function S(n,o){const g=new AbortController,x=window.setTimeout(()=>g.abort(),15e3);let r;try{r=await fetch($,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({_subject:n,_url:window.location.href,email:o.email||o.Email||o._replyto||"",...o}),signal:g.signal})}catch(c){throw c instanceof DOMException&&c.name==="AbortError"?new Error(N):new Error(N)}finally{window.clearTimeout(x)}let d={};try{d=await r.json()}catch{throw new Error(N)}if(!(d.success===!0||d.success==="true"||d.activation===!0))throw r.status===429?new Error("Trop de demandes ont été envoyées. Réessayez dans quelques minutes, ou appelez le "+v.phone+"."):new Error(N)}const f="font-normal border border-gray-300 rounded-lg px-3 py-2 w-full max-w-full box-border text-base";function p(n,o){return n.trim()?"":`${o} est obligatoire.`}function O(n){return n.trim()?/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(n.trim())?"":"Indiquez une adresse e-mail valide.":"L’e-mail est obligatoire."}function C({id:n}){return e("div",{className:"quote-honeypot","aria-hidden":"true",children:[e("label",{htmlFor:n,children:"Ne pas remplir"}),e("input",{id:n,name:"_honey",type:"text",tabIndex:-1,autoComplete:"off"})]})}const H=({compact:n=!1,showDevis:o=!0,showDiagnostic:g=!0,showCallback:x=!0})=>{const[r,d]=u({}),[a,c]=u({}),[l,M]=u({}),[L,q]=u(""),[D,F]=u(""),[A,j]=u(""),[z,T]=u(!1),[I,_]=u(!1),[B,V]=u(!1);return P(()=>{const s=m=>{m.persisted&&document.querySelectorAll("form.quote-form").forEach(t=>t.reset())};return window.addEventListener("pageshow",s),()=>window.removeEventListener("pageshow",s)},[]),e("div",{className:"mt-10 grid gap-8 w-full max-w-xl mx-auto text-left",children:[o?e("form",{id:"devis",noValidate:!0,className:"quote-form site-card scroll-mt-28",onSubmit:async s=>{s.preventDefault();const m=s.currentTarget,t=new FormData(m),i=String(t.get("email")||"").trim(),b={nom:p(String(t.get("nom")||""),"Le nom"),email:O(i),activite:p(String(t.get("activite")||""),"L’activité"),message:p(String(t.get("message")||""),"Le projet")};if(d(b),!Object.values(b).some(Boolean)){q(""),T(!0);try{await S("EVLE-Création — Demande de devis",{Demande:"devis",Nom:String(t.get("nom")||""),Email:i,Activité:String(t.get("activite")||""),Projet:String(t.get("message")||""),email:i,_replyto:i,_honey:String(t.get("_honey")||"")}),m.reset(),w({email:i,kind:"devis"}),E()}catch(h){q(h instanceof Error?h.message:"Le message n’a pas pu partir."),T(!1)}}},children:[e("h3",{className:"text-xl font-heading font-bold text-secondary mb-2",children:"Demander un devis"}),e("p",{className:"text-sm text-gray-700 mb-3",children:"Décrivez le projet. Le message est envoyé à EVLE-Création."}),e("div",{className:"grid gap-3",children:[e(C,{id:"devis-gotcha"}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"devis-nom",children:"Nom"}),e("input",{id:"devis-nom",name:"nom",required:!0,autoComplete:"name","aria-invalid":!!r.nom,"aria-describedby":r.nom?"devis-nom-erreur":void 0,className:f}),r.nom&&e("p",{id:"devis-nom-erreur",className:"font-normal text-red-700",children:r.nom})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"devis-email",children:"E-mail"}),e("input",{id:"devis-email",name:"email",type:"email",required:!0,autoComplete:"email","aria-invalid":!!r.email,"aria-describedby":r.email?"devis-email-erreur":void 0,className:f}),r.email&&e("p",{id:"devis-email-erreur",className:"font-normal text-red-700",children:r.email})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"devis-activite",children:"Activité"}),e("input",{id:"devis-activite",name:"activite",required:!0,autoComplete:"organization","aria-invalid":!!r.activite,"aria-describedby":r.activite?"devis-activite-erreur":void 0,className:f}),r.activite&&e("p",{id:"devis-activite-erreur",className:"font-normal text-red-700",children:r.activite})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"devis-message",children:"Le projet"}),e("textarea",{id:"devis-message",name:"message",required:!0,rows:3,"aria-invalid":!!r.message,"aria-describedby":r.message?"devis-message-erreur":void 0,className:f}),r.message&&e("p",{id:"devis-message-erreur",className:"font-normal text-red-700",children:r.message})]}),e("button",{type:"submit",disabled:z,className:"btn-anim px-5 py-3 rounded-full bg-primary text-white font-semibold disabled:opacity-70",children:z?"Envoi en cours…":"Envoyer ma demande de devis"}),L&&e("p",{className:"text-sm text-red-700",role:"alert",children:L})]})]}):null,g?e("form",{id:o?"audit":"devis",noValidate:!0,className:"quote-form site-card scroll-mt-28",onSubmit:async s=>{s.preventDefault();const m=s.currentTarget,t=new FormData(m),i=String(t.get("email")||"").trim(),b={nom:p(String(t.get("nom")||""),"Le nom"),email:O(i),site:p(String(t.get("site")||""),"L’adresse du site"),probleme:p(String(t.get("probleme")||""),"Ce qu’il faut vérifier")};if(c(b),!Object.values(b).some(Boolean)){F(""),_(!0);try{await S("EVLE-Création — Demande de diagnostic ciblé",{Demande:"diagnostic ciblé",Nom:String(t.get("nom")||""),Email:i,Site:String(t.get("site")||""),Problème:String(t.get("probleme")||""),email:i,_replyto:i,_honey:String(t.get("_honey")||"")}),m.reset(),w({email:i,kind:"diagnostic"}),E()}catch(h){F(h instanceof Error?h.message:"Le message n’a pas pu partir."),_(!1)}}},children:[e("h3",{className:"text-xl font-heading font-bold text-secondary mb-2",children:n?"Demander un diagnostic ciblé":"Demander un diagnostic ciblé — 150 € TTC"}),e("p",{className:"text-sm text-gray-700 mb-6",children:n?"Indiquez le site. Le message est envoyé à EVLE-Création.":"Le diagnostic ciblé à 150 € TTC sert à voir pourquoi le site n’attire pas d’appels. Inclus : lecture du parcours, contrôle des accès, des formulaires et du HTTPS, puis liste des corrections et un échange pour présenter les conclusions. Non inclus : les corrections elles-mêmes, la refonte et toute promesse de sécurité absolue. Indiquez le site ci-dessous. Le message est envoyé à EVLE-Création."}),e("div",{className:"grid gap-4",children:[e(C,{id:"audit-gotcha"}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"audit-nom",children:"Nom"}),e("input",{id:"audit-nom",name:"nom",required:!0,autoComplete:"name","aria-invalid":!!a.nom,"aria-describedby":a.nom?"audit-nom-erreur":void 0,className:f}),a.nom&&e("p",{id:"audit-nom-erreur",className:"font-normal text-red-700",children:a.nom})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"audit-email",children:"E-mail"}),e("input",{id:"audit-email",name:"email",type:"email",required:!0,autoComplete:"email","aria-invalid":!!a.email,"aria-describedby":a.email?"audit-email-erreur":void 0,className:f}),a.email&&e("p",{id:"audit-email-erreur",className:"font-normal text-red-700",children:a.email})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"audit-site",children:"Adresse du site"}),e("input",{id:"audit-site",name:"site",type:"url",required:!0,placeholder:"https://",autoComplete:"url","aria-invalid":!!a.site,"aria-describedby":a.site?"audit-site-erreur":void 0,className:f}),a.site&&e("p",{id:"audit-site-erreur",className:"font-normal text-red-700",children:a.site})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"audit-probleme",children:"Ce qu’il faut vérifier"}),e("textarea",{id:"audit-probleme",name:"probleme",required:!0,rows:4,"aria-invalid":!!a.probleme,"aria-describedby":a.probleme?"audit-probleme-erreur":void 0,className:f}),a.probleme&&e("p",{id:"audit-probleme-erreur",className:"font-normal text-red-700",children:a.probleme})]}),e("button",{type:"submit",disabled:I,className:"btn-anim px-5 py-3 rounded-full bg-primary text-white font-semibold disabled:opacity-70",children:I?"Envoi en cours…":"Envoyer le diagnostic"}),D&&e("p",{className:"text-sm text-red-700",role:"alert",children:D})]})]}):null,n||!x?null:e("form",{id:"appel",noValidate:!0,className:"quote-form site-card scroll-mt-28 bg-[#1A1A1A] text-white",onSubmit:async s=>{s.preventDefault();const m=s.currentTarget,t=new FormData(m),i=String(t.get("telephone")||"").trim(),b={nom:p(String(t.get("nom")||""),"Le nom"),telephone:p(i,"Le numéro à appeler"),moment:p(String(t.get("moment")||""),"Le moment pour l’appel")};if(M(b),!Object.values(b).some(Boolean)){j(""),V(!0);try{await S("EVLE-Création — Demande d'appel",{Demande:"appel",Nom:String(t.get("nom")||""),Téléphone:i,Moment:String(t.get("moment")||""),_honey:String(t.get("_honey")||"")}),m.reset(),w({phone:i,kind:"appel"}),E()}catch(h){j(h instanceof Error?h.message:"Le message n’a pas pu partir."),V(!1)}}},children:[e("h3",{className:"text-xl font-heading font-bold mb-2",children:"Appeler"}),e("p",{className:"text-sm text-white mb-6",children:[e("a",{href:v.phoneHref,className:"underline font-semibold",children:"Appelez"}),". Ou laissez le numéro sur lequel vous voulez être rappelé."]}),e("div",{className:"grid gap-4",children:[e(C,{id:"appel-gotcha"}),e("div",{className:"grid gap-1 text-sm font-semibold",children:[e("label",{htmlFor:"appel-nom",children:"Nom"}),e("input",{id:"appel-nom",name:"nom",required:!0,autoComplete:"name","aria-invalid":!!l.nom,"aria-describedby":l.nom?"appel-nom-erreur":void 0,className:"font-normal text-secondary border border-gray-300 rounded-lg px-3 py-2 w-full max-w-full box-border text-base"}),l.nom&&e("p",{id:"appel-nom-erreur",className:"font-normal text-red-200",children:l.nom})]}),e("div",{className:"grid gap-1 text-sm font-semibold",children:[e("label",{htmlFor:"appel-telephone",children:"Numéro à appeler"}),e("input",{id:"appel-telephone",name:"telephone",type:"tel",required:!0,autoComplete:"tel","aria-invalid":!!l.telephone,"aria-describedby":l.telephone?"appel-telephone-erreur":void 0,className:"font-normal text-secondary border border-gray-300 rounded-lg px-3 py-2 w-full max-w-full box-border text-base"}),l.telephone&&e("p",{id:"appel-telephone-erreur",className:"font-normal text-red-200",children:l.telephone})]}),e("div",{className:"grid gap-1 text-sm font-semibold",children:[e("label",{htmlFor:"appel-moment",children:"Moment pour l’appel"}),e("input",{id:"appel-moment",name:"moment",required:!0,placeholder:"Aujourd’hui, en fin de journée","aria-invalid":!!l.moment,"aria-describedby":l.moment?"appel-moment-erreur":void 0,className:"font-normal text-secondary border border-gray-300 rounded-lg px-3 py-2 w-full max-w-full box-border text-base"}),l.moment&&e("p",{id:"appel-moment-erreur",className:"font-normal text-red-200",children:l.moment})]}),e("button",{type:"submit",disabled:B,className:"btn-anim px-5 py-3 rounded-full bg-white text-secondary font-semibold disabled:opacity-70",children:B?"Envoi en cours…":"Demander l’appel"}),A&&e("p",{className:"text-sm text-red-200",role:"alert",children:A})]})]})]})},J=({compact:n=!1,showDevis:o=!0,showDiagnostic:g=!0,showCallback:x=!0,showDetails:r=!0})=>{const d=v.email?.trim()||"",a=d?`mailto:${d}`:"#";return e("section",{id:"contact",className:`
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
          `,children:n&&g&&!o?"Demander un diagnostic ciblé":"Contact"}),e(y.p,{initial:{opacity:1},whileInView:{opacity:1},viewport:{once:!0,amount:.2},transition:{delay:.2},className:`
            text-gray-600
            mb-3
            max-w-2xl
            mx-auto

            text-base
            leading-relaxed
          `,children:n&&g&&!o?"Indiquez le site à vérifier.":"Décrivez le projet."}),r?e(k,{children:[e("p",{className:"text-secondary font-semibold mb-1",children:"EVLE-Création"}),e("p",{className:"text-gray-700 mb-1",children:["E-mail"," ",e("a",{href:a,className:"text-primary font-semibold",children:d})]}),e("p",{className:"text-gray-700 mb-1",children:["Site"," ",e("a",{href:"https://evle-dev.fr/",className:"text-primary font-semibold",children:"evle-dev.fr"})]}),e("p",{className:"text-gray-700 mb-1",children:["Horaires : ",v.hours]}),e("p",{className:"text-gray-700 mb-3",children:e("a",{href:v.googleMaps,className:"text-primary font-semibold",children:"Fiche Google de contact"})})]}):null,r?e(y.div,{initial:{opacity:1,scale:.9},whileInView:{opacity:1,scale:1},viewport:{once:!0,amount:.2},transition:{delay:.4},className:`
            flex
            justify-center
            gap-6
            sm:gap-8
            mb-3
          `,children:v.socials.map(c=>e("a",{href:c.url,target:"_blank",rel:"noopener noreferrer",className:`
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
              `,"aria-label":`Me suivre sur ${c.name}`,children:e(c.icon,{size:24,className:"text-secondary"})},c.name))}):null,e(H,{compact:n,showDevis:o,showDiagnostic:g,showCallback:x})]})]})};export{J as default};
