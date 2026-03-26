import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";

// Replace these with your actual image imports once you add them to your Assets folder
import sonicStreamImg from "../../Assets/Projects/sonic-stream.png"; 
import geoSocialImg from "../../Assets/Projects/geo-social.png";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are the primary projects I've been focusing on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={sonicStreamImg}
              isBlog={false}
              title="SonicStream"
              description="A high-performance music streaming platform built with the MERN stack. Features include real-time audio playback, personalized playlists, and a seamless user interface. Integrated with Cloudinary for media storage and JWT for secure user authentication."
              ghLink="https://github.com/PratyakshGarg05/SonicStream" // Update with your actual repo link
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={geoSocialImg}
              isBlog={false}
              title="Real-Time Geo-Social App"
              description="A location-based social networking application that allows users to connect in real-time. Built using React and Node.js with Socket.io for live updates. Features a dynamic map interface (Leaflet/Google Maps) to discover nearby users and activities."
              ghLink="https://github.com/PratyakshGarg05/Real_Time_Geo_Social_App" // Update with your actual repo link
            />
          </Col>

        </Row>
      </Container>
    </Container>
  );
}

export default Projects;