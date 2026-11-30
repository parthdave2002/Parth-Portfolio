import React, { lazy, Suspense } from 'react';
import LoadingFallback from '../common/LoadingFallback';

const Dashboard = lazy(() => import('./dashboard'));
const MyEducation = lazy(() => import("../My Education/My-Education"));
const MySkill = lazy(() => import("../My Skills/My-Skill"));
const ContactUs = lazy(() => import("../ContactUs/ContactUs"));
const Testimonial = lazy(() => import("../Testimonial/Testimonial"));
const Services = lazy(() => import("../Services/Services"));
const About = lazy(() => import("../About/About"));

const IndexDashboard = () => {
  return (
    <div className="relative w-full min-h-screen bg-[#0a0512] text-white overflow-hidden">
      {/* Global Background Glow Orbs for smooth layout continuity */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-purple-600/15 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-[25%] -left-40 w-[500px] h-[500px] bg-purple-900/20 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-[60%] -right-40 w-[600px] h-[600px] bg-purple-800/20 rounded-full blur-[160px] pointer-events-none" />

      {/* Main Content Area */}
      <div className="relative z-10">
        <Suspense fallback={<LoadingFallback />}>
          <Dashboard />
        </Suspense>
        
        <Suspense fallback={null}>
          <About /> 
          <MyEducation />
          <MySkill />
          <Services />
          <Testimonial />
          <ContactUs />
        </Suspense>
      </div>
    </div>
  );
}

export default IndexDashboard; 