import React, { useState } from "react";
import Header from "./Header";
import Hero from "./Hero";
import Benefits from "./Benefits";
import Requirements from "./Requirements";
import Earnings from "./Earnings";
import SignUpForm from "./SignUpForm";
import Footer from "./Footer";

const UberDriverClone: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    city: "",
    vehicle: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Application submitted! We'll be in touch soon.");
  };

  return (
    <div className="min-h-screen bg-white">
      <Header isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
      <Hero />
      <Benefits />
      <Requirements />
      <Earnings />
      <SignUpForm 
        formData={formData} 
        handleInputChange={handleInputChange} 
        handleSubmit={handleSubmit} 
      />
      <Footer />
    </div>
  );
};

export default UberDriverClone;