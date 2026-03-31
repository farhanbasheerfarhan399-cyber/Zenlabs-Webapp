import Link from "next/link";

import studentsImg from "@/assets/students-collaboration.jpg";


const team = [
  {
    name: "Arjun Mehta",
    role: "Founder & Lead Instructor",
    bio: "12 years in backend engineering. Previously at Razorpay and Amazon. Built payment systems processing ₹2000Cr annually.",
  },
  {
    name: "Sneha Iyer",
    role: "Frontend Lead",
    bio: "8 years building design systems and React applications. Ex-Flipkart, contributed to open source UI libraries.",
  },
  {
    name: "Rohit Sharma",
    role: "DevOps & Cloud Instructor",
    bio: "10 years in infrastructure. Previously SRE at Google Cloud. Kubernetes contributor.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="section-padding !pt-24">
        <div className="container-narrow">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16 items-center">
            <div className="max-w-xl">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">About Zenlabs</h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Zenlabs was founded because we saw too many graduates who could solve LeetCode problems 
                but couldn't set up a database, review a pull request, or deploy a service.
              </p>
            </div>
            <div className="hidden lg:block">
              <img 
                src={studentsImg.src} 
                alt="Students collaborating" 
                className="rounded-lg border shadow-xl w-full h-72 object-cover"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
            <div>
              <h2 className="text-2xl font-bold mb-4">Our thesis</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                The gap between CS education and engineering work is large. Universities teach theory. 
                Bootcamps teach syntax. Neither teaches you how to ship software in a team.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Zenlabs exists to close that gap. We simulate the first year of a software engineering job 
                so that when you actually start, you're already productive.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-4">What we believe</h2>
              <ul className="space-y-4">
                {[
                  "Engineers are made through practice, not lectures",
                  "Code review is the best learning tool ever invented",
                  "Every student should deploy to production before graduating",
                  "Mentorship from practitioners beats teaching from academics",
                ].map((belief) => (
                  <li key={belief} className="flex items-start gap-3">
                    <div className="h-2 w-2 rounded-full bg-highlight mt-2 shrink-0" />
                    <span className="text-muted-foreground leading-relaxed">{belief}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
