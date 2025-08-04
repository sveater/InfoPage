import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowUp, Check, Clock } from "lucide-react";

export default function ContentSection() {
  const content = [
    {
      title: "The Future of Web Development",
      excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam...",
      category: "Technology",
      categoryColor: "bg-blue-100 text-blue-800",
      date: "March 15, 2024",
      author: "John Smith",
      authorAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face",
      authorInitials: "JS",
      image: "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=400&h=250&fit=crop"
    },
    {
      title: "Modern UI Design Principles",
      excerpt: "Quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse...",
      category: "Design",
      categoryColor: "bg-green-100 text-green-800",
      date: "March 12, 2024",
      author: "Lisa Park",
      authorAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=32&h=32&fit=crop&crop=face",
      authorInitials: "LP",
      image: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=400&h=250&fit=crop"
    },
    {
      title: "Building Effective Teams",
      excerpt: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis...",
      category: "Business",
      categoryColor: "bg-yellow-100 text-yellow-800",
      date: "March 10, 2024",
      author: "David Kim",
      authorAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=32&h=32&fit=crop&crop=face",
      authorInitials: "DK",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=250&fit=crop"
    }
  ];

  const quickStats = [
    { label: "Active Projects", value: 127, color: "bg-green-500" },
    { label: "Completed Tasks", value: 1249, color: "bg-blue-500" },
    { label: "Pending Reviews", value: 43, color: "bg-yellow-500" }
  ];

  const recentActivity = [
    { user: "John Doe", action: "completed a new project", time: "2 hours ago", color: "bg-green-500" },
    { user: "Sarah Smith", action: "uploaded new designs", time: "4 hours ago", color: "bg-blue-500" },
    { user: "Team Meeting", action: "scheduled for tomorrow", time: "6 hours ago", color: "bg-yellow-500" },
    { user: "System Update", action: "completed successfully", time: "8 hours ago", color: "bg-red-500" }
  ];

  return (
    <section id="content" className="py-16 bg-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Featured Content
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-600">
            Explore our latest articles, tutorials, and insights about web development and design.
          </p>
        </div>

        <div className="mt-12">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {content.map((item, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-md transition-shadow duration-300">
                <div className="aspect-video overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center text-sm text-slate-500 mb-2">
                    <Badge variant="secondary" className={item.categoryColor}>
                      {item.category}
                    </Badge>
                    <span className="ml-3">{item.date}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 mb-4">
                    {item.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Avatar className="w-8 h-8">
                        <AvatarImage src={item.authorAvatar} alt={item.author} />
                        <AvatarFallback>{item.authorInitials}</AvatarFallback>
                      </Avatar>
                      <span className="ml-2 text-sm text-slate-600">{item.author}</span>
                    </div>
                    <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700">
                      Read More <ArrowRight className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Additional Content Sections */}
        <div className="mt-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card>
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Quick Stats Dashboard</h3>
                <div className="space-y-4">
                  {quickStats.map((stat, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                      <div className="flex items-center">
                        <div className={`w-3 h-3 rounded-full mr-3 ${stat.color}`}></div>
                        <span className="font-medium text-slate-700">{stat.label}</span>
                      </div>
                      <span className="text-2xl font-bold text-slate-900">{stat.value.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Recent Activity</h3>
                <div className="space-y-4">
                  {recentActivity.map((activity, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className={`w-2 h-2 rounded-full mt-2 ${activity.color}`}></div>
                      <div>
                        <p className="text-slate-700">
                          <span className="font-medium">{activity.user}</span> {activity.action}
                        </p>
                        <p className="text-sm text-slate-500">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
