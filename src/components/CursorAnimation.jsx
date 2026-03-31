// import { motion } from "framer-motion";
// import { useEffect, useState } from "react";

// const CursorAnimation = () => {
//   const [position, setPosition] = useState({ x: 0, y: 0 });

//   useEffect(() => {
//     const moveCursor = (e) => {
//       setPosition({ x: e.clientX, y: e.clientY });
//     };

//     window.addEventListener("mousemove", moveCursor);

//     return () => {
//       window.removeEventListener("mousemove", moveCursor);
//     };
//   }, []);

//   return (
//     <motion.div
//       className="fixed top-0 left-0 w-10 h-10 rounded-full bg-blue-500 pointer-events-none z-[9999] blur-sm opacity-80"
//       animate={{
//         x: position.x - 20,
//         y: position.y - 20,
//       }}
//       transition={{
//         type: "spring",
//         stiffness: 300,
//         damping: 20,
//       }}
//     />
//   );
// };

// export default CursorAnimation;

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

const CursorAnimation = () => {
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth follow
  const smoothX = useSpring(mouseX, {
    stiffness: 500,
    damping: 30,
  });

  const smoothY = useSpring(mouseY, {
    stiffness: 500,
    damping: 30,
  });

  useEffect(() => {
    const moveCursor = (e) => {
      mouseX.set(e.clientX - 20);
      mouseY.set(e.clientY - 20);
    };

    window.addEventListener("mousemove", moveCursor);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
    };
  }, []);

  return (
    <motion.div
      style={{
        translateX: smoothX,
        translateY: smoothY,
      }}
      className="fixed top-0 left-0 w-10 h-10 rounded-full bg-blue-500 pointer-events-none z-[9999] opacity-80"
    />
  );
};

export default CursorAnimation;