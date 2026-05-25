import { Button } from "@/components/ui/button";
import './Navbar.css';
//import Link from "next/link";


const Navbar = () => {
    return (
       <div  className="flex flex-col w-full bg-amber-600">
       <div className="name">
        <h1>Spa</h1>
        <h2>Sento</h2>
       </div>
       <ul>
       <li>Accueil</li>
       <li>Services</li>
       <li></li>
       <li> A propos</li>
       </ul>
    <Button variant="outline">Button
     <a href="/login">Log in </a>
    </Button>
       </div>
    );
};

export default Navbar;