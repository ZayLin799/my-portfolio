import Link from "next/link";
import { AiOutlineMail, AiOutlinePhone } from "react-icons/ai";
import { BsFillPersonLinesFill } from "react-icons/bs";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { HiOutlineChevronDoubleUp } from "react-icons/hi";

import { personalProfile } from "../data/portfolio";

const Contact = () => (
  <footer id="contact" className="section-shell contact-section">
    <div className="section-heading">
      <p className="eyebrow">Contact</p>
      <h2>Hiring, freelance work, and recruiter outreach are all welcome.</h2>
    </div>

    <div className="surface-panel contact-card">
      <div className="contact-intro">
        <p className="eyebrow">Direct contact</p>
        <h3>{personalProfile.name}</h3>
        <p className="body-copy">
          If you are hiring for a full-stack engineer who can contribute across
          product, backend, frontend, and infrastructure, send me a note. I am
          especially interested in roles that need end-to-end ownership across
          requirements, architecture, delivery, and production operations.
        </p>
      </div>

      <div className="contact-methods">
        <div className="contact-details">
          <a href={`mailto:${personalProfile.email}`} className="contact-row">
            <AiOutlineMail size={18} />
            <span>{personalProfile.email}</span>
          </a>
          {personalProfile.phones.map(({ country, number }) => (
            <a
              key={number}
              href={`tel:${number.replace(/\s/g, "")}`}
              className="contact-row"
            >
              <AiOutlinePhone size={18} />
              <span>
                {number} ({country})
              </span>
            </a>
          ))}
        </div>

        <div className="contact-links contact-social-links">
          <a href={personalProfile.linkedinUrl} target="_blank" rel="noreferrer">
            <FaLinkedinIn size={18} />
            LinkedIn
          </a>
          <a href={personalProfile.githubUrl} target="_blank" rel="noreferrer">
            <FaGithub size={18} />
            GitHub
          </a>
          <a href={personalProfile.resumeUrl} target="_blank" rel="noreferrer">
            <BsFillPersonLinesFill size={18} />
            Resume
          </a>
        </div>
      </div>
    </div>

    <div className="back-to-top">
      <Link href="/#home" className="back-link">
        <HiOutlineChevronDoubleUp size={18} />
        Back to top
      </Link>
    </div>
  </footer>
);

export default Contact;
