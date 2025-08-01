import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Contact = () => {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-deep-navy to-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-gold to-neon-blue bg-clip-text text-transparent">
            Visit Sid Gold's Nashville
          </h2>
          <p className="text-xl text-foreground/80">
            Located in the heart of Music City, ready to make your night unforgettable.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-6">
            <Card className="bg-gradient-to-br from-card to-secondary border-border/50">
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold text-gold mb-4">📍 Location & Hours</h3>
                <div className="space-y-3 text-foreground/80">
                  <div>
                    <p className="font-semibold">Address:</p>
                    <p>123 Broadway, Nashville, TN 37203</p>
                    <p className="text-sm text-foreground/60">(Heart of Downtown Nashville)</p>
                  </div>
                  <div>
                    <p className="font-semibold">Hours:</p>
                    <p>Sunday - Friday: 7:00 PM - 2:00 AM</p>
                    <p>Saturday: Private Events Only</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-card to-secondary border-border/50">
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold text-neon-pink mb-4">📞 Contact Us</h3>
                <div className="space-y-3 text-foreground/80">
                  <div>
                    <p className="font-semibold">Phone:</p>
                    <p>(615) 555-GOLD</p>
                  </div>
                  <div>
                    <p className="font-semibold">Email:</p>
                    <p>info@sidgoldsnashville.com</p>
                  </div>
                  <div>
                    <p className="font-semibold">Reservations:</p>
                    <p>reservations@sidgoldsnashville.com</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-card to-secondary border-border/50">
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold text-neon-blue mb-4">🎵 Follow the Music</h3>
                <div className="flex flex-wrap gap-3">
                  <Button variant="neon" size="sm">Instagram</Button>
                  <Button variant="neon" size="sm">Facebook</Button>
                  <Button variant="neon" size="sm">TikTok</Button>
                  <Button variant="neon" size="sm">Twitter</Button>
                </div>
                <p className="text-sm text-foreground/60 mt-3">
                  Follow us for event updates, song requests, and behind-the-scenes content!
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Booking Section */}
          <div className="lg:pl-8">
            <div className="bg-gradient-to-br from-gold/10 to-neon-pink/10 rounded-lg p-8 border border-gold/20 h-full flex flex-col justify-center">
              <div className="text-center">
                <h3 className="text-3xl font-bold text-gold mb-6">Ready to Sing?</h3>
                <p className="text-lg text-foreground/80 mb-8">
                  Book your table now and experience Nashville's premier piano karaoke venue. 
                  Walk-ins welcome, but reservations ensure your spot for the perfect night out.
                </p>
                
                <div className="space-y-4 mb-8">
                  <Button variant="hero" size="lg" className="w-full sm:w-auto text-lg px-12 py-4">
                    Reserve Your Table
                  </Button>
                  <p className="text-sm text-foreground/60">or call (615) 555-GOLD</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-center">
                  <div className="p-4 bg-background/20 rounded-lg">
                    <p className="text-sm font-semibold text-gold">Group Reservations</p>
                    <p className="text-xs text-foreground/60">8+ people</p>
                  </div>
                  <div className="p-4 bg-background/20 rounded-lg">
                    <p className="text-sm font-semibold text-neon-pink">Private Events</p>
                    <p className="text-xs text-foreground/60">Full venue buyouts</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Call-to-Action Banner */}
        <div className="mt-16 text-center p-8 bg-gradient-to-r from-gold to-neon-pink rounded-lg">
          <h3 className="text-2xl font-bold text-primary-foreground mb-4">
            🎤 Your Song, Your Stage, Your Nashville Story
          </h3>
          <p className="text-primary-foreground/90 mb-6">
            Join us tonight and become part of Nashville's musical legacy
          </p>
          <Button variant="secondary" size="lg" className="bg-background text-foreground hover:bg-background/90">
            Get Directions
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Contact;