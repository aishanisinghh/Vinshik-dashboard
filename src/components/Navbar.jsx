import { Mail, Settings } from "lucide-react";
import profilepic from "../assets/profilepic.svg";

export default function Navbar() {
  return (
    <header className="h-16 bg-white border-b flex items-center px-4">
      <div className="flex items-center gap-3 ml-auto">
        <button className="p-2 rounded-lg border hover:bg-gray-100">
          <Mail size={18} />
        </button>
        <button className="p-2 rounded-lg border hover:bg-gray-100">
          <Settings size={18} />
        </button>
        <img src={profilepic} alt="Profile pic" className="h-12 w-10" />
      </div>
    </header>
  );
}
