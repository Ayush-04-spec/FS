import React, { useEffect, useState } from "react";
import { FaClock, FaRupeeSign, FaBookOpen } from "react-icons/fa";
import axios from "axios";
import api from "../api/axios";
import { useTranslation } from 'react-i18next';

const dummyCourses = [
  {
    courseName: "Spring Boot Mastery",
    courseOverview: "Complete backend development course with Spring Boot and JPA.",
    courseStructure: "Core concepts, REST APIs, Projects",
    durationAndCommitment: "8 weeks",
    whoThisCourseIsFor: "Beginners & Java Developers",
    price: 2999,
    isActive: true,
  },
  {
    courseName: "Full Stack Java Developer",
    courseOverview: "End-to-end full stack development with real-world projects.",
    courseStructure: "Frontend, Backend, Database",
    durationAndCommitment: "12 weeks",
    whoThisCourseIsFor: "Students & Job Seekers",
    price: 4999,
    isActive: true,
  },
];

const Courses = () => {
  const { t } = useTranslation();
  const [courses, setCourses] = useState(dummyCourses);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true);
        const response = await api.get(
          "api/courses"
        );
        setCourses(response.data);
      } catch (err) {
        console.error("Failed to load courses", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  return (
    <section
      className="bg-[var(--bg-base)]
                 min-h-screen py-20 px-6"
    >
      {/* Header */}
      <div className="max-w-7xl mx-auto text-center mb-14" data-animate>
        <h1
          className="section-heading md:!text-5xl tracking-wide
                     text-[var(--accent-primary)] drop-shadow-[0_0_20px_var(--accent-glow)]"
        >
          {t('pages.courses.heading')}
        </h1>
        <p className="mt-4 text-[var(--text-secondary)] max-w-2xl mx-auto">
          {t('pages.courses.subtitle')}
        </p>
      </div>

      {/* Loading */}
      {loading && (
        <p className="text-center text-[var(--accent-primary)] font-semibold">
          {t('pages.courses.loading')}
        </p>
      )}

      {/* Courses Grid */}
      <div className="max-w-7xl mx-auto grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {courses.map((course, index) => (
          <div
            key={index}
            data-animate
            className="card !p-0 overflow-hidden flex flex-col"
          >
            {/* Card Header */}
            <div
              className="p-6
                         bg-[var(--bg-elevated)] border-b border-[var(--border-subtle)]
                         text-[var(--text-primary)]"
            >
              <h2 className="text-xl font-bold tracking-wide flex items-center gap-2">
                <FaBookOpen className="text-[var(--accent-primary)]" />
                {course.courseName}
              </h2>
            </div>

            {/* Card Body */}
            <div className="p-6 space-y-4 text-[var(--text-secondary)] flex-1">
              <p className="text-sm leading-relaxed text-[var(--text-primary)]">
                {course.courseOverview}
              </p>

              <div className="text-sm">
                <span className="badge !px-0 bg-transparent border-none text-[var(--accent-primary)]">
                  {t('pages.courses.label.structure')}
                </span>{" "}
                {course.courseStructure}
              </div>

              <div className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
                <FaClock className="text-[var(--accent-cold)]" />
                <span>{course.durationAndCommitment}</span>
              </div>

              <div className="text-sm">
                <span className="badge !px-0 bg-transparent border-none text-[var(--accent-primary)]">
                  {t('pages.courses.label.targetAudience')}
                </span>{" "}
                {course.whoThisCourseIsFor}
              </div>
            </div>

            {/* Card Footer */}
            <div
              className="px-6 py-4 flex items-center justify-between
                         border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
            >
              <div className="flex items-center gap-1 text-lg font-bold text-[var(--accent-cold)]">
                <FaRupeeSign className="text-base" />
                {course.price}
              </div>

              
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Courses;