import {
  Baby,
  CalendarDays,
  Clock3,
  Gift,
  Heart,
  MapPin,
  MessageCircle,
  Sparkles,
} from "lucide-react"
import { motion } from "framer-motion"
import "./App.css"

const eventData = {
  babyName: "Emma",
  parents: "Mariana y Diego",
  date: "2026-09-12T16:00:00",
  readableDate: "12 de septiembre de 2026",
  time: "4:00 PM",
  location: "Jardín Aurora",
  address: "León, Guanajuato",
  mapsUrl: "https://maps.google.com",
  whatsapp: "5214770000000",
  dressCode: "Tonos pastel",
}

const sectionAnimation = {
  hidden: {
    opacity: 0,
    y: 55,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
}

const containerAnimation = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
    },
  },
}

const itemAnimation = {
  hidden: {
    opacity: 0,
    y: 35,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.65,
      ease: "easeOut",
    },
  },
}

function App() {
  const whatsappMessage = encodeURIComponent(
    `Hola, confirmo mi asistencia al Baby Shower de ${eventData.babyName}.`
  )

  const whatsappUrl = `https://wa.me/${eventData.whatsapp}?text=${whatsappMessage}`

  return (
    <main className="invitation">
      <motion.section
        className="hero"
        initial="hidden"
        animate="visible"
        variants={containerAnimation}
      >
        <motion.div
          className="floating-decoration floating-decoration--one"
          animate={{
            y: [0, -18, 0],
            rotate: [0, 8, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          ☁️
        </motion.div>

        <motion.div
          className="floating-decoration floating-decoration--two"
          animate={{
            y: [0, 16, 0],
            rotate: [0, -10, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          ✨
        </motion.div>

        <motion.div
          className="floating-decoration floating-decoration--three"
          animate={{
            y: [0, -14, 0],
            rotate: [-4, 6, -4],
          }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          🎈
        </motion.div>

        <motion.span className="hero__label" variants={itemAnimation}>
          Baby Shower
        </motion.span>

        <motion.p className="hero__small" variants={itemAnimation}>
          Estamos esperando a
        </motion.p>

        <motion.div
          className="hero__name-container"
          variants={itemAnimation}
        >
          <motion.div
            className="hero__sparkle hero__sparkle--left"
            animate={{
              scale: [1, 1.35, 1],
              rotate: [0, 20, 0],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          >
            <Sparkles size={27} />
          </motion.div>

          <motion.h1
            animate={{
              y: [0, -5, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {eventData.babyName}
          </motion.h1>

          <motion.div
            className="hero__sparkle hero__sparkle--right"
            animate={{
              scale: [1, 1.35, 1],
              rotate: [0, -20, 0],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 2,
              delay: 0.7,
              repeat: Infinity,
            }}
          >
            <Sparkles size={27} />
          </motion.div>
        </motion.div>

        <motion.p className="hero__parents" variants={itemAnimation}>
          Con mucho amor, {eventData.parents}
        </motion.p>

        <motion.div
          className="hero__decoration"
          variants={itemAnimation}
          animate={{
            y: [0, -8, 0],
          }}
          transition={{
            duration: 3.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Baby size={40} />
        </motion.div>

        <motion.div
          className="scroll-indicator"
          variants={itemAnimation}
          animate={{
            y: [0, 8, 0],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
          }}
        >
          <span>Descubre los detalles</span>
          <div className="scroll-indicator__line" />
        </motion.div>
      </motion.section>

      <motion.section
        className="message-section"
        variants={sectionAnimation}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
      >
        <motion.div
          className="message-section__icon"
          animate={{
            scale: [1, 1.12, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
        >
          <Heart size={38} />
        </motion.div>

        <p>
          Una pequeña bebé viene en camino y queremos compartir contigo este
          momento tan especial.
        </p>

        <motion.strong
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.7,
            delay: 0.25,
          }}
        >
          ¡Acompáñanos a celebrar su llegada!
        </motion.strong>
      </motion.section>

      <motion.section
        className="details-section"
        variants={containerAnimation}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
      >
        <motion.div className="section-heading" variants={itemAnimation}>
          <span>Guarda la fecha</span>
          <h2>Detalles del evento</h2>
        </motion.div>

        <motion.article
          className="detail-card"
          variants={itemAnimation}
          whileHover={{
            y: -7,
            scale: 1.02,
          }}
          whileTap={{ scale: 0.98 }}
        >
          <motion.div
            className="detail-card__icon"
            animate={{
              rotate: [0, -5, 5, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
            }}
          >
            <CalendarDays size={30} />
          </motion.div>

          <div>
            <span>Fecha</span>
            <h2>{eventData.readableDate}</h2>
          </div>
        </motion.article>

        <motion.article
          className="detail-card"
          variants={itemAnimation}
          whileHover={{
            y: -7,
            scale: 1.02,
          }}
          whileTap={{ scale: 0.98 }}
        >
          <motion.div
            className="detail-card__icon"
            animate={{
              rotate: [0, 360],
            }}
            transition={{
              duration: 14,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <Clock3 size={30} />
          </motion.div>

          <div>
            <span>Hora</span>
            <h2>{eventData.time}</h2>
          </div>
        </motion.article>

        <motion.article
          className="detail-card"
          variants={itemAnimation}
          whileHover={{
            y: -7,
            scale: 1.02,
          }}
          whileTap={{ scale: 0.98 }}
        >
          <motion.div
            className="detail-card__icon"
            animate={{
              y: [0, -5, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          >
            <MapPin size={30} />
          </motion.div>

          <div>
            <span>Lugar</span>
            <h2>{eventData.location}</h2>
            <p>{eventData.address}</p>
          </div>
        </motion.article>

        <motion.a
          className="primary-button"
          href={eventData.mapsUrl}
          target="_blank"
          rel="noreferrer"
          variants={itemAnimation}
          whileHover={{
            scale: 1.05,
            y: -3,
          }}
          whileTap={{
            scale: 0.95,
          }}
        >
          <MapPin size={20} />
          Ver ubicación
        </motion.a>
      </motion.section>

      <motion.section
        className="dress-code-section"
        variants={sectionAnimation}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
      >
        <motion.span
          className="section-icon"
          animate={{
            rotate: [-7, 7, -7],
            scale: [1, 1.08, 1],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          🎀
        </motion.span>

        <h2>Código de vestimenta</h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            delay: 0.25,
            duration: 0.6,
          }}
        >
          {eventData.dressCode}
        </motion.p>
      </motion.section>

      <motion.section
        className="gift-section"
        variants={sectionAnimation}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
      >
        <motion.div
          className="gift-section__icon"
          animate={{
            y: [0, -9, 0],
            rotate: [0, -5, 5, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Gift size={40} />
        </motion.div>

        <h2>Mesa de regalos</h2>

        <p>
          Tu presencia es nuestro mejor regalo, pero si deseas obsequiar algo
          para {eventData.babyName}, lo recibiremos con mucho cariño.
        </p>
      </motion.section>

      <motion.section
        className="confirmation-section"
        variants={sectionAnimation}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
      >
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
        >
          <MessageCircle size={42} />
        </motion.div>

        <h2>Confirma tu asistencia</h2>

        <p>Ayúdanos confirmando tu asistencia por WhatsApp.</p>

        <motion.a
          className="whatsapp-button"
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          whileHover={{
            scale: 1.06,
            y: -4,
          }}
          whileTap={{
            scale: 0.94,
          }}
          animate={{
            boxShadow: [
              "0 10px 24px rgba(84, 125, 104, 0.22)",
              "0 14px 34px rgba(84, 125, 104, 0.42)",
              "0 10px 24px rgba(84, 125, 104, 0.22)",
            ],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
          }}
        >
          <MessageCircle size={20} />
          Confirmar asistencia
        </motion.a>
      </motion.section>

      <motion.footer
        initial={{
          opacity: 0,
          y: 30,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{ once: true }}
        transition={{
          duration: 0.8,
        }}
      >
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
        >
          <Heart size={25} />
        </motion.div>

        <p>Te esperamos con mucho cariño</p>

        <span>{eventData.parents}</span>
      </motion.footer>
    </main>
  )
}

export default App