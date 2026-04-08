import { motion, AnimatePresence } from "framer-motion";
import { format } from "date-fns";

// 12 curated Unsplash images — one per month
// Replace any URL below with your own Google/Unsplash photo link
const MONTH_IMAGES = {
  January:   "https://images.unsplash.com/photo-1491002052546-bf38f186af56?w=1200&q=85",
  February:  "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=1200&q=85",
  March:     "https://images.unsplash.com/photo-1462275646964-a0e3386b89fa?w=1200&q=85",
  April:     "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=1200&q=85",
  May:       "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=85",
  June:      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=85",
  July:      "https://images.unsplash.com/photo-1468581264429-2548ef9eb732?w=1200&q=85",
  August:    "https://images.unsplash.com/photo-1504701954957-2010ec3bcec1?w=1200&q=85",
  September: "https://images.unsplash.com/photo-1508739826987-b79cd8b7da12?w=1200&q=85",
  October:   "https://images.unsplash.com/photo-1476041800959-2f6bb412c8ce?w=1200&q=80",
  November:  "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1200&q=85",
  December:  "https://images.unsplash.com/photo-1467803738586-46b7eb7b16a1?w=1200&q=85",
};

export default function HeroImage({ currentDate }) {
  const monthName = format(currentDate, "MMMM");
  const year      = format(currentDate, "yyyy");
  const imgSrc    = MONTH_IMAGES[monthName];

  return (
    <div
      className="relative overflow-hidden flex-shrink-0"
      style={{ height: "220px", background: "#1a140e" }}
    >
      {/* Crossfade image */}
      <AnimatePresence mode="wait">
        <motion.img
          key={monthName}
          src={imgSrc}
          alt={`${monthName} scenery`}
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </AnimatePresence>

      {/* Gradient overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to bottom, rgba(10,6,2,0.08) 0%, rgba(10,6,2,0.55) 100%)",
        }}
      />

      {/* Month text — bottom left */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`label-${monthName}`}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ delay: 0.15, duration: 0.4 }}
          style={{ position: "absolute", bottom: 0, left: 0, padding: "18px 22px" }}
        >
          <p
            style={{
              color: "rgba(255,255,255,0.65)",
              fontSize: "12px",
              fontWeight: 500,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              marginBottom: 2,
            }}
          >
            {year}
          </p>
          <h2
            style={{
              fontFamily: "'Georgia', serif",
              fontSize: "2.6rem",
              fontWeight: 900,
              color: "#fff",
              lineHeight: 1,
              letterSpacing: "-0.02em",
              textShadow: "0 2px 20px rgba(0,0,0,0.4)",
            }}
          >
            {monthName}
          </h2>
        </motion.div>
      </AnimatePresence>

      {/* Top-right badge */}
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          background: "linear-gradient(135deg,#e8652a,#f08030)",
          color: "#fff",
          padding: "10px 18px",
          borderBottomLeftRadius: "18px",
          boxShadow: "0 4px 16px rgba(232,101,42,0.4)",
        }}
      >
        <p style={{ fontSize: "13px", fontWeight: 800, letterSpacing: "0.04em", lineHeight: 1.1 }}>
          {monthName.slice(0, 3).toUpperCase()}
        </p>
        <p style={{ fontSize: "11px", opacity: 0.85, lineHeight: 1.2, fontWeight: 500 }}>
          {year}
        </p>
      </div>
    </div>
  );
}