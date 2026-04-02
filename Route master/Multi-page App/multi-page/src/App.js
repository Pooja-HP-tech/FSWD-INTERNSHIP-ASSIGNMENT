import{BrowserRouter as Router,Routes,Route,Link} from "react-router-dom";
function Home(){
  return(
    <div className="p=4">
      <h2 className="text-2xl font-bold mb-4">Home Page</h2>
      <p className="mb-2">Welcome to the Home page.</p>
      <ul classNme="list-disc ml-6 space-y-1">
        <li>This is a Single Page Application (SPA).</li>
        <li>Navigation happens without reloading the page.</li>
        <li>Built using React and React Router.</li>
        <li>Fast and smooth user experience</li>
        </ul>
        </div>
  );
}

function About(){
  return(
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">About Page</h2>
      <p className="mb-2">This is the About page.</p>
      <ul className="list-disc ml-6 space-y-1">
        <li>Uses React Router for navigation.</li>
        <li>Components are reused effectively.</li>
        <li>Clean and modular code structure.</li>
        <li>Helps in building scalable web apps</li>
      </ul>
    </div>
  );  
}
function Contact(){
  return(
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Contact Page</h2>
      <p className="mb-2">This is the Contact page.</p>
      <ul className="list-disc ml-6 space-y-1">
        <li>Email: example@email.com</li>
        <li>Phone: +91 9876543210</li>
        <li>Address:Banglore,India</li>
        <li>Available Monday-Friday, 9 AM - 5 PM</li>
      </ul>
    </div>
  );
}
export default function App() {
  return (
     <Router>
      <div className="p-4">
        <nav>
          <Link to ="/" style={{marginRight:"10px"}}>Home</Link>
          <Link to ="/about" style={{marginRight:"10px"}}>About</Link>
          <Link to ="/contact" style={{marginRight:"10px"}}>Contact</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
}
