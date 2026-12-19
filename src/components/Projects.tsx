import React, { useState } from 'react';
import ExternalLink from 'lucide-react/dist/esm/icons/external-link';
import Github from 'lucide-react/dist/esm/icons/github';
import TrendingUp from 'lucide-react/dist/esm/icons/trending-up';
import CheckCircle2 from 'lucide-react/dist/esm/icons/check-circle-2';
import Play from 'lucide-react/dist/esm/icons/play';

import { PROJECTS } from '../constants';
import { Project, hasLiveDemo } from '../types';

import { motion } from 'framer-motion';

import ProjectGains from './ProjectGains';
import ProjectDemoModal from './ProjectDemoModal';



const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop';



const Projects: React.FC = () => {


  const [activeProject, setActiveProject] =
    useState<Project | null>(null);



  const openDemo = (project: Project) => {
    setActiveProject(project);
  };



  const closeDemo = () => {
    setActiveProject(null);
  };



  const handleImageError = (
    e: React.SyntheticEvent<HTMLImageElement>
  ) => {
    e.currentTarget.src = FALLBACK_IMAGE;
  };



  return (

    <section
      id="projects"
      className="
        py-16
        sm:py-24
        bg-white
        overflow-x-hidden
      "
    >


      <div
        className="
          max-w-7xl
          mx-auto
          px-4
          sm:px-6
          lg:px-8
        "
      >



        <motion.div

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
            relative
            overflow-hidden
            text-center
            mb-16
            rounded-3xl
            px-6
            py-10
            sm:px-10
            sm:py-14
            bg-[#f7f7f8]
            text-secondary
            border
            border-gray-200
          "

        >

          <div className="relative">
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold mb-4">
              Projets techniques
            </h2>

            <p className="max-w-2xl mx-auto text-base sm:text-lg text-gray-600 leading-relaxed">
              Des applications déjà réalisées, avec une démo à ouvrir.
            </p>

          </div>

        </motion.div>





        {/* GRILLE 2 PROJETS PAR LIGNE */}

        <div
          className="
            grid
            grid-cols-1
            md:grid-cols-2
            gap-12
            lg:gap-16
            w-full
          "
        >


          {PROJECTS.map((project,index)=>(



            <motion.article

              key={project.id}

              initial={{
                opacity:0,
                y:30
              }}

              whileInView={{
                opacity:1,
                y:0
              }}

              viewport={{
                once:true,
                amount:0.2
              }}

              transition={{
                delay:index * 0.1
              }}

              className="
                oc-card
                bg-white
                rounded-3xl
                shadow-md
                border
                border-gray-100
                flex
                flex-col
                h-full
                group
                min-w-0
                p-4
                sm:p-6
                gap-6
              "

            >



              <button

                type="button"

                onClick={() => openDemo(project)}

                className="
                  relative
                  w-full
                  aspect-video
                  overflow-hidden
                  rounded-2xl
                  bg-white
                  text-left
                  focus-visible:ring-2
                  focus-visible:ring-primary
                  focus-visible:ring-inset
                "

              >


                <img

                  src={project.image}

                  alt=""

                  width={800}

                  height={450}

                  className="
                    w-full
                    h-full
                    object-cover
                    block
                    transition-transform
                    duration-500
                    group-hover:scale-110
                  "

                  loading="eager"

                  onError={handleImageError}

                />

                <span className="sr-only">{project.title}</span>



                <div
                  className="
                    absolute
                    inset-0
                    bg-black/35
                    opacity-0
                    group-hover:opacity-100
                    transition-opacity
                    duration-300
                    flex
                    items-center
                    justify-center
                  "
                >

                  <span
                    className="
                      inline-flex
                      items-center
                      gap-2
                      px-4
                      py-2.5
                      bg-white/95
                      text-secondary
                      rounded-full
                      font-semibold
                      text-sm
                      shadow-lg
                      transform
                      group-hover:scale-105
                      transition-transform
                    "
                  >

                    <Play
                      size={18}
                      className="text-primary fill-primary"
                    />

                    {hasLiveDemo(project.demoLink)
                      ? 'Voir la démo'
                      : 'Consulter le projet'
                    }

                  </span>


                </div>



                {hasLiveDemo(project.demoLink) && (

                  <span
                    className="
                      absolute
                      top-3
                      right-3
                      px-2.5
                      py-1
                      bg-green-800
                      text-white
                      text-xs
                      font-bold
                      rounded-full
                    "
                  >
                    Démo live
                  </span>

                )}


              </button>
                            <div
                className="
                  pt-2
                  flex-1
                  flex
                  flex-col
                  gap-4
                  min-w-0
                "
              >


                <button

                  type="button"

                  onClick={() => openDemo(project)}

                  className="
                    text-left
                    focus-visible:underline
                  "

                >

                  <h3
                    className="
                      text-2xl
                      font-bold
                      leading-snug
                      text-secondary
                      group-hover:text-primary
                      transition-colors
                    "
                  >

                    {project.title}

                  </h3>


                </button>





                <p
                  className="
                    text-sm
                    text-gray-600
                    leading-relaxed
                  "
                >

                  {project.context}

                </p>





                <div
                  className="
                    flex
                    flex-wrap
                    gap-2
                    mb-4
                  "
                >

                  {project.tags?.map((tag)=>(

                    <span
                      key={tag}
                      className="
                        px-2.5
                        py-0.5
                        bg-blue-50
                        text-blue-700
                        text-xs
                        font-semibold
                        rounded-full
                        border
                        border-blue-100
                      "
                    >

                      {tag}

                    </span>

                  ))}


                </div>





                <p
                  className="
                    text-gray-600
                    flex-grow
                    text-base
                    leading-7
                    break-words
                  "
                >

                  {project.description}

                </p>






                {project.gains && (

                  <div
                    className="
                      mb-4
                      hidden
                      md:block
                    "
                  >

                    <ProjectGains gains={project.gains}/>

                  </div>

                )}






                <div
                  className="
                    mb-4
                    sm:mb-6
                    p-3
                    sm:p-4
                    bg-gray-50
                    rounded-lg
                    text-sm
                    space-y-3
                    border
                    border-gray-100
                  "
                >



                  <div className="flex gap-2 items-start">

                    <CheckCircle2
                      size={16}
                      className="
                        text-green-600
                        mt-0.5
                        shrink-0
                      "
                    />


                    <p>

                      <span className="font-bold text-secondary">
                        Objectif :
                      </span>{' '}

                      {project.objectives}

                    </p>


                  </div>





                  <div className="flex gap-2 items-start">


                    <CheckCircle2
                      size={16}
                      className="
                        text-primary
                        mt-0.5
                        shrink-0
                      "
                    />


                    <p>

                      <span className="font-bold text-secondary">
                        Résultat :
                      </span>{' '}

                      {project.results}

                    </p>


                  </div>






                  <div
                    className="
                      pt-3
                      mt-3
                      border-t
                      border-gray-200
                      hidden
                      sm:block
                    "
                  >


                    <div
                      className="
                        flex
                        items-center
                        gap-2
                        text-accent
                        font-bold
                        mb-1
                      "
                    >

                      <TrendingUp size={16}/>

                      <span>
                        Perspectives d'amélioration :
                      </span>


                    </div>



                    <p
                      className="
                        text-gray-600
                        italic
                        pl-6
                      "
                    >

                      {project.improvements}

                    </p>


                  </div>


                </div>






                <div
                  className="
                    flex
                    flex-col
                    sm:flex-row
                    gap-4
                    mt-auto
                    pt-4
                    border-t
                    border-gray-100
                  "
                >



                  <a

                    href={project.repoLink}

                    target="_blank"

                    rel="noopener noreferrer"

                    aria-label={`Code source du projet ${project.title}`}

                    className="
                      inline-flex
                      items-center
                      justify-center
                      min-h-[44px]
                      px-3
                      text-gray-600
                      hover:text-secondary
                      text-sm
                      font-semibold
                    "

                  >

                    <Github size={18} className="mr-2"/>

                    Code

                  </a>






                  <button

                    type="button"

                    onClick={() => openDemo(project)}

                    className="
                      inline-flex
                      items-center
                      justify-center
                      min-h-[44px]
                      px-4
                      py-2
                      bg-primary
                      text-white
                      rounded-lg
                      text-sm
                      font-semibold
                      hover:bg-[#5b3ad6]
                      transition-colors
                      w-full
                      sm:w-auto
                      sm:ml-auto
                    "

                  >

                    {hasLiveDemo(project.demoLink)
                      ? 'Démo interactive'
                      : 'Voir le projet'
                    }


                    <ExternalLink
                      size={16}
                      className="ml-2"
                    />

                  </button>



                </div>


              </div>


            </motion.article>


          ))}


        </div>


      </div>





      <ProjectDemoModal

        project={activeProject}

        onClose={closeDemo}

      />



    </section>

  );

};



export default Projects;