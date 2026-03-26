// import React from "react";
// import Card from "react-bootstrap/Card";
// import { ImPointRight } from "react-icons/im";

// function AboutCard() {
//   return (
//     <Card className="quote-card-view">
//       <Card.Body>
//         <blockquote className="blockquote mb-0">
//           <p style={{ textAlign: "justify" }}>
//             Hi everyone! I’m <span className="purple">Pratyaksh Garg</span>{" "}
//             from <span className="purple">, India</span>.
//             <br />
//             I’m currently working as a{" "}
//             <span className="purple">Software Developer</span> at{" "}
//             <span className="purple">Juspay</span>.
//             <br />I hold an Integrated M.Sc. (IMSc) in{" "}
//             <span className="purple">Mathematics and Computing</span> from{" "}
//             <span className="purple">BIT Mesra</span>.
//             <br />
//             <br />
//             Outside of coding, I love engaging in activities that keep me
//             creative and inspired:
//           </p>

//           <ul>
//             <li className="about-activity">
//               <ImPointRight /> Playing Games 🎮
//             </li>
//             <li className="about-activity">
//               <ImPointRight /> Writing Tech Blogs ✍️
//             </li>
//             <li className="about-activity">
//               <ImPointRight /> Traveling and Exploring New Places 🌍
//             </li>
//           </ul>

//           <p style={{ color: "rgb(155 126 172)" }}>
//             "Strive to build things that make a difference!"{" "}
//           </p>
//           <footer className="blockquote-footer">Soumyajit</footer>
//         </blockquote>
//       </Card.Body>
//     </Card>
//   );
// }

// export default AboutCard;

import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi everyone! I’m <span className="purple">Pratyaksh Garg</span>{" "}
            from <span className="purple">India</span>.
            <br />
            I’m a <span className="purple">Full-Stack Developer</span> specializing in the <span className="purple">MERN Stack</span>.
            <br />
            I am currently pursuing my B.Tech at <span className="purple">Lovely Professional University</span> with a CGPA of <span className="purple">8.59</span>.
            <br />
            <br />
            Apart from coding, some other activities that I love to do:
          </p>

          <ul>
            <li className="about-activity">
              <ImPointRight /> Strategy Gaming ♟️
            </li>
            <li className="about-activity">
              <ImPointRight /> Mentoring Aspiring Developers 🤝
            </li>
            <li className="about-activity">
              <ImPointRight /> Traveling and Exploring New Cultures 🌍
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "Strive to build things that make a difference!"{" "}
          </p>
          <footer className="blockquote-footer">Pratyaksh</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;