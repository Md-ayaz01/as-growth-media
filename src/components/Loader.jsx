import { motion } from "framer-motion";
import "../styles/animations.css";

function Loader() {
  return (
    <motion.div
      className="loader"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 1.2, delay: 0.5 }}
    >
      <div className="spinner"></div>
    </motion.div>
  );
}

export default Loader;
