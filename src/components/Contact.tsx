import React from 'react';
import { PERSONAL_INFO } from '../constants';
import QuoteForm from './QuoteForm';
import { motion } from 'framer-motion';


const Contact: React.FC<{ compact?: boolean; showDevis?: boolean; showDiagnostic?: boolean; showCallback?: boolean; showDetails?: boolean }> = ({
  compact = false,
  showDevis = true,
  showDiagnostic = true,
  showCallback = true,
  showDetails = true,
}) => {


  const email = PERSONAL_INFO.email?.trim() || '';

  const mailLink = email
    ? `mailto:${email}`
    : '#';



  return (

    <section
      id="contact"
      className="
        py-4
        bg-[#f7f7f8]
        text-secondary
        relative
        overflow-hidden
      "
    >


      {/* Cercle animé haut gauche */}

      <motion.div

        animate={{
          rotate:360
        }}

        transition={{
          duration:50,
          repeat:Infinity,
          ease:"linear"
        }}

        className="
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
        "

      />



      {/* Cercle animé bas droite */}

      <motion.div

        animate={{
          rotate:-360
        }}

        transition={{
          duration:60,
          repeat:Infinity,
          ease:"linear"
        }}

        className="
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
        "

      />






      <div

        className="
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
        "

      >





        <motion.h2


          initial={{
            opacity:1,
            y:20
          }}


          whileInView={{
            opacity:1,
            y:0
          }}


          viewport={{
            once:true,
            amount:0.2
          }}


          className="
            text-2xl
            sm:text-3xl
            font-heading
            font-bold
            mb-2
          "

        >

          {compact ? (showDiagnostic && !showDevis ? "Demander un diagnostic ciblé" : "Contact") : "Contact"}

        </motion.h2>







        <motion.p


          initial={{
            opacity:1
          }}


          whileInView={{
            opacity:1
          }}


          viewport={{
            once:true,
            amount:0.2
          }}


          transition={{
            delay:0.2
          }}


          className="
            text-gray-600
            mb-3
            max-w-2xl
            mx-auto

            text-base
            leading-relaxed
          "

        >

          {compact
            ? showDiagnostic && !showDevis
              ? "Indiquez le site à vérifier."
              : "Décrivez le projet."
            : "Décrivez le projet."}

        </motion.p>

        {showDetails ? (
        <>
        <p className="text-secondary font-semibold mb-1">EVLE-Création</p>
        <p className="text-gray-700 mb-1">
          Téléphone{" "}
          <a href={PERSONAL_INFO.phoneHref} className="text-primary font-semibold">
            {PERSONAL_INFO.phone}
          </a>
        </p>
        <p className="text-gray-700 mb-1">
          E-mail{" "}
          <a href={mailLink} className="text-primary font-semibold">
            {email}
          </a>
        </p>
        <p className="text-gray-700 mb-1">
          Site{" "}
          <a href="https://evle-dev.fr/" className="text-primary font-semibold">
            evle-dev.fr
          </a>
        </p>
        <p className="text-gray-700 mb-3">
          <a
            href={PERSONAL_INFO.googleMaps}
            className="text-primary font-semibold"
            target="_blank"
            rel="noopener noreferrer"
          >
            Voir la fiche Google
          </a>
          {" · "}
          <a
            href={PERSONAL_INFO.googleMaps}
            className="text-primary font-semibold"
            target="_blank"
            rel="noopener noreferrer"
          >
            Voir sur Google Maps
          </a>
        </p>
        </>
        ) : null}









        {showDetails ? (
        <motion.div


          initial={{
            opacity:1,
            scale:0.9
          }}


          whileInView={{
            opacity:1,
            scale:1
          }}


          viewport={{
            once:true,
            amount:0.2
          }}


          transition={{
            delay:0.4
          }}


          className="
            flex
            justify-center
            gap-6
            sm:gap-8
            mb-3
          "

        >




          {PERSONAL_INFO.socials.map((social)=>(


            <a


              key={social.name}


              href={social.url}


              target="_blank"


              rel="noopener noreferrer"


              className="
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
              "


              aria-label={`Me suivre sur ${social.name}`}

            >



              <social.icon

                size={24}

                className="text-secondary"

              />



            </a>



          ))}



        </motion.div>
        ) : null}









        {compact ? null : (
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 mb-4">
        <motion.a
          whileHover={{
            scale:1.05
          }}
          whileTap={{
            scale:0.95
          }}
          href={mailLink}



          onClick={(event)=>{


            if(!email){


              event.preventDefault();


              alert(
                "Veuillez configurer votre adresse email dans constants.ts"
              );


            }


          }}



          className="btn-anim inline-flex items-center justify-center px-8 py-4 bg-primary text-white font-bold rounded-full hover:bg-[#5b3ad6] transition-all shadow-lg hover:shadow-primary/50 text-lg focus:outline-none focus:ring-2 focus:ring-white"
        >
          Écrire pour un devis
        </motion.a>
        </div>
        )}

        <p className="mb-3">
          <a
            href={PERSONAL_INFO.googleReviews}
            className="btn-anim avis-btn-secondary inline-flex items-center justify-center px-5 py-3 rounded-full font-semibold"
            target="_blank"
            rel="noopener noreferrer"
          >
            Laisser un avis sur Google
          </a>
        </p>

        <QuoteForm compact={compact} showDevis={showDevis} showDiagnostic={showDiagnostic} showCallback={showCallback} />





      </div>



    </section>


  );

};



export default Contact;