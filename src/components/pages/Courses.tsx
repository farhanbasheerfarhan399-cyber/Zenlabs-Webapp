"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { ArrowRight, Monitor, Star } from "lucide-react";
import laptopImg from "@/assets/laptop-code.jpg";
type Course = {
  id: string;
  title: string;
  badge?: string | null;
  badge_color?: string | null;
  duration?: string | null;
  schedule?: string | null;
  description?: string | null;
  modules?: string[] | null;
  tools?: string[] | null;
  rating?: string | null;
  enrolled?: number | string | null; // Support both numeric from API and string from legacy
  created_at?: string;
  updated_at?: string;
};

const getBadgeColor = (color: string | null | undefined) => {
  if (!color) return "bg-green-600";
  const map: Record<string, string> = {
    blue: "bg-blue-600",
    green: "bg-green-600",
    red: "bg-red-600",
    yellow: "bg-yellow-600",
    purple: "bg-purple-600",
    orange: "bg-orange-600",
  };
  return map[color.toLowerCase()] || color;
};

const courseData: Course[] = [
  {
    id: "1",
    title: "Front End Developer",
    badge: "Beginner Friendly",
    badge_color: "bg-green-600",
    duration: "4 Months",
    schedule: "3 days/week",
    description: "Master the art of building beautiful, responsive, and interactive web interfaces.",
    modules: [
      "HTML & Semantic Markup",
      "CSS & Flexbox/Grid",
      "JavaScript ES6+ Fundamentals",
      "DOM Manipulation & Events",
      "Bootstrap  & Tailwind CSS",
      "React.js & Component Design",
      "React Hooks & State Mgmt",
      "REST API Integration",
      "Git & Version Control",
      "Responsive Design & UX",
      "Performance Optimization",
      "Portfolio Project Deployment"
    ],
    tools: ["HTML", "CSS", "JavaScript", "React.js", "Tailwind", "Bootstrap", "Figma", "VS Code", "GitHub", "Netlify"],
    rating: "4.9",
    enrolled: "120+ enrolled"
  },
  {
    id: "2",
    title: "Back End Developer",
    badge: "High Demand",
    badge_color: "bg-transparent !p-0 !text-gray-400",
    duration: "5 Months",
    schedule: "3 days/week",
    description: "Become the engineer who powers the applications.",
    modules: [
      "Core Python / Node.js",
      "Data Structures & Algorithms",
      "RESTful API Development",
      "Express.js Framework",
      "SQL & MySQL Database",
      "MongoDB & NoSQL",
      "Authentication (JWT/OAuth)",
      "Middleware & MVC Pattern",
      "File Handling & Cloud Storage",
      "AWS / Heroku Deployment",
      "API Security & Rate Limiting",
      "Real-World Backend Project"
    ],
    tools: ["Node.js", "Python", "Express", "MySQL", "MongoDB", "JWT", "Postman", "AWS", "Docker", "Redis"],
    rating: "4.8",
    enrolled: "95+ enrolled"
  },
  {
    id: "3",
    title: "Full Stack Developer",
    badge: "Most Popular",
    badge_color: "bg-green-600",
    duration: "8 Months",
    schedule: "4 days/week",
    description: "The complete package. Master both front-end and back-end development.",
    modules: [
      "Complete Frontend (HTML-React)",
      "Complete Backend (Node-DB)",
      "MERN Stack Integration",
      "System Design Fundamentals",
      "TypeScript & Advanced JS",
      "Next.js & SSR",
      "CI/CD & DevOps Basics",
      "Testing (Jest, Cypress)",
      "Microservices Architecture",
      "Cloud (AWS/GCP Basics)",
      "Interview Prep & DSA",
      "Capstone Full-Stack App"
    ],
    tools: ["React", "Node.js", "MongoDB", "Express", "Next.js", "TypeScript", "AWS", "Docker", "GitHub Actions", "Jest"],
    rating: "4.9",
    enrolled: "200+ enrolled"
  },
  {
    id: "4",
    title: "Mobile App Developer",
    badge: "Trending",
    badge_color: "bg-transparent !p-0 !text-gray-400",
    duration: "5 Months",
    schedule: "3 days/week",
    description: "Build iOS and Android apps from a single codebase.",
    modules: [
      "JavaScript & React Basics",
      "React Native Core Concepts",
      "Flutter & Dart Language",
      "Navigation & Routing",
      "State Management (Redux/Bloc)",
      "Firebase Integration",
      "REST API & GraphQL",
      "Push Notifications",
      "Device Features (Camera, GPS)",
      "UI/UX for Mobile",
      "App Store Deployment",
      "Complete App Project"
    ],
    tools: ["React Native", "Flutter", "Dart", "Firebase", "Redux", "Expo", "Android Studio", "Xcode", "Figma", "Play Store"],
    rating: "4.8",
    enrolled: "85+ enrolled"
  }
];

const Courses = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true);
        const response = await fetch("http://localhost:8080/api/courses");
        if (!response.ok) {
          throw new Error("Failed to fetch courses");
        }
        const data = await response.json();
        setCourses(data);
      } catch (err) {
        console.error("Error fetching courses:", err);
        setError("Unable to load live courses. Showing featured courses instead.");
        setCourses(courseData);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);
  return (
    <>
      <section className="section-padding !pt-24 bg-white text-black min-h-screen">
        <div className="container-narrow">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16 items-center">
            <div className="max-w-xl">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-black">Curriculum</h1>
              <p className="text-lg text-gray-600 leading-relaxed">
                Four focused tracks designed around what engineering teams actually need.
                Each track includes a capstone project reviewed by industry mentors.
              </p>
            </div>
            <div>
              <img
                src={laptopImg.src}
                alt="Laptop showing code"
                className="rounded-lg border shadow-xl w-full h-72 object-cover"
              />
            </div>
          </div>

          {error && (
            <div className="mb-8 p-4 bg-orange-50 border border-orange-200 text-orange-700 rounded-lg text-sm">
              {error}
            </div>
          )}

          {loading ? (
            <div className="text-center py-12">
              <p className="text-gray-500">Loading courses...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {courses.map((course) => (
                <div
                  key={course.id}
                  className="rounded-xl overflow-hidden"
                  style={{ backgroundColor: "hsl(220 20% 12%)" }}
                >
                  <div
                    className="p-6 pb-4 flex items-start gap-4"
                    style={{ backgroundColor: "hsl(220 20% 15%)" }}
                  >
                    <div className="h-10 w-10 rounded-lg bg-secondary flex items-center justify-center shrink-0 mt-1">
                      <Monitor className="h-5 w-5 text-highlight" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-white font-poppins">{course.title}</h2>
                      {course.badge && (
                        <span className={`inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full text-white mt-1 ${getBadgeColor(course.badge_color)}`}>
                          {course.badge}
                        </span>
                      )}
                      <p className="text-xs text-gray-400 mt-2">
                        📅 {course.duration} &nbsp;|&nbsp; 📅 {course.schedule}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 pt-4 space-y-5">
                    <p className="text-sm text-gray-300 leading-relaxed">{course.description}</p>

                    {course.modules && course.modules.length > 0 && (
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3 flex items-center gap-1.5">
                          📚 Course Modules
                        </p>
                        <div className="grid grid-cols-2 gap-x-4 gap-y-1.5">
                          {course.modules.map((mod) => (
                            <p key={mod} className="text-xs text-gray-300 flex items-start gap-1.5">
                              <span className="inline-block h-2 w-2 rounded-sm bg-highlight/60 mt-1 shrink-0" />
                              {mod}
                            </p>
                          ))}
                        </div>
                      </div>
                    )}

                    {course.tools && course.tools.length > 0 && (
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3 flex items-center gap-1.5">
                          ✨ Tools & Technologies
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {course.tools.map((tool) => (
                            <span
                              key={tool}
                              className="text-xs font-mono px-2.5 py-1 rounded border border-gray-600 text-gray-300"
                              style={{ backgroundColor: "hsl(220 20% 18%)" }}
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-2">
                      <Button variant="highlight" size="sm" asChild>
                        <Link href="/contact">
                          <Monitor className="h-3.5 w-3.5 mr-1" /> Enroll Now
                        </Link>
                      </Button>
                      <div className="flex items-center gap-3 text-xs text-gray-400">
                        <span className="flex items-center gap-1">
                          <Star className="h-3 w-3 text-yellow-500 fill-yellow-500" /> {course.rating}
                        </span>
                        <span>| 📅 {typeof course.enrolled === 'number' ? `${course.enrolled}+ enrolled` : course.enrolled}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="mt-16 text-center">
            <p className="text-gray-600 mb-6">Want to discuss which track fits your background?</p>
            <Button variant="highlight" size="lg" asChild>
              <Link href="/contact">Talk to an Advisor <ArrowRight className="ml-1 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Courses;
