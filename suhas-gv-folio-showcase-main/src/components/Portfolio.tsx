import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Moon, Sun, Mail, MapPin, Github, ExternalLink, Code2, Palette, Database, Smartphone, GraduationCap } from 'lucide-react';
import profileImage from '@/assets/profile-image.jpg';

const Portfolio = () => {
  const [isDark, setIsDark] = useState(true);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark');
  };

  const skills = [
    { name: 'HTML/CSS', icon: Code2, color: 'text-orange-500' },
    { name: 'JavaScript', icon: Code2, color: 'text-yellow-500' },
    { name: 'React', icon: Code2, color: 'text-blue-500' },
    { name: 'Node.js', icon: Database, color: 'text-green-500' },
    { name: 'UI/UX Design', icon: Palette, color: 'text-purple-500' },
    { name: 'Figma', icon: Palette, color: 'text-pink-500' },
    { name: 'Responsive Design', icon: Smartphone, color: 'text-cyan-500' }
  ];

  const projects = [
    {
      title: 'Local Grocery Hub',
      description: 'Local grocery delivery platform with real-time tracking',
      tech: ['React', 'Node.js', 'Express', 'MongoDB']
    },
    {
      title: 'E-Commerce Platform',
      description: 'Full-stack web application with React and Node.js',
      tech: ['React', 'Node.js', 'MongoDB']
    },
    {
      title: 'UI Design System',
      description: 'Comprehensive design system for modern web apps',
      tech: ['Figma', 'CSS', 'Storybook']
    }
  ];

  return (
    <div className={`min-h-screen transition-all duration-300 ${isDark ? 'dark' : ''}`}>
      <div className="bg-background text-foreground">
        {/* Header */}
        <header className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
          <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
            <div className="font-jetbrains font-bold text-xl text-glow">
              <span className="text-primary">&lt;</span>SuhasGV<span className="text-primary"> /&gt;</span>
            </div>
            <div className="flex items-center gap-6">
              <a href="#about" className="hover:text-primary transition-colors">About</a>
              <a href="#skills" className="hover:text-primary transition-colors">Skills</a>
              <a href="#projects" className="hover:text-primary transition-colors">Projects</a>
              <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                className="border-glow rounded-full"
              >
                {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </Button>
            </div>
          </nav>
        </header>

        {/* Hero Section */}
        <section className="pt-24 pb-20 px-6">
          <div className="container mx-auto text-center">
            <div className="mb-8">
              <div className="mb-6">
                <img 
                  src={profileImage} 
                  alt="Suhas GV Profile" 
                  className="w-32 h-32 rounded-full mx-auto mb-6 border-4 border-glow object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>
              <h1 className="font-poppins font-bold text-6xl md:text-8xl mb-4 text-glow">
                Suhas GV
              </h1>
              <p className="font-inter text-xl md:text-2xl text-muted-foreground mb-2">
                Web Developer & UI/UX Designer
              </p>
              <p className="font-jetbrains text-primary font-medium">
                B.E Electronics and Communication Engineering
              </p>
            </div>
            <div className="flex justify-center gap-4 mb-12">
              <Button className="relative overflow-hidden font-medium px-8 hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/50">
                <span className="relative z-10">View My Work</span>
                <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary-glow to-primary opacity-0 hover:opacity-100 transition-opacity duration-300 animate-pulse"></div>
              </Button>
              <Button variant="outline" className="border-glow hover:bg-primary/10 hover:scale-105 transition-all duration-300">
                <Mail className="mr-2 h-4 w-4" />
                Contact Me
              </Button>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 px-6 gradient-glow">
          <div className="container mx-auto">
            <h2 className="font-poppins font-bold text-4xl text-center mb-12 text-glow">
              About Me
            </h2>
            <div className="max-w-3xl mx-auto text-center">
              <p className="font-inter text-lg text-muted-foreground leading-relaxed mb-8">
                I'm a passionate web developer and UI/UX designer with a strong foundation in 
                Electronics and Communication Engineering. I love creating beautiful, functional 
                digital experiences that solve real-world problems. My journey combines technical 
                expertise with creative design thinking to build innovative web solutions.
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="border-glow">
                  <CardHeader>
                    <CardTitle className="font-poppins flex items-center gap-2">
                      <GraduationCap className="h-5 w-5" />
                      Education Timeline
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="relative pl-6 border-l-2 border-primary/30">
                      <div className="absolute -left-2 top-0 w-4 h-4 bg-primary rounded-full"></div>
                      <div className="space-y-1">
                        <p className="font-medium text-primary">B.E Electronics and Communication</p>
                        <p className="text-sm text-muted-foreground">Excel Engineering College</p>
                        <p className="text-xs text-muted-foreground">2020-2024</p>
                      </div>
                    </div>
                    <div className="relative pl-6 border-l-2 border-primary/30">
                      <div className="absolute -left-2 top-0 w-4 h-4 bg-accent rounded-full"></div>
                      <div className="space-y-1">
                        <p className="font-medium">Higher Secondary (12th)</p>
                        <p className="text-sm text-muted-foreground">Saraswathi Matric Higher Secondary School</p>
                        <p className="text-xs text-muted-foreground">Grade: 80%</p>
                      </div>
                    </div>
                    <div className="relative pl-6">
                      <div className="absolute -left-2 top-0 w-4 h-4 bg-secondary rounded-full"></div>
                      <div className="space-y-1">
                        <p className="font-medium">Secondary (10th)</p>
                        <p className="text-sm text-muted-foreground">Saraswathi Matric Higher Secondary School</p>
                        <p className="text-xs text-muted-foreground">Grade: 79%</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="border-glow">
                  <CardHeader>
                    <CardTitle className="font-poppins">Location</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="h-4 w-4" />
                      <span>Kallanatham (PO), Attur (TK)</span>
                    </div>
                    <p className="text-sm text-muted-foreground">Salem (DT), Tamil Nadu, India – 636141</p>
                    <div className="flex items-center gap-2 text-sm">
                      <Mail className="h-4 w-4" />
                      <span>gvsuhas77@gmail.com</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-20 px-6">
          <div className="container mx-auto">
            <h2 className="font-poppins font-bold text-4xl text-center mb-12 text-glow">
              <span className="font-jetbrains">&lt;</span>Skills<span className="font-jetbrains">/&gt;</span>
            </h2>
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div className="space-y-4">
                  <h3 className="font-jetbrains text-xl font-bold text-primary mb-4">Frontend Development</h3>
                  {[
                    { name: 'HTML/CSS', level: 90 },
                    { name: 'JavaScript', level: 85 },
                    { name: 'React', level: 88 }
                  ].map((skill, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-jetbrains text-sm">{skill.name}</span>
                        <span className="font-jetbrains text-xs text-primary">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-secondary/30 rounded-full h-2 border border-primary/20">
                        <div 
                          className="bg-gradient-to-r from-primary to-primary-glow h-2 rounded-full transition-all duration-1000 glow-effect" 
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="space-y-4">
                  <h3 className="font-jetbrains text-xl font-bold text-primary mb-4">Backend & Design</h3>
                  {[
                    { name: 'Node.js', level: 80 },
                    { name: 'UI/UX Design', level: 85 },
                    { name: 'Figma', level: 82 },
                    { name: 'Responsive Design', level: 90 }
                  ].map((skill, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-jetbrains text-sm">{skill.name}</span>
                        <span className="font-jetbrains text-xs text-primary">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-secondary/30 rounded-full h-2 border border-primary/20">
                        <div 
                          className="bg-gradient-to-r from-primary to-primary-glow h-2 rounded-full transition-all duration-1000 glow-effect" 
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-20 px-6 gradient-glow">
          <div className="container mx-auto">
            <h2 className="font-poppins font-bold text-4xl text-center mb-12 text-glow">
              <span className="font-jetbrains">&lt;</span>Live Projects<span className="font-jetbrains">/&gt;</span>
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {projects.map((project, index) => (
                <Card key={index} className="border-glow group hover:scale-105 transition-transform">
                  <CardHeader>
                    <CardTitle className="font-poppins flex items-center justify-between">
                      {project.title}
                      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button variant="ghost" size="icon">
                          <Github className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <ExternalLink className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, techIndex) => (
                        <Badge key={techIndex} variant="secondary" className="font-jetbrains text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20 px-6">
          <div className="container mx-auto text-center">
            <h2 className="font-poppins font-bold text-4xl mb-12 text-glow">
              Let's Work Together
            </h2>
            <div className="max-w-2xl mx-auto">
              <p className="font-inter text-lg text-muted-foreground mb-8">
                I'm always interested in new opportunities and exciting projects. 
                Let's connect and create something amazing together!
              </p>
              <div className="flex justify-center gap-6">
                <Button className="relative overflow-hidden font-medium px-8 hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/50">
                  <Mail className="mr-2 h-4 w-4 relative z-10" />
                  <span className="relative z-10">Send Email</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary-glow to-primary opacity-0 hover:opacity-100 transition-opacity duration-300 animate-pulse"></div>
                </Button>
                <Button variant="outline" className="border-glow hover:bg-primary/10 hover:scale-105 transition-all duration-300">
                  <Github className="mr-2 h-4 w-4" />
                  View GitHub
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 px-6 border-t border-border">
          <div className="container mx-auto text-center">
            <p className="font-jetbrains text-muted-foreground">
              © 2024 Suhas GV. Crafted with React & TailwindCSS
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Portfolio;