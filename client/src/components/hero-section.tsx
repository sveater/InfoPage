import { Button } from "@/components/ui/button";

export default function HeroSection() {
  return (
    <section id="home" className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-slate-900 sm:text-5xl md:text-6xl">
            Welcome to <span className="text-blue-600">PlaceholderHub</span>
          </h1>
          <p className="mt-3 max-w-md mx-auto text-base text-slate-600 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
            Your one-stop shop for placeholder content that's funnier than your average Lorem Ipsum. Warning: May cause uncontrollable scrolling and occasional chuckles.
          </p>
          <div className="mt-4 p-4 bg-blue-50 rounded-lg max-w-2xl mx-auto">
            <p className="text-sm text-blue-700 italic">
              💡 Fun fact: This placeholder text is 73% more entertaining than regular placeholder text. The other 27% is just math we made up.
            </p>
          </div>
          <div className="mt-5 max-w-md mx-auto sm:flex sm:justify-center md:mt-8">
            <div className="rounded-md shadow">
              <Button 
                size="lg"
                className="w-full flex items-center justify-center px-8 py-3 text-base font-medium bg-blue-600 hover:bg-blue-700 md:py-4 md:text-lg md:px-10"
              >
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
