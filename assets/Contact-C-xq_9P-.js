import{d as c,h as V,u as e,b as u}from"./index-C4WTiFLc.js";import{a as y,g as N}from"./messageSent-CzaHJ80b.js";import{m as v}from"./motion-shim-CWEbLipE.js";async function w(l,b){const f=new AbortController,a=window.setTimeout(()=>f.abort(),15e3);let h;try{h=await fetch(`https://formsubmit.co/ajax/${u.email}`,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({_subject:l,_template:"table",_captcha:"false",...b}),signal:f.signal})}catch(i){throw i instanceof DOMException&&i.name==="AbortError"?new Error("Le message n’a pas pu partir. Réessayez, ou écrivez à "+u.email+"."):new Error("Le message n’a pas pu partir.")}finally{window.clearTimeout(a)}let r={};try{r=await h.json()}catch{throw new Error("Le message n’a pas pu partir.")}const x=r.success===!0||r.success==="true";if(!h.ok||!x){const i=r.message||"";throw/activat/i.test(i)?new Error(`Le formulaire doit d’abord être activé. Un e-mail a été envoyé à ${u.email}. Ouvrez-le, cliquez sur Activer, puis renvoyez le formulaire.`):new Error(i||"Le message n’a pas pu partir.")}return r.message||""}const g="font-normal border border-gray-300 rounded-lg px-3 py-2 w-full max-w-full box-border text-base";function d(l,b){return l.trim()?"":`${b} est obligatoire.`}const O=({compact:l=!1,showDiagnostic:b=!0,showCallback:f=!0})=>{const[a,h]=c({}),[r,x]=c({}),[i,I]=c({}),[S,E]=c(""),[L,q]=c(""),[C,D]=c(""),[z,j]=c(!1),[A,F]=c(!1),[T,B]=c(!1);return V(()=>{const s=m=>{m.persisted&&document.querySelectorAll("form.quote-form").forEach(t=>t.reset())};return window.addEventListener("pageshow",s),()=>window.removeEventListener("pageshow",s)},[]),e("div",{className:"mt-10 grid gap-8 w-full max-w-xl mx-auto text-left",children:[e("form",{id:"devis",noValidate:!0,className:"quote-form site-card scroll-mt-28",onSubmit:async s=>{s.preventDefault();const m=s.currentTarget,t=new FormData(m),n=String(t.get("email")||"").trim(),o={nom:d(String(t.get("nom")||""),"Le nom"),email:d(n,"L’e-mail"),activite:d(String(t.get("activite")||""),"L’activité"),message:d(String(t.get("message")||""),"Le projet")};if(o.email===""&&!n.includes("@")&&(o.email="Indiquez une adresse e-mail valide."),h(o),!Object.values(o).some(Boolean)){E(""),j(!0);try{await w("EVLE-Création — Demande de devis",{Demande:"devis",Nom:String(t.get("nom")||""),Email:n,Activité:String(t.get("activite")||""),Projet:String(t.get("message")||""),_replyto:n}),m.reset(),y({email:n,kind:"devis"}),N()}catch(p){E(p instanceof Error?p.message:"Le message n’a pas pu partir."),j(!1)}}},children:[e("h3",{className:"text-xl font-heading font-bold text-secondary mb-2",children:l?"Votre message":"Demander un devis"}),e("p",{className:"text-sm text-gray-700 mb-3",children:`Décrivez le projet. Le message part vers ${u.email}.`}),e("div",{className:"grid gap-3",children:[e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"devis-nom",children:"Nom"}),e("input",{id:"devis-nom",name:"nom",required:!0,autoComplete:"name","aria-invalid":!!a.nom,"aria-describedby":a.nom?"devis-nom-erreur":void 0,className:g}),a.nom&&e("p",{id:"devis-nom-erreur",className:"font-normal text-red-700",children:a.nom})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"devis-email",children:"E-mail"}),e("input",{id:"devis-email",name:"email",type:"email",required:!0,autoComplete:"email","aria-invalid":!!a.email,"aria-describedby":a.email?"devis-email-erreur":void 0,className:g}),a.email&&e("p",{id:"devis-email-erreur",className:"font-normal text-red-700",children:a.email})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"devis-activite",children:"Activité"}),e("input",{id:"devis-activite",name:"activite",required:!0,autoComplete:"organization","aria-invalid":!!a.activite,"aria-describedby":a.activite?"devis-activite-erreur":void 0,className:g}),a.activite&&e("p",{id:"devis-activite-erreur",className:"font-normal text-red-700",children:a.activite})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"devis-message",children:"Le projet"}),e("textarea",{id:"devis-message",name:"message",required:!0,rows:3,"aria-invalid":!!a.message,"aria-describedby":a.message?"devis-message-erreur":void 0,className:g}),a.message&&e("p",{id:"devis-message-erreur",className:"font-normal text-red-700",children:a.message})]}),e("button",{type:"submit",disabled:z,className:"btn-anim px-5 py-3 rounded-full bg-primary text-white font-semibold disabled:opacity-70",children:z?"Envoi en cours…":"Envoyer le devis"}),S&&e("p",{className:"text-sm text-red-700",role:"alert",children:S})]})]}),b?e("form",{id:"audit",noValidate:!0,className:"quote-form site-card scroll-mt-28",onSubmit:async s=>{s.preventDefault();const m=s.currentTarget,t=new FormData(m),n=String(t.get("email")||"").trim(),o={nom:d(String(t.get("nom")||""),"Le nom"),email:d(n,"L’e-mail"),site:d(String(t.get("site")||""),"L’adresse du site"),probleme:d(String(t.get("probleme")||""),"Ce qu’il faut vérifier")};if(o.email===""&&!n.includes("@")&&(o.email="Indiquez une adresse e-mail valide."),x(o),!Object.values(o).some(Boolean)){q(""),F(!0);try{await w("EVLE-Création — Demande de diagnostic ciblé",{Demande:"diagnostic ciblé",Nom:String(t.get("nom")||""),Email:n,Site:String(t.get("site")||""),Problème:String(t.get("probleme")||""),_replyto:n}),m.reset(),y({email:n,kind:"diagnostic"}),N()}catch(p){q(p instanceof Error?p.message:"Le message n’a pas pu partir."),F(!1)}}},children:[e("h3",{className:"text-xl font-heading font-bold text-secondary mb-2",children:l?"Demander un diagnostic ciblé":"Demander un diagnostic ciblé — 150 € TTC"}),e("p",{className:"text-sm text-gray-700 mb-6",children:l?`Indiquez le site. Le message part vers ${u.email}.`:`Le diagnostic ciblé à 150 € TTC sert à voir pourquoi le site n’attire pas d’appels. Inclus : lecture du parcours, contrôle des accès, des formulaires et du HTTPS, puis liste des corrections et un échange pour présenter les conclusions. Non inclus : les corrections elles-mêmes, la refonte et toute promesse de sécurité absolue. Indiquez le site ci-dessous. Le message part vers ${u.email}.`}),e("div",{className:"grid gap-4",children:[e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"audit-nom",children:"Nom"}),e("input",{id:"audit-nom",name:"nom",required:!0,autoComplete:"name","aria-invalid":!!r.nom,"aria-describedby":r.nom?"audit-nom-erreur":void 0,className:g}),r.nom&&e("p",{id:"audit-nom-erreur",className:"font-normal text-red-700",children:r.nom})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"audit-email",children:"E-mail"}),e("input",{id:"audit-email",name:"email",type:"email",required:!0,autoComplete:"email","aria-invalid":!!r.email,"aria-describedby":r.email?"audit-email-erreur":void 0,className:g}),r.email&&e("p",{id:"audit-email-erreur",className:"font-normal text-red-700",children:r.email})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"audit-site",children:"Adresse du site"}),e("input",{id:"audit-site",name:"site",type:"url",required:!0,placeholder:"https://",autoComplete:"url","aria-invalid":!!r.site,"aria-describedby":r.site?"audit-site-erreur":void 0,className:g}),r.site&&e("p",{id:"audit-site-erreur",className:"font-normal text-red-700",children:r.site})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"audit-probleme",children:"Ce qu’il faut vérifier"}),e("textarea",{id:"audit-probleme",name:"probleme",required:!0,rows:4,"aria-invalid":!!r.probleme,"aria-describedby":r.probleme?"audit-probleme-erreur":void 0,className:g}),r.probleme&&e("p",{id:"audit-probleme-erreur",className:"font-normal text-red-700",children:r.probleme})]}),e("button",{type:"submit",disabled:A,className:"btn-anim px-5 py-3 rounded-full bg-primary text-white font-semibold disabled:opacity-70",children:A?"Envoi en cours…":"Envoyer le diagnostic"}),L&&e("p",{className:"text-sm text-red-700",role:"alert",children:L})]})]}):null,l||!f?null:e("form",{id:"appel",noValidate:!0,className:"quote-form site-card scroll-mt-28 bg-[#1A1A1A] text-white",onSubmit:async s=>{s.preventDefault();const m=s.currentTarget,t=new FormData(m),n=String(t.get("telephone")||"").trim(),o={nom:d(String(t.get("nom")||""),"Le nom"),telephone:d(n,"Le numéro à appeler"),moment:d(String(t.get("moment")||""),"Le moment pour l’appel")};if(I(o),!Object.values(o).some(Boolean)){D(""),B(!0);try{await w("EVLE-Création — Demande d'appel",{Demande:"appel",Nom:String(t.get("nom")||""),Téléphone:n,Moment:String(t.get("moment")||"")}),m.reset(),y({phone:n,kind:"appel"}),N()}catch(p){D(p instanceof Error?p.message:"Le message n’a pas pu partir."),B(!1)}}},children:[e("h3",{className:"text-xl font-heading font-bold mb-2",children:"Appeler"}),e("p",{className:"text-sm text-white mb-6",children:[e("a",{href:u.phoneHref,className:"underline font-semibold",children:"Appelez"}),". Ou laissez le numéro sur lequel vous voulez être rappelé."]}),e("div",{className:"grid gap-4",children:[e("div",{className:"grid gap-1 text-sm font-semibold",children:[e("label",{htmlFor:"appel-nom",children:"Nom"}),e("input",{id:"appel-nom",name:"nom",required:!0,autoComplete:"name","aria-invalid":!!i.nom,"aria-describedby":i.nom?"appel-nom-erreur":void 0,className:"font-normal text-secondary border border-gray-300 rounded-lg px-3 py-2 w-full max-w-full box-border text-base"}),i.nom&&e("p",{id:"appel-nom-erreur",className:"font-normal text-red-200",children:i.nom})]}),e("div",{className:"grid gap-1 text-sm font-semibold",children:[e("label",{htmlFor:"appel-telephone",children:"Numéro à appeler"}),e("input",{id:"appel-telephone",name:"telephone",type:"tel",required:!0,autoComplete:"tel","aria-invalid":!!i.telephone,"aria-describedby":i.telephone?"appel-telephone-erreur":void 0,className:"font-normal text-secondary border border-gray-300 rounded-lg px-3 py-2 w-full max-w-full box-border text-base"}),i.telephone&&e("p",{id:"appel-telephone-erreur",className:"font-normal text-red-200",children:i.telephone})]}),e("div",{className:"grid gap-1 text-sm font-semibold",children:[e("label",{htmlFor:"appel-moment",children:"Moment pour l’appel"}),e("input",{id:"appel-moment",name:"moment",required:!0,placeholder:"Aujourd’hui, en fin de journée","aria-invalid":!!i.moment,"aria-describedby":i.moment?"appel-moment-erreur":void 0,className:"font-normal text-secondary border border-gray-300 rounded-lg px-3 py-2 w-full max-w-full box-border text-base"}),i.moment&&e("p",{id:"appel-moment-erreur",className:"font-normal text-red-200",children:i.moment})]}),e("button",{type:"submit",disabled:T,className:"btn-anim px-5 py-3 rounded-full bg-white text-secondary font-semibold disabled:opacity-70",children:T?"Envoi en cours…":"Demander l’appel"}),C&&e("p",{className:"text-sm text-red-200",role:"alert",children:C})]})]})]})},M=({compact:l=!1,showDiagnostic:b=!0,showCallback:f=!0})=>{const a=u.email?.trim()||"",h=a?`mailto:${a}`:"#";return e("section",{id:"contact",className:`
        py-4
        bg-[#f7f7f8]
        text-secondary
        relative
        overflow-hidden
      `,children:[e(v.div,{animate:{rotate:360},transition:{duration:50,repeat:1/0,ease:"linear"},className:`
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
        `}),e(v.div,{animate:{rotate:-360},transition:{duration:60,repeat:1/0,ease:"linear"},className:`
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
        `,children:[e(v.h2,{initial:{opacity:1,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.2},className:`
            text-2xl
            sm:text-3xl
            font-heading
            font-bold
            mb-2
          `,children:l?"Contact":"Demander un devis"}),e(v.p,{initial:{opacity:1},whileInView:{opacity:1},viewport:{once:!0,amount:.2},transition:{delay:.2},className:`
            text-gray-600
            mb-3
            max-w-2xl
            mx-auto

            text-base
            leading-relaxed
          `,children:l?"Décrivez le projet.":"Décrivez le projet, ou utilisez le numéro affiché en haut de page."}),e(v.div,{initial:{opacity:1,scale:.9},whileInView:{opacity:1,scale:1},viewport:{once:!0,amount:.2},transition:{delay:.4},className:`
            flex
            justify-center
            gap-6
            sm:gap-8
            mb-3
          `,children:u.socials.map(r=>e("a",{href:r.url,target:"_blank",rel:"noopener noreferrer",className:`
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
              `,"aria-label":`Me suivre sur ${r.name}`,children:e(r.icon,{size:24,className:"text-secondary"})},r.name))}),l?null:e("div",{className:"flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 mb-4",children:e(v.a,{whileHover:{scale:1.05},whileTap:{scale:.95},href:h,onClick:r=>{a||(r.preventDefault(),alert("Veuillez configurer votre adresse email dans constants.ts"))},className:"btn-anim inline-flex items-center justify-center px-8 py-4 bg-primary text-white font-bold rounded-full hover:bg-[#5b3ad6] transition-all shadow-lg hover:shadow-primary/50 text-lg focus:outline-none focus:ring-2 focus:ring-white",children:"Écrire pour un devis"})}),e(O,{compact:l,showDiagnostic:b,showCallback:f})]})]})};export{M as default};
