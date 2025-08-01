import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Events = () => {
  const weeklyEvents = [
    {
      day: "Sunday",
      event: "Sunday Sessions",
      time: "7:00 PM - 11:00 PM",
      description: "Laid-back piano karaoke to start your week",
      highlight: false
    },
    {
      day: "Monday",
      event: "Mic Drop Monday",
      time: "8:00 PM - 12:00 AM",
      description: "Open mic with piano accompaniment",
      highlight: true
    },
    {
      day: "Tuesday",
      event: "Throwback Tuesday",
      time: "8:00 PM - 12:00 AM", 
      description: "Classic hits and nostalgic favorites",
      highlight: false
    },
    {
      day: "Wednesday",
      event: "Wine Down Wednesday",
      time: "7:30 PM - 11:30 PM",
      description: "Mellow tunes and wine specials",
      highlight: false
    },
    {
      day: "Thursday",
      event: "Thirsty Thursday",
      time: "8:00 PM - 1:00 AM",
      description: "Karaoke competitions with prizes",
      highlight: true
    },
    {
      day: "Friday",
      event: "Friday Night Live",
      time: "8:00 PM - 2:00 AM",
      description: "The ultimate weekend kickoff",
      highlight: true
    }
  ];

  return (
    <section className="py-20 px-4 bg-deep-navy">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-neon-pink to-neon-blue bg-clip-text text-transparent">
            Weekly Events
          </h2>
          <p className="text-xl text-foreground/80 max-w-2xl mx-auto">
            Something special every night of the week. Join us for piano karaoke, 
            themed nights, and unforgettable Nashville experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {weeklyEvents.map((event, index) => (
            <Card 
              key={index}
              className={`relative ${
                event.highlight 
                  ? 'bg-gradient-to-br from-neon-pink/20 to-neon-blue/20 border-neon-pink/50' 
                  : 'bg-gradient-to-br from-card to-secondary border-border/50'
              }`}
            >
              {event.highlight && (
                <div className="absolute -top-2 -right-2 bg-gradient-to-r from-gold to-neon-pink text-primary-foreground text-xs px-3 py-1 rounded-full font-bold">
                  POPULAR
                </div>
              )}
              <CardHeader>
                <CardTitle className="flex justify-between items-center">
                  <span className="text-lg font-bold text-gold">{event.day}</span>
                  <span className="text-sm text-foreground/60">{event.time}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <h3 className="text-xl font-semibold mb-2 text-foreground">{event.event}</h3>
                <p className="text-foreground/70 text-sm">{event.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Special Events */}
        <div className="bg-gradient-to-r from-gold/10 to-neon-pink/10 rounded-lg p-8 border border-gold/20">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-gold mb-4">Special Events & Private Parties</h3>
            <p className="text-foreground/80 mb-6 max-w-2xl mx-auto">
              Looking to host a birthday party, corporate event, or special celebration? 
              Sid Gold's Nashville offers private event packages with dedicated piano accompaniment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="lg">
                Book Private Event
              </Button>
              <Button variant="neon" size="lg">
                View Calendar
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Events;