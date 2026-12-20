import React from 'react';
import { PERSONAL_INFO } from '../constants';
import QuoteForm from './QuoteForm';
import { motion } from 'framer-motion';


const Contact: React.FC<{ compact?: boolean; showDiagnostic?: boolean }> = ({
  compact = false,
  showDiagnostic = true,
}) => {


  const email = PERSONAL_INFO.email?.trim() || '';

  const mailLink = email
    ? `mailto:${email}`
    : '#';



  return (

    <section
      id="contact"
      className="
        py-24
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

          text-center

          relative
          z-10
        "

      >





        <motion.h2


          initial={{
            opacity:0,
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
            text-3xl
            font-heading
            font-bold
            mb-8
          "

        >

          Demander un devis

        </motion.h2>







        <motion.p


          initial={{
            opacity:0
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
            mb-12
            max-w-2xl
            mx-auto

            text-lg
            leading-relaxed
          "

        >

          {compact
            ? `Décrivez le projet, ou appelez le ${PERSONAL_INFO.phone}.`
            : `Site vitrine à partir de 500 €, boutique à partir de 1 200 €, reprise 250 €, diagnostic ciblé 150 €. Chaque tarif indique ce qui est inclus et ce qui ne l’est pas. Appelez le ${PERSONAL_INFO.phone} pour en parler.`}

        </motion.p>









        <motion.div


          initial={{
            opacity:0,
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
            mb-12
          "

        >




          {PERSONAL_INFO.socials.map((social)=>(


            <a


              key={social.name}


              href={social.url}


              target="_blank"


              rel="noopener noreferrer"


              className="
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

        <a
          href={PERSONAL_INFO.phoneHref}
          className="btn-anim btn-call inline-flex items-center justify-center px-8 py-4 bg-secondary text-white font-bold rounded-full text-lg"
        >
          Appeler le {PERSONAL_INFO.phone}
        </a>
        </div>
        )}

        <QuoteForm compact={compact} showDiagnostic={showDiagnostic} />





      </div>



    </section>


  );

};



export default Contact;