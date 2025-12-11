const express = require("express");
const router = express.Router();
const Project = require("../models/Project");

// GET /api/projects -> all projects
router.get("/", async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects);
  } catch (error) {
    console.error("Error getting projects:", error.message);
    res.status(500).json({ message: "Server error" });
  }
});

// POST /api/projects/seed -> add sample projects (run once)
router.post("/seed", async (req, res) => {
  try {
    const sampleProjects = [
      {
        title: "DrishtiVaani – Smart Assistive Eyewear",
        tagline: "Helping visually impaired users with AI assistance",
        description:
          "Smart eyewear that uses computer vision and audio feedback to describe surroundings, read text, and assist with navigation.",
        techStack: ["React", "Node.js", "Express", "MongoDB", "Python", "OpenCV"],
        githubUrl: "https://github.com/your-username/drishti-vaani",
        imageUrl: "https://placehold.co/600x400?text=DrishtiVaani",
        featured: true,
      },
      {
        title: "BurnScan – Smart Burn Analysis System",
        tagline: "Fiber purity & contaminant detection for textile MSMEs",
        description:
          "Tool to analyze fabric burn-test data and help MSMEs quickly estimate fiber composition and detect impurities.",
        techStack: ["React", "Node.js", "Express", "MongoDB", "ML Model"],
        githubUrl: "https://github.com/your-username/burnscan",
        imageUrl: "https://placehold.co/600x400?text=BurnScan",
      },
      {
        title: "Sprouts Grow – Healthy Kids Meal Platform",
        tagline: "Tech-enabled mess service focusing on kids' nutrition",
        description:
          "Subscription-based meal platform that offers home-style, healthy meals for children with a simple dashboard for parents.",
        techStack: ["React", "Express", "MongoDB"],
        githubUrl: "https://github.com/your-username/sprouts-grow",
        imageUrl: "https://placehold.co/600x400?text=Sprouts+Grow",
      },
    ];

    await Project.deleteMany({});
    const inserted = await Project.insertMany(sampleProjects);
    res.json({ message: "Sample projects seeded", count: inserted.length });
  } catch (error) {
    console.error("Error seeding projects:", error.message);
    res.status(500).json({ message: "Seed failed" });
  }
});

module.exports = router;
