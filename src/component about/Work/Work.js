import React from "react";
import "./Work.css";

const Work = () => {
  return (
    <div className="Hero">
        <h2>Portfolio Projects</h2>
        <p>
        Dive into my web development portfolio, showcasing projects that
        highlight my skills and expertise as a web developer. From responsive
        designs to dynamic functionality, each project reflects my passion for
        creating engaging and user-friendly web experiences. As a skilled web
        developer, I bring creativity and technical prowess to every project,
        ensuring high-quality results that exceed expectations.
        </p>

        <div class="projects">
        <div class="card">
            <h3>CodeVarsha</h3>
            <p>
            CodeVarsha, a dynamic tech community aimed at fostering
            collaboration, innovation, and skill development. Played a key role
            in developing and launching the official website, connecting
            students and professionals across colleges to participate in
            hackathons, workshops, and collaborative projects. Facilitated
            networking, mentorship, and career growth opportunities through
            curated resources and impactful events.
            </p>
        </div>

        <div class="card">
            <h3>Blood Junction</h3>
            <p>
            BloodJunction: Your go-to for blood donation, requests, events,
            blogs, news, and more. Join us in saving lives!
            </p>
        </div>
        </div>
    </div>
);
};

export default Work;
