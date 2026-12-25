import{d as b,h as O,u as e,P as m,r as N,g as w}from"./index-CNhE7fni.js";import{m as x}from"./motion-shim-TNly8nU8.js";async function E(n,c){const g=new AbortController,y=window.setTimeout(()=>g.abort(),8e3);let r;try{r=await fetch(`https://formsubmit.co/ajax/${m.email}`,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({_subject:n,_template:"table",_captcha:"false",...c}),signal:g.signal})}catch(v){throw v instanceof DOMException&&v.name==="AbortError"?new Error("Le message n’a pas pu partir. Réessayez, ou écrivez à "+m.email+"."):new Error("Le message n’a pas pu partir.")}finally{window.clearTimeout(y)}let u={};try{u=await r.json()}catch{throw new Error("Le message n’a pas pu partir.")}const t=u.success===!0||u.success==="true";if(!r.ok||!t){const v=u.message||"";throw/activat/i.test(v)?new Error(`Le formulaire doit d’abord être activé. Un e-mail a été envoyé à ${m.email}. Ouvrez-le, cliquez sur Activer, puis renvoyez le formulaire.`):new Error(v||"Le message n’a pas pu partir.")}return u.message||""}const f="font-normal border border-gray-300 rounded-lg px-3 py-2 w-full max-w-full box-border text-base";function d(n,c){return n.trim()?"":`${c} est obligatoire.`}const k=({compact:n=!1,showDevis:c=!0,showDiagnostic:g=!0,showCallback:y=!0})=>{const[r,u]=b({}),[t,v]=b({}),[l,V]=b({}),[S,L]=b(""),[q,C]=b(""),[z,D]=b(""),[j,A]=b(!1),[F,T]=b(!1),[B,I]=b(!1);return O(()=>{const s=p=>{p.persisted&&document.querySelectorAll("form.quote-form").forEach(a=>a.reset())};return window.addEventListener("pageshow",s),()=>window.removeEventListener("pageshow",s)},[]),e("div",{className:"mt-10 grid gap-8 w-full max-w-xl mx-auto text-left",children:[c?e("form",{id:"devis",noValidate:!0,className:"quote-form site-card scroll-mt-28",onSubmit:async s=>{s.preventDefault();const p=s.currentTarget,a=new FormData(p),i=String(a.get("email")||"").trim(),o={nom:d(String(a.get("nom")||""),"Le nom"),email:d(i,"L’e-mail"),activite:d(String(a.get("activite")||""),"L’activité"),message:d(String(a.get("message")||""),"Le projet")};if(o.email===""&&!i.includes("@")&&(o.email="Indiquez une adresse e-mail valide."),u(o),!Object.values(o).some(Boolean)){L(""),A(!0);try{await E("EVLE-Création — Demande de devis",{Demande:"devis",Nom:String(a.get("nom")||""),Email:i,Activité:String(a.get("activite")||""),Projet:String(a.get("message")||""),_replyto:i}),p.reset(),N({email:i,kind:"devis"}),w()}catch(h){L(h instanceof Error?h.message:"Le message n’a pas pu partir."),A(!1)}}},children:[e("h3",{className:"text-xl font-heading font-bold text-secondary mb-2",children:n?"Votre message":"Demander un devis"}),e("p",{className:"text-sm text-gray-700 mb-3",children:`Décrivez le projet. Le message part vers ${m.email}.`}),e("div",{className:"grid gap-3",children:[e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"devis-nom",children:"Nom"}),e("input",{id:"devis-nom",name:"nom",required:!0,autoComplete:"name","aria-invalid":!!r.nom,"aria-describedby":r.nom?"devis-nom-erreur":void 0,className:f}),r.nom&&e("p",{id:"devis-nom-erreur",className:"font-normal text-red-700",children:r.nom})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"devis-email",children:"E-mail"}),e("input",{id:"devis-email",name:"email",type:"email",required:!0,autoComplete:"email","aria-invalid":!!r.email,"aria-describedby":r.email?"devis-email-erreur":void 0,className:f}),r.email&&e("p",{id:"devis-email-erreur",className:"font-normal text-red-700",children:r.email})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"devis-activite",children:"Activité"}),e("input",{id:"devis-activite",name:"activite",required:!0,autoComplete:"organization","aria-invalid":!!r.activite,"aria-describedby":r.activite?"devis-activite-erreur":void 0,className:f}),r.activite&&e("p",{id:"devis-activite-erreur",className:"font-normal text-red-700",children:r.activite})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"devis-message",children:"Le projet"}),e("textarea",{id:"devis-message",name:"message",required:!0,rows:3,"aria-invalid":!!r.message,"aria-describedby":r.message?"devis-message-erreur":void 0,className:f}),r.message&&e("p",{id:"devis-message-erreur",className:"font-normal text-red-700",children:r.message})]}),e("button",{type:"submit",disabled:j,className:"btn-anim px-5 py-3 rounded-full bg-primary text-white font-semibold disabled:opacity-70",children:j?"Envoi en cours…":"Envoyer le devis"}),S&&e("p",{className:"text-sm text-red-700",role:"alert",children:S})]})]}):null,g?e("form",{id:c?"audit":"devis",noValidate:!0,className:"quote-form site-card scroll-mt-28",onSubmit:async s=>{s.preventDefault();const p=s.currentTarget,a=new FormData(p),i=String(a.get("email")||"").trim(),o={nom:d(String(a.get("nom")||""),"Le nom"),email:d(i,"L’e-mail"),site:d(String(a.get("site")||""),"L’adresse du site"),probleme:d(String(a.get("probleme")||""),"Ce qu’il faut vérifier")};if(o.email===""&&!i.includes("@")&&(o.email="Indiquez une adresse e-mail valide."),v(o),!Object.values(o).some(Boolean)){C(""),T(!0);try{await E("EVLE-Création — Demande de diagnostic ciblé",{Demande:"diagnostic ciblé",Nom:String(a.get("nom")||""),Email:i,Site:String(a.get("site")||""),Problème:String(a.get("probleme")||""),_replyto:i}),p.reset(),N({email:i,kind:"diagnostic"}),w()}catch(h){C(h instanceof Error?h.message:"Le message n’a pas pu partir."),T(!1)}}},children:[e("h3",{className:"text-xl font-heading font-bold text-secondary mb-2",children:n?"Demander un diagnostic ciblé":"Demander un diagnostic ciblé — 150 € TTC"}),e("p",{className:"text-sm text-gray-700 mb-6",children:n?`Indiquez le site. Le message part vers ${m.email}.`:`Le diagnostic ciblé à 150 € TTC sert à voir pourquoi le site n’attire pas d’appels. Inclus : lecture du parcours, contrôle des accès, des formulaires et du HTTPS, puis liste des corrections et un échange pour présenter les conclusions. Non inclus : les corrections elles-mêmes, la refonte et toute promesse de sécurité absolue. Indiquez le site ci-dessous. Le message part vers ${m.email}.`}),e("div",{className:"grid gap-4",children:[e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"audit-nom",children:"Nom"}),e("input",{id:"audit-nom",name:"nom",required:!0,autoComplete:"name","aria-invalid":!!t.nom,"aria-describedby":t.nom?"audit-nom-erreur":void 0,className:f}),t.nom&&e("p",{id:"audit-nom-erreur",className:"font-normal text-red-700",children:t.nom})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"audit-email",children:"E-mail"}),e("input",{id:"audit-email",name:"email",type:"email",required:!0,autoComplete:"email","aria-invalid":!!t.email,"aria-describedby":t.email?"audit-email-erreur":void 0,className:f}),t.email&&e("p",{id:"audit-email-erreur",className:"font-normal text-red-700",children:t.email})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"audit-site",children:"Adresse du site"}),e("input",{id:"audit-site",name:"site",type:"url",required:!0,placeholder:"https://",autoComplete:"url","aria-invalid":!!t.site,"aria-describedby":t.site?"audit-site-erreur":void 0,className:f}),t.site&&e("p",{id:"audit-site-erreur",className:"font-normal text-red-700",children:t.site})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"audit-probleme",children:"Ce qu’il faut vérifier"}),e("textarea",{id:"audit-probleme",name:"probleme",required:!0,rows:4,"aria-invalid":!!t.probleme,"aria-describedby":t.probleme?"audit-probleme-erreur":void 0,className:f}),t.probleme&&e("p",{id:"audit-probleme-erreur",className:"font-normal text-red-700",children:t.probleme})]}),e("button",{type:"submit",disabled:F,className:"btn-anim px-5 py-3 rounded-full bg-primary text-white font-semibold disabled:opacity-70",children:F?"Envoi en cours…":"Envoyer le diagnostic"}),q&&e("p",{className:"text-sm text-red-700",role:"alert",children:q})]})]}):null,n||!y?null:e("form",{id:"appel",noValidate:!0,className:"quote-form site-card scroll-mt-28 bg-[#1A1A1A] text-white",onSubmit:async s=>{s.preventDefault();const p=s.currentTarget,a=new FormData(p),i=String(a.get("telephone")||"").trim(),o={nom:d(String(a.get("nom")||""),"Le nom"),telephone:d(i,"Le numéro à appeler"),moment:d(String(a.get("moment")||""),"Le moment pour l’appel")};if(V(o),!Object.values(o).some(Boolean)){D(""),I(!0);try{await E("EVLE-Création — Demande d'appel",{Demande:"appel",Nom:String(a.get("nom")||""),Téléphone:i,Moment:String(a.get("moment")||"")}),p.reset(),N({phone:i,kind:"appel"}),w()}catch(h){D(h instanceof Error?h.message:"Le message n’a pas pu partir."),I(!1)}}},children:[e("h3",{className:"text-xl font-heading font-bold mb-2",children:"Appeler"}),e("p",{className:"text-sm text-white mb-6",children:[e("a",{href:m.phoneHref,className:"underline font-semibold",children:"Appelez"}),". Ou laissez le numéro sur lequel vous voulez être rappelé."]}),e("div",{className:"grid gap-4",children:[e("div",{className:"grid gap-1 text-sm font-semibold",children:[e("label",{htmlFor:"appel-nom",children:"Nom"}),e("input",{id:"appel-nom",name:"nom",required:!0,autoComplete:"name","aria-invalid":!!l.nom,"aria-describedby":l.nom?"appel-nom-erreur":void 0,className:"font-normal text-secondary border border-gray-300 rounded-lg px-3 py-2 w-full max-w-full box-border text-base"}),l.nom&&e("p",{id:"appel-nom-erreur",className:"font-normal text-red-200",children:l.nom})]}),e("div",{className:"grid gap-1 text-sm font-semibold",children:[e("label",{htmlFor:"appel-telephone",children:"Numéro à appeler"}),e("input",{id:"appel-telephone",name:"telephone",type:"tel",required:!0,autoComplete:"tel","aria-invalid":!!l.telephone,"aria-describedby":l.telephone?"appel-telephone-erreur":void 0,className:"font-normal text-secondary border border-gray-300 rounded-lg px-3 py-2 w-full max-w-full box-border text-base"}),l.telephone&&e("p",{id:"appel-telephone-erreur",className:"font-normal text-red-200",children:l.telephone})]}),e("div",{className:"grid gap-1 text-sm font-semibold",children:[e("label",{htmlFor:"appel-moment",children:"Moment pour l’appel"}),e("input",{id:"appel-moment",name:"moment",required:!0,placeholder:"Aujourd’hui, en fin de journée","aria-invalid":!!l.moment,"aria-describedby":l.moment?"appel-moment-erreur":void 0,className:"font-normal text-secondary border border-gray-300 rounded-lg px-3 py-2 w-full max-w-full box-border text-base"}),l.moment&&e("p",{id:"appel-moment-erreur",className:"font-normal text-red-200",children:l.moment})]}),e("button",{type:"submit",disabled:B,className:"btn-anim px-5 py-3 rounded-full bg-white text-secondary font-semibold disabled:opacity-70",children:B?"Envoi en cours…":"Demander l’appel"}),z&&e("p",{className:"text-sm text-red-200",role:"alert",children:z})]})]})]})},M=({compact:n=!1,showDevis:c=!0,showDiagnostic:g=!0,showCallback:y=!0})=>{const r=m.email?.trim()||"",u=r?`mailto:${r}`:"#";return e("section",{id:"contact",className:`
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
          `,children:n&&g&&!c?"Demander un diagnostic ciblé":"Contact"}),e(x.p,{initial:{opacity:1},whileInView:{opacity:1},viewport:{once:!0,amount:.2},transition:{delay:.2},className:`
            text-gray-600
            mb-3
            max-w-2xl
            mx-auto

            text-base
            leading-relaxed
          `,children:n?g&&!c?"Indiquez le site à vérifier.":"Décrivez le projet.":"EVLE-Création conçoit des sites vitrines, des boutiques en ligne, des reprises de sites et des sites de formation, adaptés au mobile et à tous les écrans, pour les appels et les devis."}),e("p",{className:"text-secondary font-semibold mb-1",children:"EVLE-Création"}),e("p",{className:"text-gray-700 mb-1",children:["Téléphone"," ",e("a",{href:m.phoneHref,className:"text-primary font-semibold",children:m.phone})]}),e("p",{className:"text-gray-700 mb-1",children:["E-mail"," ",e("a",{href:u,className:"text-primary font-semibold",children:r})]}),e("p",{className:"text-gray-700 mb-3",children:["Site"," ",e("a",{href:"https://evle-dev.fr/",className:"text-primary font-semibold",children:"evle-dev.fr"})]}),e(x.div,{initial:{opacity:1,scale:.9},whileInView:{opacity:1,scale:1},viewport:{once:!0,amount:.2},transition:{delay:.4},className:`
            flex
            justify-center
            gap-6
            sm:gap-8
            mb-3
          `,children:m.socials.map(t=>e("a",{href:t.url,target:"_blank",rel:"noopener noreferrer",className:`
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
              `,"aria-label":`Me suivre sur ${t.name}`,children:e(t.icon,{size:24,className:"text-secondary"})},t.name))}),n?null:e("div",{className:"flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 mb-4",children:e(x.a,{whileHover:{scale:1.05},whileTap:{scale:.95},href:u,onClick:t=>{r||(t.preventDefault(),alert("Veuillez configurer votre adresse email dans constants.ts"))},className:"btn-anim inline-flex items-center justify-center px-8 py-4 bg-primary text-white font-bold rounded-full hover:bg-[#5b3ad6] transition-all shadow-lg hover:shadow-primary/50 text-lg focus:outline-none focus:ring-2 focus:ring-white",children:"Écrire pour un devis"})}),e(k,{compact:n,showDevis:c,showDiagnostic:g,showCallback:y})]})]})};export{M as default};
