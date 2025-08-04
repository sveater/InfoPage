import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, Check, Clock } from "lucide-react";

export default function StatsSection() {
  const stats = [
    {
      value: "12.5K",
      label: "Active Users",
      growth: "+12%",
      icon: TrendingUp,
      color: "text-blue-600"
    },
    {
      value: "8.7M",
      label: "Data Points",
      growth: "+8%",
      icon: TrendingUp,
      color: "text-blue-600"
    },
    {
      value: "99.9%",
      label: "Uptime",
      growth: "Maintained",
      icon: Check,
      color: "text-green-600"
    },
    {
      value: "24/7",
      label: "Support",
      growth: "Always available",
      icon: Clock,
      color: "text-green-600"
    }
  ];

  return (
    <section id="stats" className="py-16 bg-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Platform Statistics
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-600">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Possimus magnam voluptatum cupiditate veritatis.
          </p>
        </div>

        <div className="mt-12">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <Card key={index} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6 text-center">
                    <div className="text-3xl font-bold text-blue-600">{stat.value}</div>
                    <div className="text-sm font-medium text-slate-600 mt-1">{stat.label}</div>
                    <div className={`text-xs mt-2 flex items-center justify-center ${stat.color}`}>
                      <IconComponent className="w-3 h-3 mr-1" />
                      <span>{stat.growth}</span> from last month
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
