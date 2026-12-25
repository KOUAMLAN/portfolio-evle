import{d as p,h as O,u as e,P as g,r as N,g as w}from"./index-DN1OeD_6.js";import{m as x}from"./motion-shim-PhhHjxYM.js";async function S(i,m){const b=new AbortController,y=window.setTimeout(()=>b.abort(),8e3);let t;try{t=await fetch(`https://formsubmit.co/ajax/${g.email}`,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({_subject:i,_template:"table",_captcha:"false",...m}),signal:b.signal})}catch(v){throw v instanceof DOMException&&v.name==="AbortError"?new Error("Le message n’a pas pu partir. Réessayez, ou écrivez à "+g.email+"."):new Error("Le message n’a pas pu partir.")}finally{window.clearTimeout(y)}let u={};try{u=await t.json()}catch{throw new Error("Le message n’a pas pu partir.")}const r=u.success===!0||u.success==="true";if(!t.ok||!r){const v=u.message||"";throw/activat/i.test(v)?new Error(`Le formulaire doit d’abord être activé. Un e-mail a été envoyé à ${g.email}. Ouvrez-le, cliquez sur Activer, puis renvoyez le formulaire.`):new Error(v||"Le message n’a pas pu partir.")}return u.message||""}const h="font-normal border border-gray-300 rounded-lg px-3 py-2 w-full max-w-full box-border text-base";function d(i,m){return i.trim()?"":`${m} est obligatoire.`}const k=({compact:i=!1,showDevis:m=!0,showDiagnostic:b=!0,showCallback:y=!0})=>{const[t,u]=p({}),[r,v]=p({}),[l,V]=p({}),[E,L]=p(""),[q,C]=p(""),[z,D]=p(""),[j,A]=p(!1),[F,T]=p(!1),[B,I]=p(!1);return O(()=>{const s=c=>{c.persisted&&document.querySelectorAll("form.quote-form").forEach(a=>a.reset())};return window.addEventListener("pageshow",s),()=>window.removeEventListener("pageshow",s)},[]),e("div",{className:"mt-10 grid gap-8 w-full max-w-xl mx-auto text-left",children:[m?e("form",{id:"devis",noValidate:!0,className:"quote-form site-card scroll-mt-28",onSubmit:async s=>{s.preventDefault();const c=s.currentTarget,a=new FormData(c),n=String(a.get("email")||"").trim(),o={nom:d(String(a.get("nom")||""),"Le nom"),email:d(n,"L’e-mail"),activite:d(String(a.get("activite")||""),"L’activité"),message:d(String(a.get("message")||""),"Le projet")};if(o.email===""&&!n.includes("@")&&(o.email="Indiquez une adresse e-mail valide."),u(o),!Object.values(o).some(Boolean)){L(""),A(!0);try{await S("EVLE-Création — Demande de devis",{Demande:"devis",Nom:String(a.get("nom")||""),Email:n,Activité:String(a.get("activite")||""),Projet:String(a.get("message")||""),_replyto:n}),c.reset(),N({email:n,kind:"devis"}),w()}catch(f){L(f instanceof Error?f.message:"Le message n’a pas pu partir."),A(!1)}}},children:[e("h3",{className:"text-xl font-heading font-bold text-secondary mb-2",children:i?"Votre message":"Demander un devis"}),e("p",{className:"text-sm text-gray-700 mb-3",children:`Décrivez le projet. Le message part vers ${g.email}.`}),e("div",{className:"grid gap-3",children:[e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"devis-nom",children:"Nom"}),e("input",{id:"devis-nom",name:"nom",required:!0,autoComplete:"name","aria-invalid":!!t.nom,"aria-describedby":t.nom?"devis-nom-erreur":void 0,className:h}),t.nom&&e("p",{id:"devis-nom-erreur",className:"font-normal text-red-700",children:t.nom})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"devis-email",children:"E-mail"}),e("input",{id:"devis-email",name:"email",type:"email",required:!0,autoComplete:"email","aria-invalid":!!t.email,"aria-describedby":t.email?"devis-email-erreur":void 0,className:h}),t.email&&e("p",{id:"devis-email-erreur",className:"font-normal text-red-700",children:t.email})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"devis-activite",children:"Activité"}),e("input",{id:"devis-activite",name:"activite",required:!0,autoComplete:"organization","aria-invalid":!!t.activite,"aria-describedby":t.activite?"devis-activite-erreur":void 0,className:h}),t.activite&&e("p",{id:"devis-activite-erreur",className:"font-normal text-red-700",children:t.activite})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"devis-message",children:"Le projet"}),e("textarea",{id:"devis-message",name:"message",required:!0,rows:3,"aria-invalid":!!t.message,"aria-describedby":t.message?"devis-message-erreur":void 0,className:h}),t.message&&e("p",{id:"devis-message-erreur",className:"font-normal text-red-700",children:t.message})]}),e("button",{type:"submit",disabled:j,className:"btn-anim px-5 py-3 rounded-full bg-primary text-white font-semibold disabled:opacity-70",children:j?"Envoi en cours…":"Envoyer le devis"}),E&&e("p",{className:"text-sm text-red-700",role:"alert",children:E})]})]}):null,b?e("form",{id:m?"audit":"devis",noValidate:!0,className:"quote-form site-card scroll-mt-28",onSubmit:async s=>{s.preventDefault();const c=s.currentTarget,a=new FormData(c),n=String(a.get("email")||"").trim(),o={nom:d(String(a.get("nom")||""),"Le nom"),email:d(n,"L’e-mail"),site:d(String(a.get("site")||""),"L’adresse du site"),probleme:d(String(a.get("probleme")||""),"Ce qu’il faut vérifier")};if(o.email===""&&!n.includes("@")&&(o.email="Indiquez une adresse e-mail valide."),v(o),!Object.values(o).some(Boolean)){C(""),T(!0);try{await S("EVLE-Création — Demande de diagnostic ciblé",{Demande:"diagnostic ciblé",Nom:String(a.get("nom")||""),Email:n,Site:String(a.get("site")||""),Problème:String(a.get("probleme")||""),_replyto:n}),c.reset(),N({email:n,kind:"diagnostic"}),w()}catch(f){C(f instanceof Error?f.message:"Le message n’a pas pu partir."),T(!1)}}},children:[e("h3",{className:"text-xl font-heading font-bold text-secondary mb-2",children:i?"Demander un diagnostic ciblé":"Demander un diagnostic ciblé — 150 € TTC"}),e("p",{className:"text-sm text-gray-700 mb-6",children:i?`Indiquez le site. Le message part vers ${g.email}.`:`Le diagnostic ciblé à 150 € TTC sert à voir pourquoi le site n’attire pas d’appels. Inclus : lecture du parcours, contrôle des accès, des formulaires et du HTTPS, puis liste des corrections et un échange pour présenter les conclusions. Non inclus : les corrections elles-mêmes, la refonte et toute promesse de sécurité absolue. Indiquez le site ci-dessous. Le message part vers ${g.email}.`}),e("div",{className:"grid gap-4",children:[e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"audit-nom",children:"Nom"}),e("input",{id:"audit-nom",name:"nom",required:!0,autoComplete:"name","aria-invalid":!!r.nom,"aria-describedby":r.nom?"audit-nom-erreur":void 0,className:h}),r.nom&&e("p",{id:"audit-nom-erreur",className:"font-normal text-red-700",children:r.nom})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"audit-email",children:"E-mail"}),e("input",{id:"audit-email",name:"email",type:"email",required:!0,autoComplete:"email","aria-invalid":!!r.email,"aria-describedby":r.email?"audit-email-erreur":void 0,className:h}),r.email&&e("p",{id:"audit-email-erreur",className:"font-normal text-red-700",children:r.email})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"audit-site",children:"Adresse du site"}),e("input",{id:"audit-site",name:"site",type:"url",required:!0,placeholder:"https://",autoComplete:"url","aria-invalid":!!r.site,"aria-describedby":r.site?"audit-site-erreur":void 0,className:h}),r.site&&e("p",{id:"audit-site-erreur",className:"font-normal text-red-700",children:r.site})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"audit-probleme",children:"Ce qu’il faut vérifier"}),e("textarea",{id:"audit-probleme",name:"probleme",required:!0,rows:4,"aria-invalid":!!r.probleme,"aria-describedby":r.probleme?"audit-probleme-erreur":void 0,className:h}),r.probleme&&e("p",{id:"audit-probleme-erreur",className:"font-normal text-red-700",children:r.probleme})]}),e("button",{type:"submit",disabled:F,className:"btn-anim px-5 py-3 rounded-full bg-primary text-white font-semibold disabled:opacity-70",children:F?"Envoi en cours…":"Envoyer le diagnostic"}),q&&e("p",{className:"text-sm text-red-700",role:"alert",children:q})]})]}):null,i||!y?null:e("form",{id:"appel",noValidate:!0,className:"quote-form site-card scroll-mt-28 bg-[#1A1A1A] text-white",onSubmit:async s=>{s.preventDefault();const c=s.currentTarget,a=new FormData(c),n=String(a.get("telephone")||"").trim(),o={nom:d(String(a.get("nom")||""),"Le nom"),telephone:d(n,"Le numéro à appeler"),moment:d(String(a.get("moment")||""),"Le moment pour l’appel")};if(V(o),!Object.values(o).some(Boolean)){D(""),I(!0);try{await S("EVLE-Création — Demande d'appel",{Demande:"appel",Nom:String(a.get("nom")||""),Téléphone:n,Moment:String(a.get("moment")||"")}),c.reset(),N({phone:n,kind:"appel"}),w()}catch(f){D(f instanceof Error?f.message:"Le message n’a pas pu partir."),I(!1)}}},children:[e("h3",{className:"text-xl font-heading font-bold mb-2",children:"Appeler"}),e("p",{className:"text-sm text-white mb-6",children:[e("a",{href:g.phoneHref,className:"underline font-semibold",children:"Appelez"}),". Ou laissez le numéro sur lequel vous voulez être rappelé."]}),e("div",{className:"grid gap-4",children:[e("div",{className:"grid gap-1 text-sm font-semibold",children:[e("label",{htmlFor:"appel-nom",children:"Nom"}),e("input",{id:"appel-nom",name:"nom",required:!0,autoComplete:"name","aria-invalid":!!l.nom,"aria-describedby":l.nom?"appel-nom-erreur":void 0,className:"font-normal text-secondary border border-gray-300 rounded-lg px-3 py-2 w-full max-w-full box-border text-base"}),l.nom&&e("p",{id:"appel-nom-erreur",className:"font-normal text-red-200",children:l.nom})]}),e("div",{className:"grid gap-1 text-sm font-semibold",children:[e("label",{htmlFor:"appel-telephone",children:"Numéro à appeler"}),e("input",{id:"appel-telephone",name:"telephone",type:"tel",required:!0,autoComplete:"tel","aria-invalid":!!l.telephone,"aria-describedby":l.telephone?"appel-telephone-erreur":void 0,className:"font-normal text-secondary border border-gray-300 rounded-lg px-3 py-2 w-full max-w-full box-border text-base"}),l.telephone&&e("p",{id:"appel-telephone-erreur",className:"font-normal text-red-200",children:l.telephone})]}),e("div",{className:"grid gap-1 text-sm font-semibold",children:[e("label",{htmlFor:"appel-moment",children:"Moment pour l’appel"}),e("input",{id:"appel-moment",name:"moment",required:!0,placeholder:"Aujourd’hui, en fin de journée","aria-invalid":!!l.moment,"aria-describedby":l.moment?"appel-moment-erreur":void 0,className:"font-normal text-secondary border border-gray-300 rounded-lg px-3 py-2 w-full max-w-full box-border text-base"}),l.moment&&e("p",{id:"appel-moment-erreur",className:"font-normal text-red-200",children:l.moment})]}),e("button",{type:"submit",disabled:B,className:"btn-anim px-5 py-3 rounded-full bg-white text-secondary font-semibold disabled:opacity-70",children:B?"Envoi en cours…":"Demander l’appel"}),z&&e("p",{className:"text-sm text-red-200",role:"alert",children:z})]})]})]})},M=({compact:i=!1,showDevis:m=!0,showDiagnostic:b=!0,showCallback:y=!0})=>{const t=g.email?.trim()||"",u=t?`mailto:${t}`:"#";return e("section",{id:"contact",className:`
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
          `,children:i?b&&!m?"Demander un diagnostic ciblé":"Contact":"Demander un devis"}),e(x.p,{initial:{opacity:1},whileInView:{opacity:1},viewport:{once:!0,amount:.2},transition:{delay:.2},className:`
            text-gray-600
            mb-3
            max-w-2xl
            mx-auto

            text-base
            leading-relaxed
          `,children:i?b&&!m?"Indiquez le site à vérifier.":"Décrivez le projet.":"Décrivez le projet, ou utilisez le numéro affiché en haut de page."}),e(x.div,{initial:{opacity:1,scale:.9},whileInView:{opacity:1,scale:1},viewport:{once:!0,amount:.2},transition:{delay:.4},className:`
            flex
            justify-center
            gap-6
            sm:gap-8
            mb-3
          `,children:g.socials.map(r=>e("a",{href:r.url,target:"_blank",rel:"noopener noreferrer",className:`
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
              `,"aria-label":`Me suivre sur ${r.name}`,children:e(r.icon,{size:24,className:"text-secondary"})},r.name))}),i?null:e("div",{className:"flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 mb-4",children:e(x.a,{whileHover:{scale:1.05},whileTap:{scale:.95},href:u,onClick:r=>{t||(r.preventDefault(),alert("Veuillez configurer votre adresse email dans constants.ts"))},className:"btn-anim inline-flex items-center justify-center px-8 py-4 bg-primary text-white font-bold rounded-full hover:bg-[#5b3ad6] transition-all shadow-lg hover:shadow-primary/50 text-lg focus:outline-none focus:ring-2 focus:ring-white",children:"Écrire pour un devis"})}),e(k,{compact:i,showDevis:m,showDiagnostic:b,showCallback:y})]})]})};export{M as default};
