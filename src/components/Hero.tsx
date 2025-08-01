import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-piano-bar.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/60 to-background/90" />
      </div>
      
      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="mb-6">
          <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-gold via-neon-pink to-neon-blue bg-clip-text text-transparent leading-tight">
            Sid Gold's Nashville
          </h1>
          <p className="text-xl md:text-2xl text-foreground/90 mb-2">
            Piano Karaoke Bar & Lounge
          </p>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Where Nashville's music scene comes alive. Sing your heart out with live piano accompaniment 6 days a week in our sophisticated bar atmosphere.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            size="lg" 
            variant="hero"
            className="text-lg px-8 py-3"
          >
            Book Your Table
          </Button>
          <Button 
            size="lg" 
            variant="neon"
            className="text-lg px-8 py-3"
          >
            View Events
          </Button>
        </div>
        
        {/* Key Features */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="p-4">
            <div className="text-2xl mb-2">🎹</div>
            <h3 className="text-lg font-semibold text-gold mb-1">Live Piano</h3>
            <p className="text-sm text-foreground/70">Professional accompaniment every night</p>
          </div>
          <div className="p-4">
            <div className="text-2xl mb-2">🎤</div>
            <h3 className="text-lg font-semibold text-neon-pink mb-1">Karaoke 6 Days</h3>
            <p className="text-sm text-foreground/70">Sunday through Friday nights</p>
          </div>
          <div className="p-4">
            <div className="text-2xl mb-2">🍸</div>
            <h3 className="text-lg font-semibold text-neon-blue mb-1">Premium Bar</h3>
            <p className="text-sm text-foreground/70">Craft cocktails & lounge atmosphere</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;