import{d as m,u as e,P as i}from"./index-CGJZLM29.js";import{m as v}from"./motion-shim-uRQG1iB4.js";async function y(d,h){const s=await fetch(`https://formsubmit.co/ajax/${i.email}`,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({_subject:d,_template:"table",_captcha:"false",...h})}),b=await s.json(),x=b.success===!0||b.success==="true";if(!s.ok||!x){const f=b.message||"";throw/activat/i.test(f)?new Error(`Le formulaire doit d’abord être activé. Un e-mail a été envoyé à ${i.email}. Ouvrez-le, cliquez sur Activer, puis renvoyez le formulaire.`):new Error(f||"Le message n’a pas pu partir.")}return b.message||""}const g="font-normal border border-gray-300 rounded-lg px-3 py-2";function o(d,h){return d.trim()?"":`${h} est obligatoire.`}const z=()=>{const[d,h]=m(!1),[s,b]=m(!1),[x,f]=m(!1),[a,A]=m({}),[r,C]=m({}),[n,D]=m({}),[N,w]=m(""),[S,E]=m(""),[q,L]=m("");return e("div",{className:"mt-10 grid gap-8 max-w-xl mx-auto text-left",children:[e("form",{id:"devis",noValidate:!0,className:"scroll-mt-28 bg-white border border-gray-200 rounded-2xl p-5 sm:p-8 shadow-sm",onSubmit:async c=>{c.preventDefault();const u=c.currentTarget,t=new FormData(u),l={nom:o(String(t.get("nom")||""),"Le nom"),email:o(String(t.get("email")||""),"L’e-mail"),activite:o(String(t.get("activite")||""),"L’activité"),message:o(String(t.get("message")||""),"Le projet")};if(l.email===""&&!String(t.get("email")||"").includes("@")&&(l.email="Indiquez une adresse e-mail valide."),A(l),!Object.values(l).some(Boolean)){w("");try{await y("EVLE-Création — Demande de devis",{Demande:"devis",Nom:String(t.get("nom")||""),Email:String(t.get("email")||""),Activité:String(t.get("activite")||""),Projet:String(t.get("message")||""),_replyto:String(t.get("email")||"")}),h(!0),u.reset()}catch(p){w(p instanceof Error?p.message:"Le message n’a pas pu partir.")}}},children:[e("h3",{className:"text-xl font-heading font-bold text-secondary mb-2",children:"Demander un devis"}),e("p",{className:"text-sm text-gray-700 mb-6",children:["Site vitrine à partir de 500 €, boutique à partir de 1 200 €, reprise 250 €. Appelez-moi maintenant : il vous faut un site qui convertit vos visiteurs en clients. Décrivez le projet. Le message part vers ",i.email,"."]}),e("div",{className:"grid gap-4",children:[e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"devis-nom",children:"Nom"}),e("input",{id:"devis-nom",name:"nom",required:!0,autoComplete:"name","aria-invalid":!!a.nom,"aria-describedby":a.nom?"devis-nom-erreur":void 0,className:g}),a.nom&&e("p",{id:"devis-nom-erreur",className:"font-normal text-red-700",children:a.nom})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"devis-email",children:"E-mail"}),e("input",{id:"devis-email",name:"email",type:"email",required:!0,autoComplete:"email","aria-invalid":!!a.email,"aria-describedby":a.email?"devis-email-erreur":void 0,className:g}),a.email&&e("p",{id:"devis-email-erreur",className:"font-normal text-red-700",children:a.email})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"devis-activite",children:"Activité"}),e("input",{id:"devis-activite",name:"activite",required:!0,autoComplete:"organization","aria-invalid":!!a.activite,"aria-describedby":a.activite?"devis-activite-erreur":void 0,className:g}),a.activite&&e("p",{id:"devis-activite-erreur",className:"font-normal text-red-700",children:a.activite})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"devis-message",children:"Le projet"}),e("textarea",{id:"devis-message",name:"message",required:!0,rows:5,"aria-invalid":!!a.message,"aria-describedby":a.message?"devis-message-erreur":void 0,className:g}),a.message&&e("p",{id:"devis-message-erreur",className:"font-normal text-red-700",children:a.message})]}),e("button",{type:"submit",className:"btn-anim px-5 py-3 rounded-full bg-primary text-white font-semibold",children:"Envoyer le devis"}),d&&e("p",{className:"text-sm text-gray-700",role:"status",children:["La demande de devis est partie vers ",i.email,"."]}),N&&e("p",{className:"text-sm text-red-700",role:"alert",children:N})]})]}),e("form",{id:"audit",noValidate:!0,className:"scroll-mt-28 bg-white border border-gray-200 rounded-2xl p-5 sm:p-8 shadow-sm",onSubmit:async c=>{c.preventDefault();const u=c.currentTarget,t=new FormData(u),l={nom:o(String(t.get("nom")||""),"Le nom"),email:o(String(t.get("email")||""),"L’e-mail"),site:o(String(t.get("site")||""),"L’adresse du site"),probleme:o(String(t.get("probleme")||""),"Ce qu’il faut vérifier")};if(l.email===""&&!String(t.get("email")||"").includes("@")&&(l.email="Indiquez une adresse e-mail valide."),C(l),!Object.values(l).some(Boolean)){E("");try{await y("EVLE-Création — Demande de diagnostic ciblé",{Demande:"diagnostic ciblé",Nom:String(t.get("nom")||""),Email:String(t.get("email")||""),Site:String(t.get("site")||""),Problème:String(t.get("probleme")||""),_replyto:String(t.get("email")||"")}),b(!0),u.reset()}catch(p){E(p instanceof Error?p.message:"Le message n’a pas pu partir.")}}},children:[e("h3",{className:"text-xl font-heading font-bold text-secondary mb-2",children:"Demander un diagnostic ciblé — 150 €"}),e("p",{className:"text-sm text-gray-700 mb-6",children:["Le diagnostic ciblé à 150 € sert à voir pourquoi le site n’attire pas d’appels. Inclus : lecture du parcours, contrôle des accès, des formulaires et du HTTPS, puis liste des corrections. Non inclus : les corrections elles-mêmes, la refonte et toute promesse de sécurité absolue. Un beau site et un bon référencement ne suffisent pas. Appelez-moi maintenant : il vous faut un site qui convertit vos visiteurs en clients. Appelez le ",i.phone," tout de suite, ou indiquez le site ci-dessous. Le message part vers ",i.email,"."]}),e("div",{className:"grid gap-4",children:[e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"audit-nom",children:"Nom"}),e("input",{id:"audit-nom",name:"nom",required:!0,autoComplete:"name","aria-invalid":!!r.nom,"aria-describedby":r.nom?"audit-nom-erreur":void 0,className:g}),r.nom&&e("p",{id:"audit-nom-erreur",className:"font-normal text-red-700",children:r.nom})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"audit-email",children:"E-mail"}),e("input",{id:"audit-email",name:"email",type:"email",required:!0,autoComplete:"email","aria-invalid":!!r.email,"aria-describedby":r.email?"audit-email-erreur":void 0,className:g}),r.email&&e("p",{id:"audit-email-erreur",className:"font-normal text-red-700",children:r.email})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"audit-site",children:"Adresse du site"}),e("input",{id:"audit-site",name:"site",type:"url",required:!0,placeholder:"https://",autoComplete:"url","aria-invalid":!!r.site,"aria-describedby":r.site?"audit-site-erreur":void 0,className:g}),r.site&&e("p",{id:"audit-site-erreur",className:"font-normal text-red-700",children:r.site})]}),e("div",{className:"grid gap-1 text-sm font-semibold text-secondary",children:[e("label",{htmlFor:"audit-probleme",children:"Ce qu’il faut vérifier"}),e("textarea",{id:"audit-probleme",name:"probleme",required:!0,rows:4,"aria-invalid":!!r.probleme,"aria-describedby":r.probleme?"audit-probleme-erreur":void 0,className:g}),r.probleme&&e("p",{id:"audit-probleme-erreur",className:"font-normal text-red-700",children:r.probleme})]}),e("button",{type:"submit",className:"btn-anim px-5 py-3 rounded-full bg-primary text-white font-semibold",children:"Envoyer le diagnostic"}),s&&e("p",{className:"text-sm text-gray-700",role:"status",children:["La demande de diagnostic est partie vers ",i.email,"."]}),S&&e("p",{className:"text-sm text-red-700",role:"alert",children:S})]})]}),e("form",{id:"appel",noValidate:!0,className:"scroll-mt-28 bg-[#1A1A1A] text-white rounded-2xl p-5 sm:p-8 shadow-sm",onSubmit:async c=>{c.preventDefault();const u=c.currentTarget,t=new FormData(u),l={nom:o(String(t.get("nom")||""),"Le nom"),telephone:o(String(t.get("telephone")||""),"Le numéro à appeler"),moment:o(String(t.get("moment")||""),"Le moment pour l’appel")};if(D(l),!Object.values(l).some(Boolean)){L("");try{await y("EVLE-Création — Demande d'appel",{Demande:"appel",Nom:String(t.get("nom")||""),Téléphone:String(t.get("telephone")||""),Moment:String(t.get("moment")||"")}),f(!0),u.reset()}catch(p){L(p instanceof Error?p.message:"Le message n’a pas pu partir.")}}},children:[e("h3",{className:"text-xl font-heading font-bold mb-2",children:"Appeler"}),e("p",{className:"text-sm text-white mb-6",children:["Appelez le ",e("a",{href:i.phoneHref,className:"underline font-semibold",children:i.phone}),". Ou laissez le numéro sur lequel vous voulez être rappelé."]}),e("div",{className:"grid gap-4",children:[e("div",{className:"grid gap-1 text-sm font-semibold",children:[e("label",{htmlFor:"appel-nom",children:"Nom"}),e("input",{id:"appel-nom",name:"nom",required:!0,autoComplete:"name","aria-invalid":!!n.nom,"aria-describedby":n.nom?"appel-nom-erreur":void 0,className:"font-normal text-secondary border border-gray-300 rounded-lg px-3 py-2"}),n.nom&&e("p",{id:"appel-nom-erreur",className:"font-normal text-red-200",children:n.nom})]}),e("div",{className:"grid gap-1 text-sm font-semibold",children:[e("label",{htmlFor:"appel-telephone",children:"Numéro à appeler"}),e("input",{id:"appel-telephone",name:"telephone",type:"tel",required:!0,autoComplete:"tel","aria-invalid":!!n.telephone,"aria-describedby":n.telephone?"appel-telephone-erreur":void 0,className:"font-normal text-secondary border border-gray-300 rounded-lg px-3 py-2"}),n.telephone&&e("p",{id:"appel-telephone-erreur",className:"font-normal text-red-200",children:n.telephone})]}),e("div",{className:"grid gap-1 text-sm font-semibold",children:[e("label",{htmlFor:"appel-moment",children:"Moment pour l’appel"}),e("input",{id:"appel-moment",name:"moment",required:!0,placeholder:"Aujourd’hui, en fin de journée","aria-invalid":!!n.moment,"aria-describedby":n.moment?"appel-moment-erreur":void 0,className:"font-normal text-secondary border border-gray-300 rounded-lg px-3 py-2"}),n.moment&&e("p",{id:"appel-moment-erreur",className:"font-normal text-red-200",children:n.moment})]}),e("button",{type:"submit",className:"btn-anim px-5 py-3 rounded-full bg-white text-secondary font-semibold",children:"Demander l’appel"}),x&&e("p",{className:"text-sm text-white",role:"status",children:["La demande d’appel est partie vers ",i.email,"."]}),q&&e("p",{className:"text-sm text-red-200",role:"alert",children:q})]})]})]})},B=()=>{const d=i.email?.trim()||"",h=d?`mailto:${d}`:"#";return e("section",{id:"contact",className:`
        py-24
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

          text-center

          relative
          z-10
        `,children:[e(v.h2,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.2},className:`
            text-3xl
            font-heading
            font-bold
            mb-8
          `,children:"Demander un devis"}),e(v.p,{initial:{opacity:0},whileInView:{opacity:1},viewport:{once:!0,amount:.2},transition:{delay:.2},className:`
            text-gray-600
            mb-12
            max-w-2xl
            mx-auto

            text-lg
            leading-relaxed
          `,children:["Site vitrine à partir de 500 €, boutique à partir de 1 200 €, reprise 250 €, diagnostic ciblé 150 €. Chaque tarif indique ce qui est inclus et ce qui ne l’est pas. Appelez-moi maintenant : il vous faut un site qui convertit vos visiteurs en clients. Appelez le ",i.phone," maintenant, on en parle tout de suite."]}),e(v.div,{initial:{opacity:0,scale:.9},whileInView:{opacity:1,scale:1},viewport:{once:!0,amount:.2},transition:{delay:.4},className:`
            flex
            justify-center
            gap-6
            sm:gap-8
            mb-12
          `,children:i.socials.map(s=>e("a",{href:s.url,target:"_blank",rel:"noopener noreferrer",className:`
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
              `,"aria-label":`Me suivre sur ${s.name}`,children:e(s.icon,{size:24,className:"text-secondary"})},s.name))}),e("div",{className:"flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 mb-4",children:[e(v.a,{whileHover:{scale:1.05},whileTap:{scale:.95},href:h,onClick:s=>{d||(s.preventDefault(),alert("Veuillez configurer votre adresse email dans constants.ts"))},className:"btn-anim inline-flex items-center justify-center px-8 py-4 bg-primary text-white font-bold rounded-full hover:bg-[#5b3ad6] transition-all shadow-lg hover:shadow-primary/50 text-lg focus:outline-none focus:ring-2 focus:ring-white",children:"Écrire pour un devis"}),e("a",{href:i.phoneHref,className:"btn-anim btn-call inline-flex items-center justify-center px-8 py-4 bg-secondary text-white font-bold rounded-full text-lg",children:["Appeler le ",i.phone]})]}),e(z,{})]})]})};export{B as default};
//# sourceMappingURL=Contact-EzgHYFry.js.map
