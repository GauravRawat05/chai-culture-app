import { Logo } from './components/Logo'
import { Background } from './components/Background'
import { InvitationCard } from './components/InvitationCard'
import { EmailForm } from './components/EmailForm'
import { SocialIcons } from './components/SocialIcons'
import { motion } from 'framer-motion'

function App() {
  return (
    <Background>
      <InvitationCard>
        <div className="flex flex-col items-center text-center space-y-8">

          {/* Logo Section */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <Logo className="h-32 md:h-40 w-auto drop-shadow-sm" />
          </motion.div>

          {/* Typography Section */}
          <div className="space-y-4 max-w-xl">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              <span className="text-royal-gold font-medium tracking-[0.2em] text-xs md:text-sm uppercase mb-2 block">
                Launching Soon
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl text-deep-brown font-serif leading-tight">
                Brew the Royal <br className="hidden md:block" />
                <span className="italic text-royal-gold">Tradition</span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="text-deep-brown/80 font-sans text-sm md:text-base leading-relaxed px-4"
            >
              Elevate the corporate coffee break with the timeless elegance of India’s royal courts.
              We deliver an authentic, artisanal chai experience designed to bring warmth and sophistication to the modern boardroom.
            </motion.p>
          </div>

          {/* Interaction Section */}
          <motion.div
            className="w-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            <EmailForm />
            <SocialIcons />
          </motion.div>

        </div>
      </InvitationCard>
    </Background>
  )
}

export default App
