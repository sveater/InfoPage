import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Linkedin, Twitter, Github, Dribbble, MessageCircle } from "lucide-react";

export default function ProfilesSection() {
  const profiles = [
    {
      name: "Sarah Johnson",
      role: "Senior Developer",
      bio: "Codes so well that even her bugs look intentional. Currently debugging why her coffee machine isn't responding to JavaScript.",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face",
      initials: "SJ",
      social: [
        { icon: Linkedin, href: "#" },
        { icon: Twitter, href: "#" },
        { icon: Github, href: "#" }
      ]
    },
    {
      name: "Michael Chen",
      role: "UI/UX Designer",
      bio: "Makes pixels so perfect they file for copyright infringement. Believes Comic Sans has feelings and shouldn't be bullied.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      initials: "MC",
      social: [
        { icon: Linkedin, href: "#" },
        { icon: Dribbble, href: "#" },
        { icon: MessageCircle, href: "#" }
      ]
    },
    {
      name: "Emma Rodriguez",
      role: "Product Manager",
      bio: "Turns 'it would be nice if...' into 'this must be done yesterday.' Has a PhD in explaining why simple changes take 3 sprints.",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop&crop=face",
      initials: "ER",
      social: [
        { icon: Linkedin, href: "#" },
        { icon: Twitter, href: "#" },
        { icon: MessageCircle, href: "#" }
      ]
    }
  ];

  return (
    <section id="profiles" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Team Members
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-600">
            Meet our talented team of professionals working behind the scenes.
          </p>
        </div>

        <div className="mt-12">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {profiles.map((profile, index) => (
              <Card key={index} className="hover:shadow-md transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <Avatar className="w-24 h-24 mx-auto">
                    <AvatarImage src={profile.avatar} alt={profile.name} />
                    <AvatarFallback>{profile.initials}</AvatarFallback>
                  </Avatar>
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">{profile.name}</h3>
                  <p className="text-blue-600 text-sm font-medium">{profile.role}</p>
                  <p className="mt-2 text-sm text-slate-600">{profile.bio}</p>
                  <div className="mt-4 flex justify-center space-x-3">
                    {profile.social.map((social, socialIndex) => {
                      const IconComponent = social.icon;
                      return (
                        <Button
                          key={socialIndex}
                          variant="ghost"
                          size="sm"
                          asChild
                          className="text-slate-400 hover:text-blue-600"
                        >
                          <a href={social.href}>
                            <IconComponent className="w-5 h-5" />
                          </a>
                        </Button>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
