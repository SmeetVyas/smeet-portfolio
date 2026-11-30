export const profile = {
  name: 'Smeet Vyas',
  email: 'vyassmeet512@gmail.com',
  github: 'https://github.com/SmeetVyas',
  linkedin: '#', // TODO: add your LinkedIn URL
  instagram: '#', // TODO: add your Instagram URL
}
export const nav = ['Home', 'About', 'Skills', 'Projects', 'Education', 'Contact']
// status: practiced | learning | basic
export const skills = {
  Frontend: [['HTML5', 'practiced'], ['CSS3', 'practiced'], ['JavaScript', 'practiced'], ['React.js', 'learning']],
  Backend: [['Python', 'practiced'], ['Django', 'practiced'], ['Java', 'basic']],
  Programming: [['C', 'practiced'], ['C++', 'practiced']],
  Database: [['DBMS', 'practiced'], ['SQL', 'learning']],
  Tools: [['Git', 'practiced'], ['GitHub', 'practiced'], ['VS Code', 'practiced']],
}
export const projects = [
  {
    id: 'luxora', tone: 'rose', mark: 'LUXORA',
    title: 'LUXORA – Premium E-Commerce Website',
    desc: 'A premium fashion e-commerce frontend designed to provide a modern online shopping experience with elegant visuals, product discovery, and shopping interface features.',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    features: ['Premium fashion homepage', 'Categories and collections', 'Product search and filtering', 'Cart and wishlist interface', 'Login and registration interface', 'Checkout and promo code interface', 'Admin dashboard UI (products, brands, orders)', 'Responsive design'],
    note: 'Frontend interface only. No real payment processing or backend authentication is claimed.',
    demo: 'https://luxora-premium-three.vercel.app/', github: '#', image: null,
  },
  {
    id: 'sentinel', tone: 'teal', mark: 'API SENTINEL',
    title: 'API Sentinel – API Testing & Monitoring Platform',
    desc: 'A web-based API testing and monitoring project built using Python and Django. It is designed around API development, testing workflows, monitoring, and reporting.',
    tech: ['Python 3.13', 'Django 6.1'],
    features: ['Core Workspace: Dashboard, Projects', 'API Testing: Request Builder, Endpoints, Test Suites, Test History, Regression Compare', 'Monitoring & Reports: Health Monitors, QA Analytics, API Docs', 'Platform: Security & Settings'],
    note: 'These are modules shown in the application interface, not a claim that each is fully tested.',
    demo: 'https://smeet.pythonanywhere.com/login/?next=/', github: '#', image: null,
  },
]
