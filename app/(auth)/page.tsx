
"use client";

import Header from "@/components/layout/Header";
import { useUser } from "@clerk/nextjs";
import { ArrowBigUp, AtomIcon, Edit, Share2 } from "lucide-react";
import Link from "next/link";
import React from "react";

const page = () => {
  const user = useUser();

  const buildResumeHref = `${!user?.isSignedIn ? "/sign-up" : "/dashboard"}`;

  return (
    <div>
      <Header />

      <section>
        <div className="py-8 px-6 mx-auto max-w-screen-xl text-center lg:py-16 lg:px-12 md:px-10">
          <h1 className="mt-4 lg:mt-8 mb-4 text-4xl font-extrabold tracking-tight leading-none text-black md:text-5xl lg:text-6xl">
            Build Your Resume <span className="text-primary-700 max-sm:block">With AI</span>
          </h1>
          <p className="mb-8 text-lg font-normal text-gray-700 lg:text-xl sm:px-16 xl:px-48">
            Effortlessly Craft a Professional Resume with Our AI-Powered Builder
          </p>

          {/* Top CTA row (Build your resume + Learn more) */}
          <div className="flex flex-col space-y-4 sm:flex-row sm:justify-center sm:space-y-0 sm:space-x-4">
            <Link
              href={buildResumeHref}
              className="relative flex h-11 w-full items-center justify-center px-6 before:absolute before:inset-0 before:rounded-full before:bg-primary-700 before:transition before:duration-300 hover:before:scale-105 active:duration-75 active:before:scale-95 sm:w-max"
            >
              <span className="relative text-base font-semibold text-white">
                Build your resume
              </span>
            </Link>

            <Link
              href="#learn-more"
              className="relative flex h-11 w-full items-center justify-center px-6 before:absolute before:inset-0 before:rounded-full before:border before:border-transparent before:bg-slate-200 before:bg-gradient-to-b before:transition before:duration-300 hover:before:scale-105 active:duration-75 active:before:scale-95 sm:w-max"
            >
              <span className="relative text-base font-semibold text-primary">
                Learn more
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-8 px-6 mx-auto max-w-screen-xl text-center lg:py-8 lg:px-12 md:px-10">
        <h2 className="font-bold text-3xl" id="learn-more">
          How it Works?
        </h2>
        <h2 className="text-md text-gray-500">Generate resume in just 3 steps</h2>

        {/* --- New feature tiles (Build | ATS | Screening | Interview) --- */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 md:px-6">
          {/* Build your resume tile */}
          <Link
            href={buildResumeHref}
            className="group block p-6 rounded-2xl border border-gray-100 bg-white hover:shadow-lg transition"
          >
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-full bg-gray-100">
                <ArrowBigUp className="w-6 h-6" />
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-lg">Build your resume</h3>
                <p className="text-sm text-gray-600 mt-1">Open the resume builder — same flow as before (Create template, edit details, share/download).</p>
                <div className="mt-3 text-sm text-primary-700 font-medium group-hover:underline">Open Builder →</div>
              </div>
            </div>
          </Link>

          {/* ATS Optimization tile */}
          <Link
            href="/dashboard/ats"
            className="group block p-6 rounded-2xl border border-gray-100 bg-white hover:shadow-lg transition"
          >
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-full bg-gray-100">
                <AtomIcon className="w-6 h-6" />
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-lg">ATS Score Analyzer</h3>
                <p className="text-sm text-gray-600 mt-1">Analyze and optimize your resume for Applicant Tracking Systems — keywords & formatting tips.</p>
                <div className="mt-3 text-sm text-primary-700 font-medium group-hover:underline">Open ATS →</div>
              </div>
            </div>
          </Link>

          {/* Resume Screening & Ranking tile */}
          <Link
            href="/dashboard/screening"
            className="group block p-6 rounded-2xl border border-gray-100 bg-white hover:shadow-lg transition"
          >
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-full bg-gray-100">
                <Edit className="w-6 h-6" />
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-lg">Resume Screening & Ranking</h3>
                <p className="text-sm text-gray-600 mt-1">Compare multiple resumes to a job description and get ranked match scores.</p>
                <div className="mt-3 text-sm text-primary-700 font-medium group-hover:underline">Open Screening →</div>
              </div>
            </div>
          </Link>

          {/* Interview Preparation tile */}
          <Link
            href="/dashboard/interview"
            className="group block p-6 rounded-2xl border border-gray-100 bg-white hover:shadow-lg transition"
          >
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-full bg-gray-100">
                <Share2 className="w-6 h-6" />
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-lg">Interview Preparation</h3>
                <p className="text-sm text-gray-600 mt-1">Generate role-based questions, sample answers and interviewer tips to practice.</p>
                <div className="mt-3 text-sm text-primary-700 font-medium group-hover:underline">Open Interview Prep →</div>
              </div>
            </div>
          </Link>
        </div>

        {/* --- Existing "How it Works" cards (kept as-is) --- */}
        <div className="mt-8 grid grid-cols-1 gap-8 text-center md:text-start md:grid-cols-2 lg:grid-cols-3 md:px-24">
          <div className="flex flex-col cursor-pointer p-8 border border-gray-100 rounded-3xl bg-white shadow-xl max-md:shadow-md shadow-gray-600/10 hover:shadow-gray-600/15 transition-shadow duration-300 items-center md:items-start justify-center md:justify-start">
            <AtomIcon className="h-8 w-8" />

            <h2 className="mt-4 text-xl font-bold text-black">Create Your Template</h2>

            <p className="mt-1 text-sm text-gray-600 md:text-justify">
              Start by selecting the color scheme for your resume template. Our
              single, professionally designed template ensures a clean and
              consistent look for all users.
            </p>
          </div>

          <div className="flex flex-col cursor-pointer p-8 border border-gray-100 rounded-3xl bg-white shadow-xl max-md:shadow-md shadow-gray-600/10 hover:shadow-gray-600/15 transition-shadow duration-300 items-center md:items-start justify-center md:justify-start">
            <Edit className="h-8 w-8" />

            <h2 className="mt-4 text-xl font-bold text-black">Update Your Information</h2>

            <p className="mt-1 text-sm text-gray-600 md:text-justify">
              Enter your personal details, work experience, education, and
              skills into the provided form. Our AI assists you in filling out
              each section accurately and effectively.
            </p>
          </div>

          <div className="flex flex-col cursor-pointer p-8 border border-gray-100 rounded-3xl bg-white shadow-xl max-md:shadow-md shadow-gray-600/10 hover:shadow-gray-600/15 transition-shadow duration-300 items-center md:items-start justify-center md:justify-start">
            <Share2 className="h-8 w-8" />

            <h2 className="mt-4 text-xl font-bold text-black">Share Your Resume</h2>

            <p className="mt-1 text-sm text-gray-600 md:text-justify">
              After completing your resume, save it securely and generate a
              shareable link. Easily update your information anytime and share
              the link with potential employers or download it in a preferred
              format.
            </p>
          </div>
        </div>

        {/* Lower CTA — replaced Get Started Today with Build your resume */}
        <div className="mt-20 text-center">
          <Link
            href={buildResumeHref}
            className="inline-block rounded-full bg-primary-700 px-12 py-3 text-sm font-medium text-white transition hover:bg-primary-800 focus:outline-none focus:ring focus:ring-primary-400"
          >
            <div className="flex items-center justify-center">
              <ArrowBigUp className="h-6 w-6 mr-2" />
              Build your resume
            </div>
          </Link>
        </div>
      </section>

      <footer className="backdrop-blur-md w-full">
        <div className="w-full mx-auto text-center max-w-screen-xl p-4 flex max-md:flex-col md:items-center md:justify-between">
          <span className="text-sm text-gray-500 sm:text-center">
            © 2024{" "}
            <span className="hover:text-primary-500 hover:cursor-pointer">ResumeAI™</span>
            . All Rights Reserved.
          </span>
          <Link href="https://github.com/Mahmud0808" className="me-4 md:me-6">
            <span className="hover:text-primary-500 mt-3 text-sm font-medium text-gray-500 sm:mt-0">
              Made by Adithya
            </span>
          </Link>
        </div>
      </footer>
    </div>
  );
};

export default page;


