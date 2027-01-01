import{d as h,h as k,u as e,r as w,g as E,b as f,S as H}from"./index-DRmsm66t.js";import{m as y}from"./motion-shim-DXTKigLa.js";const $=`https://gforms.org/ajax/${f.formInbox}`,N="Le message n’a pas pu partir. Réessayez, ou appelez le "+f.phone+".";async function S(a,i){const s=new AbortController,x=window.setTimeout(()=>s.abort(),15e3);let t;try{t=await fetch($,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({_subject:a,_url:window.location.href,email:i.email||i.Email||i._replyto||"",...i}),signal:s.signal})}catch(u){throw u instanceof DOMException&&u.name==="AbortError"?new Error(N):new Error(N)}finally{window.clearTimeout(x)}let c={};try{c=await t.json()}catch{throw new Error(N)}if(!(c.success===!0||c.success==="true"||c.activation===!0))throw t.status===429?new Error("Trop de demandes ont été envoyées. Réessayez dans quelques minutes, ou appelez le "+f.phone+"."):new Error(N)}const g="font-normal border border-gray-300 rounded-lg px-3 py-2 w-full max-w-full box-border text-base";function b(a,i){return a.trim()?"":`${i} est obligatoire.`}function O(a){return a.trim()?/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(a.trim())?"":"Indiquez une adresse e-mail valide.":"L’e-mail est obligatoire."}function R(a){const i=a.trim();if(!i)return"";const s=i.replace(/\D/g,"");return!/^[+\d\s().-]+$/.test(i)||s.length<8||s.length>15?"Indiquez un numéro de téléphone valide, ou laissez le champ vide.":""}function C({id:a}){return e("div",{className:"quote-honeypot","aria-hidden":"true",children:[e("label",{htmlFor:a,children:"Ne pas remplir"}),e("input",{id:a,name:"_honey",type:"text",tabIndex:-1,autoComplete:"off"})]})}const G=({compact:a=!1,showDevis:i=!0,showDiagnostic:s=!0,showCallback:x=!0})=>{const[t,c]=h({}),[n,u]=h({}),[l,P]=h({}),[L,q]=h(""),[F,D]=h(""),[T,A]=h(""),[z,j]=h(!1),[I,_]=h(!1),[B,V]=h(!1);return k(()=>{const d=m=>{m.persisted&&document.querySelectorAll("form.quote-form").forEach(r=>r.reset())};return window.addEventListener("pageshow",d),()=>window.removeEventListener("pageshow",d)},[]),e("div",{className:"mt-10 grid gap-8 w-full max-w-xl mx-auto text-left",children:[i?e("form",{id:"devis",noValidate:!0,className:"quote-form site-card scroll-mt-28",onSubmit:async d=>{d.preventDefault();const m=d.currentTarget,r=new FormData(m),o=String(r.get("email")||"").trim(),p=String(r.get("telephone")||"").trim(),v={nom:b(String(r.get("nom")||""),"Le nom"),email:O(o),telephone:R(p),activite:b(String(r.get("activite")||""),"L’activité"),message:b(String(r.get("message")||""),"Le projet")};if(c(v),!Object.values(v).some(Boolean)){q(""),j(!0);try{await S("EVLE-Création — Demande de devis",{Demande:"devis",Nom:String(r.get("nom")||""),Email:o,Téléphone:p||"Non indiqué",Activité:String(r.get("activite")||""),Projet:String(r.get("message")||""),email:o,_replyto:o,_honey:String(r.get("_honey")||"")}),m.reset(),w({email:o,phone:p||void 0,kind:"devis"}),E()}catch(M){q(M instanceof Error?M.message:"Le message n’a pas pu partir."),j(!1)}}},children:[e("h3",{className:"text-xl font-heading font-bold text-secondary mb-2",children:"Demander un devis"}),e("p",{className:"text-sm text-gray-700 mb-3",children:"Le message est envoyé à EVLE-Création."}),e("div",{className:"grid gap-3",children:[e(C,{id:"devis-gotcha"}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"devis-nom",children:"Nom"}),e("input",{id:"devis-nom",name:"nom",required:!0,autoComplete:"name","aria-invalid":!!t.nom,"aria-describedby":t.nom?"devis-nom-erreur":void 0,className:g}),t.nom&&e("p",{id:"devis-nom-erreur",className:"font-normal text-red-700",children:t.nom})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"devis-email",children:"E-mail"}),e("input",{id:"devis-email",name:"email",type:"email",required:!0,autoComplete:"email","aria-invalid":!!t.email,"aria-describedby":t.email?"devis-email-erreur":void 0,className:g}),t.email&&e("p",{id:"devis-email-erreur",className:"font-normal text-red-700",children:t.email})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"devis-telephone",children:"Téléphone (facultatif)"}),e("input",{id:"devis-telephone",name:"telephone",type:"tel",autoComplete:"tel",inputMode:"tel","aria-invalid":!!t.telephone,"aria-describedby":t.telephone?"devis-telephone-erreur":void 0,className:g}),t.telephone&&e("p",{id:"devis-telephone-erreur",className:"font-normal text-red-700",children:t.telephone})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"devis-activite",children:"Activité"}),e("input",{id:"devis-activite",name:"activite",required:!0,autoComplete:"organization","aria-invalid":!!t.activite,"aria-describedby":t.activite?"devis-activite-erreur":void 0,className:g}),t.activite&&e("p",{id:"devis-activite-erreur",className:"font-normal text-red-700",children:t.activite})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"devis-message",children:"Le projet"}),e("textarea",{id:"devis-message",name:"message",required:!0,rows:3,"aria-invalid":!!t.message,"aria-describedby":t.message?"devis-message-erreur":void 0,className:g}),t.message&&e("p",{id:"devis-message-erreur",className:"font-normal text-red-700",children:t.message})]}),e("button",{type:"submit",disabled:z,className:"btn-anim px-5 py-3 rounded-full bg-primary text-white font-semibold disabled:opacity-70",children:z?"Envoi en cours…":"Envoyer ma demande de devis"}),L&&e("p",{className:"text-sm text-red-700",role:"alert",children:L})]})]}):null,s?e("form",{id:i?"audit":"devis",noValidate:!0,className:"quote-form site-card scroll-mt-28",onSubmit:async d=>{d.preventDefault();const m=d.currentTarget,r=new FormData(m),o=String(r.get("email")||"").trim(),p={nom:b(String(r.get("nom")||""),"Le nom"),email:O(o),site:b(String(r.get("site")||""),"L’adresse du site"),probleme:b(String(r.get("probleme")||""),"Ce qu’il faut vérifier")};if(u(p),!Object.values(p).some(Boolean)){D(""),_(!0);try{await S("EVLE-Création — Demande de diagnostic ciblé",{Demande:"diagnostic ciblé",Nom:String(r.get("nom")||""),Email:o,Site:String(r.get("site")||""),Problème:String(r.get("probleme")||""),email:o,_replyto:o,_honey:String(r.get("_honey")||"")}),m.reset(),w({email:o,kind:"diagnostic"}),E()}catch(v){D(v instanceof Error?v.message:"Le message n’a pas pu partir."),_(!1)}}},children:[e("h3",{className:"text-xl font-heading font-bold text-secondary mb-2",children:a?"Votre demande":"Demander un diagnostic ciblé — 150 € TTC"}),e("p",{className:"text-sm text-gray-700 mb-6",children:a?"Le message est envoyé à EVLE-Création.":"Le diagnostic ciblé à 150 € TTC sert à voir pourquoi le site n’attire pas d’appels. Inclus : lecture du parcours, contrôle des accès, des formulaires et du HTTPS, puis liste des corrections et un échange pour présenter les conclusions. Non inclus : les corrections elles-mêmes, la refonte et toute promesse de sécurité absolue. Indiquez le site ci-dessous. Le message est envoyé à EVLE-Création."}),e("div",{className:"grid gap-4",children:[e(C,{id:"audit-gotcha"}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"audit-nom",children:"Nom"}),e("input",{id:"audit-nom",name:"nom",required:!0,autoComplete:"name","aria-invalid":!!n.nom,"aria-describedby":n.nom?"audit-nom-erreur":void 0,className:g}),n.nom&&e("p",{id:"audit-nom-erreur",className:"font-normal text-red-700",children:n.nom})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"audit-email",children:"E-mail"}),e("input",{id:"audit-email",name:"email",type:"email",required:!0,autoComplete:"email","aria-invalid":!!n.email,"aria-describedby":n.email?"audit-email-erreur":void 0,className:g}),n.email&&e("p",{id:"audit-email-erreur",className:"font-normal text-red-700",children:n.email})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"audit-site",children:"Adresse du site"}),e("input",{id:"audit-site",name:"site",type:"url",required:!0,placeholder:"https://",autoComplete:"url","aria-invalid":!!n.site,"aria-describedby":n.site?"audit-site-erreur":void 0,className:g}),n.site&&e("p",{id:"audit-site-erreur",className:"font-normal text-red-700",children:n.site})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"audit-probleme",children:"Ce qu’il faut vérifier"}),e("textarea",{id:"audit-probleme",name:"probleme",required:!0,rows:4,"aria-invalid":!!n.probleme,"aria-describedby":n.probleme?"audit-probleme-erreur":void 0,className:g}),n.probleme&&e("p",{id:"audit-probleme-erreur",className:"font-normal text-red-700",children:n.probleme})]}),e("button",{type:"submit",disabled:I,className:"btn-anim px-5 py-3 rounded-full bg-primary text-white font-semibold disabled:opacity-70",children:I?"Envoi en cours…":"Envoyer le diagnostic"}),F&&e("p",{className:"text-sm text-red-700",role:"alert",children:F})]})]}):null,a||!x?null:e("form",{id:"appel",noValidate:!0,className:"quote-form site-card scroll-mt-28 bg-[#1A1A1A] text-white",onSubmit:async d=>{d.preventDefault();const m=d.currentTarget,r=new FormData(m),o=String(r.get("telephone")||"").trim(),p={nom:b(String(r.get("nom")||""),"Le nom"),telephone:b(o,"Le numéro à appeler"),moment:b(String(r.get("moment")||""),"Le moment pour l’appel")};if(P(p),!Object.values(p).some(Boolean)){A(""),V(!0);try{await S("EVLE-Création — Demande d'appel",{Demande:"appel",Nom:String(r.get("nom")||""),Téléphone:o,Moment:String(r.get("moment")||""),_honey:String(r.get("_honey")||"")}),m.reset(),w({phone:o,kind:"appel"}),E()}catch(v){A(v instanceof Error?v.message:"Le message n’a pas pu partir."),V(!1)}}},children:[e("h3",{className:"text-xl font-heading font-bold mb-2",children:"Appeler"}),e("p",{className:"text-sm text-white mb-6",children:[e("a",{href:f.phoneHref,className:"underline font-semibold",children:"Appelez"}),". Ou laissez le numéro sur lequel vous voulez être rappelé."]}),e("div",{className:"grid gap-4",children:[e(C,{id:"appel-gotcha"}),e("div",{className:"grid gap-1 text-sm font-semibold",children:[e("label",{htmlFor:"appel-nom",children:"Nom"}),e("input",{id:"appel-nom",name:"nom",required:!0,autoComplete:"name","aria-invalid":!!l.nom,"aria-describedby":l.nom?"appel-nom-erreur":void 0,className:"font-normal text-secondary border border-gray-300 rounded-lg px-3 py-2 w-full max-w-full box-border text-base"}),l.nom&&e("p",{id:"appel-nom-erreur",className:"font-normal text-red-200",children:l.nom})]}),e("div",{className:"grid gap-1 text-sm font-semibold",children:[e("label",{htmlFor:"appel-telephone",children:"Numéro à appeler"}),e("input",{id:"appel-telephone",name:"telephone",type:"tel",required:!0,autoComplete:"tel","aria-invalid":!!l.telephone,"aria-describedby":l.telephone?"appel-telephone-erreur":void 0,className:"font-normal text-secondary border border-gray-300 rounded-lg px-3 py-2 w-full max-w-full box-border text-base"}),l.telephone&&e("p",{id:"appel-telephone-erreur",className:"font-normal text-red-200",children:l.telephone})]}),e("div",{className:"grid gap-1 text-sm font-semibold",children:[e("label",{htmlFor:"appel-moment",children:"Moment pour l’appel"}),e("input",{id:"appel-moment",name:"moment",required:!0,placeholder:"Aujourd’hui, en fin de journée","aria-invalid":!!l.moment,"aria-describedby":l.moment?"appel-moment-erreur":void 0,className:"font-normal text-secondary border border-gray-300 rounded-lg px-3 py-2 w-full max-w-full box-border text-base"}),l.moment&&e("p",{id:"appel-moment-erreur",className:"font-normal text-red-200",children:l.moment})]}),e("button",{type:"submit",disabled:B,className:"btn-anim px-5 py-3 rounded-full bg-white text-secondary font-semibold disabled:opacity-70",children:B?"Envoi en cours…":"Demander l’appel"}),T&&e("p",{className:"text-sm text-red-200",role:"alert",children:T})]})]})]})},K=({compact:a=!1,showDevis:i=!0,showDiagnostic:s=!0,showCallback:x=!0,showDetails:t=!0})=>{const c=f.phone?.trim()||"",n=c?f.phoneHref:"#";return e("section",{id:"contact",className:`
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
          `,children:a&&s&&!i?"Demander un diagnostic ciblé":"Contact"}),e(y.p,{initial:{opacity:1},whileInView:{opacity:1},viewport:{once:!0,amount:.2},transition:{delay:.2},className:`
            text-gray-600
            mb-3
            max-w-2xl
            mx-auto

            text-base
            leading-relaxed
          `,children:a&&s&&!i?"Indiquez le site à vérifier.":"Décrivez le projet."}),t?e(H,{children:[e("p",{className:"text-secondary font-semibold mb-1",children:"EVLE-Création"}),e("p",{className:"text-gray-700 mb-1",children:["Téléphone"," ",e("a",{href:n,className:"text-primary font-semibold",children:c})]}),e("p",{className:"text-gray-700 mb-1",children:["Site"," ",e("a",{href:"https://evle-dev.fr/",className:"text-primary font-semibold",children:"evle-dev.fr"})]}),e("p",{className:"text-gray-700 mb-1",children:["Horaires : ",f.hours]}),e("p",{className:"text-gray-700 mb-3",children:e("a",{href:f.googleMaps,className:"text-primary font-semibold",children:"Fiche Google de contact"})})]}):null,t?e(y.div,{initial:{opacity:1,scale:.9},whileInView:{opacity:1,scale:1},viewport:{once:!0,amount:.2},transition:{delay:.4},className:`
            flex
            justify-center
            gap-6
            sm:gap-8
            mb-3
          `,children:f.socials.map(u=>e("a",{href:u.url,target:"_blank",rel:"noopener noreferrer",className:`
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
              `,"aria-label":`Me suivre sur ${u.name}`,children:e(u.icon,{size:24,className:"text-secondary"})},u.name))}):null,e(G,{compact:a,showDevis:i,showDiagnostic:s,showCallback:x})]})]})};export{K as default};
