import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-background to-deep-navy">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-gold to-neon-pink bg-clip-text text-transparent">
            The Ultimate Nashville Experience
          </h2>
          <p className="text-xl text-foreground/80 max-w-3xl mx-auto">
            Step into Sid Gold's Nashville, where Music City's spirit meets sophisticated nightlife. 
            Our unique piano karaoke concept brings together the best of Nashville's musical heritage 
            with an upscale bar experience.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <Card className="bg-gradient-to-br from-card to-secondary border-border/50">
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold text-gold mb-4">🎹 Live Piano Karaoke</h3>
                <p className="text-foreground/80">
                  Unlike traditional karaoke, our skilled pianists provide live accompaniment, 
                  creating an authentic Nashville music experience. From country classics to 
                  modern hits, we'll help you sound your best.
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-card to-secondary border-border/50">
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold text-neon-pink mb-4">🍸 Premium Bar & Lounge</h3>
                <p className="text-foreground/80">
                  Our front bar lounge offers an extensive selection of craft cocktails, 
                  premium spirits, and local brews. Perfect for pre-show drinks or 
                  intimate conversations in our sophisticated atmosphere.
                </p>
              </CardContent>
            </Card>
          </div>
          
          <div className="space-y-6">
            <Card className="bg-gradient-to-br from-card to-secondary border-border/50">
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold text-neon-blue mb-4">📅 Weekly Events</h3>
                <p className="text-foreground/80 mb-4">
                  We host a variety of special events throughout the week, from themed 
                  karaoke nights to live music showcases featuring local Nashville talent.
                </p>
                <ul className="space-y-2 text-sm text-foreground/70">
                  <li>• Sunday-Friday: Piano Karaoke</li>
                  <li>• Themed Nights & Competitions</li>
                  <li>• Private Event Hosting</li>
                  <li>• Live Music Showcases</li>
                </ul>
              </CardContent>
            </Card>
            
            <div className="text-center p-6 bg-gradient-to-r from-gold/10 to-neon-pink/10 rounded-lg border border-gold/20">
              <h3 className="text-xl font-bold text-gold mb-2">Open 6 Days a Week</h3>
              <p className="text-foreground/80">Sunday through Friday</p>
              <p className="text-sm text-foreground/60 mt-2">Saturday: Private Events Only</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;