import{d as c,u as e,P as i}from"./index-DNq1zjNK.js";import{m as f}from"./motion-shim-BT_K9Yjc.js";async function y(n,b){const v=await fetch(`https://formsubmit.co/ajax/${i.email}`,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({_subject:n,_template:"table",_captcha:"false",...b})}),m=await v.json(),x=m.success===!0||m.success==="true";if(!v.ok||!x){const o=m.message||"";throw/activat/i.test(o)?new Error(`Le formulaire doit d’abord être activé. Un e-mail a été envoyé à ${i.email}. Ouvrez-le, cliquez sur Activer, puis renvoyez le formulaire.`):new Error(o||"Le message n’a pas pu partir.")}return m.message||""}const h="font-normal border border-gray-300 rounded-lg px-3 py-2";function d(n,b){return n.trim()?"":`${b} est obligatoire.`}const B=({compact:n=!1,showDiagnostic:b=!0,showCallback:v=!0})=>{const[m,x]=c(!1),[o,q]=c(!1),[C,j]=c(!1),[r,z]=c({}),[a,A]=c({}),[l,F]=c({}),[N,w]=c(""),[S,E]=c(""),[L,D]=c("");return e("div",{className:"mt-10 grid gap-8 max-w-xl mx-auto text-left",children:[e("form",{id:"devis",noValidate:!0,className:"scroll-mt-28 bg-white border border-gray-200 rounded-2xl p-5 sm:p-8 shadow-sm",onSubmit:async u=>{u.preventDefault();const p=u.currentTarget,t=new FormData(p),s={nom:d(String(t.get("nom")||""),"Le nom"),email:d(String(t.get("email")||""),"L’e-mail"),activite:d(String(t.get("activite")||""),"L’activité"),message:d(String(t.get("message")||""),"Le projet")};if(s.email===""&&!String(t.get("email")||"").includes("@")&&(s.email="Indiquez une adresse e-mail valide."),z(s),!Object.values(s).some(Boolean)){w("");try{await y("EVLE-Création — Demande de devis",{Demande:"devis",Nom:String(t.get("nom")||""),Email:String(t.get("email")||""),Activité:String(t.get("activite")||""),Projet:String(t.get("message")||""),_replyto:String(t.get("email")||"")}),x(!0),p.reset()}catch(g){w(g instanceof Error?g.message:"Le message n’a pas pu partir.")}}},children:[e("h3",{className:"text-xl font-heading font-bold text-secondary mb-2",children:n?"Votre message":"Demander un devis"}),e("p",{className:"text-sm text-gray-700 mb-6",children:`Décrivez le projet. Le message part vers ${i.email}.`}),e("div",{className:"grid gap-4",children:[e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"devis-nom",children:"Nom"}),e("input",{id:"devis-nom",name:"nom",required:!0,autoComplete:"name","aria-invalid":!!r.nom,"aria-describedby":r.nom?"devis-nom-erreur":void 0,className:h}),r.nom&&e("p",{id:"devis-nom-erreur",className:"font-normal text-red-700",children:r.nom})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"devis-email",children:"E-mail"}),e("input",{id:"devis-email",name:"email",type:"email",required:!0,autoComplete:"email","aria-invalid":!!r.email,"aria-describedby":r.email?"devis-email-erreur":void 0,className:h}),r.email&&e("p",{id:"devis-email-erreur",className:"font-normal text-red-700",children:r.email})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"devis-activite",children:"Activité"}),e("input",{id:"devis-activite",name:"activite",required:!0,autoComplete:"organization","aria-invalid":!!r.activite,"aria-describedby":r.activite?"devis-activite-erreur":void 0,className:h}),r.activite&&e("p",{id:"devis-activite-erreur",className:"font-normal text-red-700",children:r.activite})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"devis-message",children:"Le projet"}),e("textarea",{id:"devis-message",name:"message",required:!0,rows:5,"aria-invalid":!!r.message,"aria-describedby":r.message?"devis-message-erreur":void 0,className:h}),r.message&&e("p",{id:"devis-message-erreur",className:"font-normal text-red-700",children:r.message})]}),e("button",{type:"submit",className:"btn-anim px-5 py-3 rounded-full bg-primary text-white font-semibold",children:"Envoyer le devis"}),m&&e("p",{className:"text-sm text-gray-700",role:"status",children:["La demande de devis est partie vers ",i.email,"."]}),N&&e("p",{className:"text-sm text-red-700",role:"alert",children:N})]})]}),b?e("form",{id:"audit",noValidate:!0,className:"scroll-mt-28 bg-white border border-gray-200 rounded-2xl p-5 sm:p-8 shadow-sm",onSubmit:async u=>{u.preventDefault();const p=u.currentTarget,t=new FormData(p),s={nom:d(String(t.get("nom")||""),"Le nom"),email:d(String(t.get("email")||""),"L’e-mail"),site:d(String(t.get("site")||""),"L’adresse du site"),probleme:d(String(t.get("probleme")||""),"Ce qu’il faut vérifier")};if(s.email===""&&!String(t.get("email")||"").includes("@")&&(s.email="Indiquez une adresse e-mail valide."),A(s),!Object.values(s).some(Boolean)){E("");try{await y("EVLE-Création — Demande de diagnostic ciblé",{Demande:"diagnostic ciblé",Nom:String(t.get("nom")||""),Email:String(t.get("email")||""),Site:String(t.get("site")||""),Problème:String(t.get("probleme")||""),_replyto:String(t.get("email")||"")}),q(!0),p.reset()}catch(g){E(g instanceof Error?g.message:"Le message n’a pas pu partir.")}}},children:[e("h3",{className:"text-xl font-heading font-bold text-secondary mb-2",children:n?"Demander un diagnostic ciblé":"Demander un diagnostic ciblé — 150 €"}),e("p",{className:"text-sm text-gray-700 mb-6",children:n?`Indiquez le site. Le message part vers ${i.email}.`:`Le diagnostic ciblé à 150 € sert à voir pourquoi le site n’attire pas d’appels. Inclus : lecture du parcours, contrôle des accès, des formulaires et du HTTPS, puis liste des corrections. Non inclus : les corrections elles-mêmes, la refonte et toute promesse de sécurité absolue. Indiquez le site ci-dessous. Le message part vers ${i.email}.`}),e("div",{className:"grid gap-4",children:[e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"audit-nom",children:"Nom"}),e("input",{id:"audit-nom",name:"nom",required:!0,autoComplete:"name","aria-invalid":!!a.nom,"aria-describedby":a.nom?"audit-nom-erreur":void 0,className:h}),a.nom&&e("p",{id:"audit-nom-erreur",className:"font-normal text-red-700",children:a.nom})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"audit-email",children:"E-mail"}),e("input",{id:"audit-email",name:"email",type:"email",required:!0,autoComplete:"email","aria-invalid":!!a.email,"aria-describedby":a.email?"audit-email-erreur":void 0,className:h}),a.email&&e("p",{id:"audit-email-erreur",className:"font-normal text-red-700",children:a.email})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"audit-site",children:"Adresse du site"}),e("input",{id:"audit-site",name:"site",type:"url",required:!0,placeholder:"https://",autoComplete:"url","aria-invalid":!!a.site,"aria-describedby":a.site?"audit-site-erreur":void 0,className:h}),a.site&&e("p",{id:"audit-site-erreur",className:"font-normal text-red-700",children:a.site})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"audit-probleme",children:"Ce qu’il faut vérifier"}),e("textarea",{id:"audit-probleme",name:"probleme",required:!0,rows:4,"aria-invalid":!!a.probleme,"aria-describedby":a.probleme?"audit-probleme-erreur":void 0,className:h}),a.probleme&&e("p",{id:"audit-probleme-erreur",className:"font-normal text-red-700",children:a.probleme})]}),e("button",{type:"submit",className:"btn-anim px-5 py-3 rounded-full bg-primary text-white font-semibold",children:"Envoyer le diagnostic"}),o&&e("p",{className:"text-sm text-gray-700",role:"status",children:["La demande de diagnostic est partie vers ",i.email,"."]}),S&&e("p",{className:"text-sm text-red-700",role:"alert",children:S})]})]}):null,n||!v?null:e("form",{id:"appel",noValidate:!0,className:"scroll-mt-28 bg-[#1A1A1A] text-white rounded-2xl p-5 sm:p-8 shadow-sm",onSubmit:async u=>{u.preventDefault();const p=u.currentTarget,t=new FormData(p),s={nom:d(String(t.get("nom")||""),"Le nom"),telephone:d(String(t.get("telephone")||""),"Le numéro à appeler"),moment:d(String(t.get("moment")||""),"Le moment pour l’appel")};if(F(s),!Object.values(s).some(Boolean)){D("");try{await y("EVLE-Création — Demande d'appel",{Demande:"appel",Nom:String(t.get("nom")||""),Téléphone:String(t.get("telephone")||""),Moment:String(t.get("moment")||"")}),j(!0),p.reset()}catch(g){D(g instanceof Error?g.message:"Le message n’a pas pu partir.")}}},children:[e("h3",{className:"text-xl font-heading font-bold mb-2",children:"Appeler"}),e("p",{className:"text-sm text-white mb-6",children:["Appelez le ",e("a",{href:i.phoneHref,className:"underline font-semibold",children:i.phone}),". Ou laissez le numéro sur lequel vous voulez être rappelé."]}),e("div",{className:"grid gap-4",children:[e("div",{className:"grid gap-1 text-sm font-semibold",children:[e("label",{htmlFor:"appel-nom",children:"Nom"}),e("input",{id:"appel-nom",name:"nom",required:!0,autoComplete:"name","aria-invalid":!!l.nom,"aria-describedby":l.nom?"appel-nom-erreur":void 0,className:"font-normal text-secondary border border-gray-300 rounded-lg px-3 py-2"}),l.nom&&e("p",{id:"appel-nom-erreur",className:"font-normal text-red-200",children:l.nom})]}),e("div",{className:"grid gap-1 text-sm font-semibold",children:[e("label",{htmlFor:"appel-telephone",children:"Numéro à appeler"}),e("input",{id:"appel-telephone",name:"telephone",type:"tel",required:!0,autoComplete:"tel","aria-invalid":!!l.telephone,"aria-describedby":l.telephone?"appel-telephone-erreur":void 0,className:"font-normal text-secondary border border-gray-300 rounded-lg px-3 py-2"}),l.telephone&&e("p",{id:"appel-telephone-erreur",className:"font-normal text-red-200",children:l.telephone})]}),e("div",{className:"grid gap-1 text-sm font-semibold",children:[e("label",{htmlFor:"appel-moment",children:"Moment pour l’appel"}),e("input",{id:"appel-moment",name:"moment",required:!0,placeholder:"Aujourd’hui, en fin de journée","aria-invalid":!!l.moment,"aria-describedby":l.moment?"appel-moment-erreur":void 0,className:"font-normal text-secondary border border-gray-300 rounded-lg px-3 py-2"}),l.moment&&e("p",{id:"appel-moment-erreur",className:"font-normal text-red-200",children:l.moment})]}),e("button",{type:"submit",className:"btn-anim px-5 py-3 rounded-full bg-white text-secondary font-semibold",children:"Demander l’appel"}),C&&e("p",{className:"text-sm text-white",role:"status",children:["La demande d’appel est partie vers ",i.email,"."]}),L&&e("p",{className:"text-sm text-red-200",role:"alert",children:L})]})]})]})},O=({compact:n=!1,showDiagnostic:b=!0,showCallback:v=!0})=>{const m=i.email?.trim()||"",x=m?`mailto:${m}`:"#";return e("section",{id:"contact",className:`
        py-12
        bg-[#f7f7f8]
        text-secondary
        relative
        overflow-hidden
      `,children:[e(f.div,{animate:{rotate:360},transition:{duration:50,repeat:1/0,ease:"linear"},className:`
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
        `}),e(f.div,{animate:{rotate:-360},transition:{duration:60,repeat:1/0,ease:"linear"},className:`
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
        `,children:[e(f.h2,{initial:{opacity:1,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.2},className:`
            text-3xl
            font-heading
            font-bold
            mb-8
          `,children:n?"Contact":"Demander un devis"}),e(f.p,{initial:{opacity:1},whileInView:{opacity:1},viewport:{once:!0,amount:.2},transition:{delay:.2},className:`
            text-gray-600
            mb-12
            max-w-2xl
            mx-auto

            text-lg
            leading-relaxed
          `,children:n?"Décrivez le projet.":"Décrivez le projet, ou utilisez le numéro affiché en haut de page."}),e(f.div,{initial:{opacity:1,scale:.9},whileInView:{opacity:1,scale:1},viewport:{once:!0,amount:.2},transition:{delay:.4},className:`
            flex
            justify-center
            gap-6
            sm:gap-8
            mb-12
          `,children:i.socials.map(o=>e("a",{href:o.url,target:"_blank",rel:"noopener noreferrer",className:`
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
              `,"aria-label":`Me suivre sur ${o.name}`,children:e(o.icon,{size:24,className:"text-secondary"})},o.name))}),n?null:e("div",{className:"flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 mb-4",children:[e(f.a,{whileHover:{scale:1.05},whileTap:{scale:.95},href:x,onClick:o=>{m||(o.preventDefault(),alert("Veuillez configurer votre adresse email dans constants.ts"))},className:"btn-anim inline-flex items-center justify-center px-8 py-4 bg-primary text-white font-bold rounded-full hover:bg-[#5b3ad6] transition-all shadow-lg hover:shadow-primary/50 text-lg focus:outline-none focus:ring-2 focus:ring-white",children:"Écrire pour un devis"}),e("a",{href:i.phoneHref,className:"btn-anim btn-call inline-flex items-center justify-center px-8 py-4 bg-secondary text-white font-bold rounded-full text-lg",children:["Appeler le ",i.phone]})]}),e(B,{compact:n,showDiagnostic:b,showCallback:v})]})]})};export{O as default};
//# sourceMappingURL=Contact-DGS1alFG.js.map
