import{d as m,u as e,P as r}from"./index-CwabN4BE.js";import{m as f}from"./motion-shim-i26H-vbI.js";async function y(s,v){const c=await fetch(`https://formsubmit.co/ajax/${r.email}`,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({_subject:s,_template:"table",_captcha:"false",...v})}),p=await c.json(),d=p.success===!0||p.success==="true";if(!c.ok||!d){const x=p.message||"";throw/activat/i.test(x)?new Error(`Le formulaire doit d’abord être activé. Un e-mail a été envoyé à ${r.email}. Ouvrez-le, cliquez sur Activer, puis renvoyez le formulaire.`):new Error(x||"Le message n’a pas pu partir.")}return p.message||""}const b="font-normal border border-gray-300 rounded-lg px-3 py-2";function o(s,v){return s.trim()?"":`${v} est obligatoire.`}const F=({compact:s=!1,showDiagnostic:v=!0})=>{const[c,p]=m(!1),[d,x]=m(!1),[D,z]=m(!1),[a,C]=m({}),[i,j]=m({}),[n,A]=m({}),[N,w]=m(""),[S,E]=m(""),[L,q]=m("");return e("div",{className:"mt-10 grid gap-8 max-w-xl mx-auto text-left",children:[e("form",{id:"devis",noValidate:!0,className:"scroll-mt-28 bg-white border border-gray-200 rounded-2xl p-5 sm:p-8 shadow-sm",onSubmit:async u=>{u.preventDefault();const g=u.currentTarget,t=new FormData(g),l={nom:o(String(t.get("nom")||""),"Le nom"),email:o(String(t.get("email")||""),"L’e-mail"),activite:o(String(t.get("activite")||""),"L’activité"),message:o(String(t.get("message")||""),"Le projet")};if(l.email===""&&!String(t.get("email")||"").includes("@")&&(l.email="Indiquez une adresse e-mail valide."),C(l),!Object.values(l).some(Boolean)){w("");try{await y("EVLE-Création — Demande de devis",{Demande:"devis",Nom:String(t.get("nom")||""),Email:String(t.get("email")||""),Activité:String(t.get("activite")||""),Projet:String(t.get("message")||""),_replyto:String(t.get("email")||"")}),p(!0),g.reset()}catch(h){w(h instanceof Error?h.message:"Le message n’a pas pu partir.")}}},children:[e("h3",{className:"text-xl font-heading font-bold text-secondary mb-2",children:"Demander un devis"}),e("p",{className:"text-sm text-gray-700 mb-6",children:s?`Décrivez le projet. Le message part vers ${r.email}.`:`Site vitrine à partir de 500 €, boutique à partir de 1 200 €, reprise 250 €. Décrivez le projet. Le message part vers ${r.email}.`}),e("div",{className:"grid gap-4",children:[e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"devis-nom",children:"Nom"}),e("input",{id:"devis-nom",name:"nom",required:!0,autoComplete:"name","aria-invalid":!!a.nom,"aria-describedby":a.nom?"devis-nom-erreur":void 0,className:b}),a.nom&&e("p",{id:"devis-nom-erreur",className:"font-normal text-red-700",children:a.nom})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"devis-email",children:"E-mail"}),e("input",{id:"devis-email",name:"email",type:"email",required:!0,autoComplete:"email","aria-invalid":!!a.email,"aria-describedby":a.email?"devis-email-erreur":void 0,className:b}),a.email&&e("p",{id:"devis-email-erreur",className:"font-normal text-red-700",children:a.email})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"devis-activite",children:"Activité"}),e("input",{id:"devis-activite",name:"activite",required:!0,autoComplete:"organization","aria-invalid":!!a.activite,"aria-describedby":a.activite?"devis-activite-erreur":void 0,className:b}),a.activite&&e("p",{id:"devis-activite-erreur",className:"font-normal text-red-700",children:a.activite})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"devis-message",children:"Le projet"}),e("textarea",{id:"devis-message",name:"message",required:!0,rows:5,"aria-invalid":!!a.message,"aria-describedby":a.message?"devis-message-erreur":void 0,className:b}),a.message&&e("p",{id:"devis-message-erreur",className:"font-normal text-red-700",children:a.message})]}),e("button",{type:"submit",className:"btn-anim px-5 py-3 rounded-full bg-primary text-white font-semibold",children:"Envoyer le devis"}),c&&e("p",{className:"text-sm text-gray-700",role:"status",children:["La demande de devis est partie vers ",r.email,"."]}),N&&e("p",{className:"text-sm text-red-700",role:"alert",children:N})]})]}),v?e("form",{id:"audit",noValidate:!0,className:"scroll-mt-28 bg-white border border-gray-200 rounded-2xl p-5 sm:p-8 shadow-sm",onSubmit:async u=>{u.preventDefault();const g=u.currentTarget,t=new FormData(g),l={nom:o(String(t.get("nom")||""),"Le nom"),email:o(String(t.get("email")||""),"L’e-mail"),site:o(String(t.get("site")||""),"L’adresse du site"),probleme:o(String(t.get("probleme")||""),"Ce qu’il faut vérifier")};if(l.email===""&&!String(t.get("email")||"").includes("@")&&(l.email="Indiquez une adresse e-mail valide."),j(l),!Object.values(l).some(Boolean)){E("");try{await y("EVLE-Création — Demande de diagnostic ciblé",{Demande:"diagnostic ciblé",Nom:String(t.get("nom")||""),Email:String(t.get("email")||""),Site:String(t.get("site")||""),Problème:String(t.get("probleme")||""),_replyto:String(t.get("email")||"")}),x(!0),g.reset()}catch(h){E(h instanceof Error?h.message:"Le message n’a pas pu partir.")}}},children:[e("h3",{className:"text-xl font-heading font-bold text-secondary mb-2",children:"Demander un diagnostic ciblé — 150 €"}),e("p",{className:"text-sm text-gray-700 mb-6",children:["Le diagnostic ciblé à 150 € sert à voir pourquoi le site n’attire pas d’appels. Inclus : lecture du parcours, contrôle des accès, des formulaires et du HTTPS, puis liste des corrections. Non inclus : les corrections elles-mêmes, la refonte et toute promesse de sécurité absolue.",s?`Indiquez le site ci-dessous, ou appelez le ${r.phone}. Le message part vers ${r.email}.`:`Appelez le ${r.phone}, ou indiquez le site ci-dessous. Le message part vers ${r.email}.`]}),e("div",{className:"grid gap-4",children:[e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"audit-nom",children:"Nom"}),e("input",{id:"audit-nom",name:"nom",required:!0,autoComplete:"name","aria-invalid":!!i.nom,"aria-describedby":i.nom?"audit-nom-erreur":void 0,className:b}),i.nom&&e("p",{id:"audit-nom-erreur",className:"font-normal text-red-700",children:i.nom})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"audit-email",children:"E-mail"}),e("input",{id:"audit-email",name:"email",type:"email",required:!0,autoComplete:"email","aria-invalid":!!i.email,"aria-describedby":i.email?"audit-email-erreur":void 0,className:b}),i.email&&e("p",{id:"audit-email-erreur",className:"font-normal text-red-700",children:i.email})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"audit-site",children:"Adresse du site"}),e("input",{id:"audit-site",name:"site",type:"url",required:!0,placeholder:"https://",autoComplete:"url","aria-invalid":!!i.site,"aria-describedby":i.site?"audit-site-erreur":void 0,className:b}),i.site&&e("p",{id:"audit-site-erreur",className:"font-normal text-red-700",children:i.site})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"audit-probleme",children:"Ce qu’il faut vérifier"}),e("textarea",{id:"audit-probleme",name:"probleme",required:!0,rows:4,"aria-invalid":!!i.probleme,"aria-describedby":i.probleme?"audit-probleme-erreur":void 0,className:b}),i.probleme&&e("p",{id:"audit-probleme-erreur",className:"font-normal text-red-700",children:i.probleme})]}),e("button",{type:"submit",className:"btn-anim px-5 py-3 rounded-full bg-primary text-white font-semibold",children:"Envoyer le diagnostic"}),d&&e("p",{className:"text-sm text-gray-700",role:"status",children:["La demande de diagnostic est partie vers ",r.email,"."]}),S&&e("p",{className:"text-sm text-red-700",role:"alert",children:S})]})]}):null,s?null:e("form",{id:"appel",noValidate:!0,className:"scroll-mt-28 bg-[#1A1A1A] text-white rounded-2xl p-5 sm:p-8 shadow-sm",onSubmit:async u=>{u.preventDefault();const g=u.currentTarget,t=new FormData(g),l={nom:o(String(t.get("nom")||""),"Le nom"),telephone:o(String(t.get("telephone")||""),"Le numéro à appeler"),moment:o(String(t.get("moment")||""),"Le moment pour l’appel")};if(A(l),!Object.values(l).some(Boolean)){q("");try{await y("EVLE-Création — Demande d'appel",{Demande:"appel",Nom:String(t.get("nom")||""),Téléphone:String(t.get("telephone")||""),Moment:String(t.get("moment")||"")}),z(!0),g.reset()}catch(h){q(h instanceof Error?h.message:"Le message n’a pas pu partir.")}}},children:[e("h3",{className:"text-xl font-heading font-bold mb-2",children:"Appeler"}),e("p",{className:"text-sm text-white mb-6",children:["Appelez le ",e("a",{href:r.phoneHref,className:"underline font-semibold",children:r.phone}),". Ou laissez le numéro sur lequel vous voulez être rappelé."]}),e("div",{className:"grid gap-4",children:[e("div",{className:"grid gap-1 text-sm font-semibold",children:[e("label",{htmlFor:"appel-nom",children:"Nom"}),e("input",{id:"appel-nom",name:"nom",required:!0,autoComplete:"name","aria-invalid":!!n.nom,"aria-describedby":n.nom?"appel-nom-erreur":void 0,className:"font-normal text-secondary border border-gray-300 rounded-lg px-3 py-2"}),n.nom&&e("p",{id:"appel-nom-erreur",className:"font-normal text-red-200",children:n.nom})]}),e("div",{className:"grid gap-1 text-sm font-semibold",children:[e("label",{htmlFor:"appel-telephone",children:"Numéro à appeler"}),e("input",{id:"appel-telephone",name:"telephone",type:"tel",required:!0,autoComplete:"tel","aria-invalid":!!n.telephone,"aria-describedby":n.telephone?"appel-telephone-erreur":void 0,className:"font-normal text-secondary border border-gray-300 rounded-lg px-3 py-2"}),n.telephone&&e("p",{id:"appel-telephone-erreur",className:"font-normal text-red-200",children:n.telephone})]}),e("div",{className:"grid gap-1 text-sm font-semibold",children:[e("label",{htmlFor:"appel-moment",children:"Moment pour l’appel"}),e("input",{id:"appel-moment",name:"moment",required:!0,placeholder:"Aujourd’hui, en fin de journée","aria-invalid":!!n.moment,"aria-describedby":n.moment?"appel-moment-erreur":void 0,className:"font-normal text-secondary border border-gray-300 rounded-lg px-3 py-2"}),n.moment&&e("p",{id:"appel-moment-erreur",className:"font-normal text-red-200",children:n.moment})]}),e("button",{type:"submit",className:"btn-anim px-5 py-3 rounded-full bg-white text-secondary font-semibold",children:"Demander l’appel"}),D&&e("p",{className:"text-sm text-white",role:"status",children:["La demande d’appel est partie vers ",r.email,"."]}),L&&e("p",{className:"text-sm text-red-200",role:"alert",children:L})]})]})]})},I=({compact:s=!1,showDiagnostic:v=!0})=>{const c=r.email?.trim()||"",p=c?`mailto:${c}`:"#";return e("section",{id:"contact",className:`
        py-24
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
        `,children:[e(f.h2,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.2},className:`
            text-3xl
            font-heading
            font-bold
            mb-8
          `,children:"Demander un devis"}),e(f.p,{initial:{opacity:0},whileInView:{opacity:1},viewport:{once:!0,amount:.2},transition:{delay:.2},className:`
            text-gray-600
            mb-12
            max-w-2xl
            mx-auto

            text-lg
            leading-relaxed
          `,children:s?`Décrivez le projet, ou appelez le ${r.phone}.`:`Site vitrine à partir de 500 €, boutique à partir de 1 200 €, reprise 250 €, diagnostic ciblé 150 €. Chaque tarif indique ce qui est inclus et ce qui ne l’est pas. Appelez le ${r.phone} pour en parler.`}),e(f.div,{initial:{opacity:0,scale:.9},whileInView:{opacity:1,scale:1},viewport:{once:!0,amount:.2},transition:{delay:.4},className:`
            flex
            justify-center
            gap-6
            sm:gap-8
            mb-12
          `,children:r.socials.map(d=>e("a",{href:d.url,target:"_blank",rel:"noopener noreferrer",className:`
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
              `,"aria-label":`Me suivre sur ${d.name}`,children:e(d.icon,{size:24,className:"text-secondary"})},d.name))}),s?null:e("div",{className:"flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 mb-4",children:[e(f.a,{whileHover:{scale:1.05},whileTap:{scale:.95},href:p,onClick:d=>{c||(d.preventDefault(),alert("Veuillez configurer votre adresse email dans constants.ts"))},className:"btn-anim inline-flex items-center justify-center px-8 py-4 bg-primary text-white font-bold rounded-full hover:bg-[#5b3ad6] transition-all shadow-lg hover:shadow-primary/50 text-lg focus:outline-none focus:ring-2 focus:ring-white",children:"Écrire pour un devis"}),e("a",{href:r.phoneHref,className:"btn-anim btn-call inline-flex items-center justify-center px-8 py-4 bg-secondary text-white font-bold rounded-full text-lg",children:["Appeler le ",r.phone]})]}),e(F,{compact:s,showDiagnostic:v})]})]})};export{I as default};
//# sourceMappingURL=Contact-CJMSc8vK.js.map
