import { motion } from "framer-motion";

const images = [
  "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800",
  "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800",
  "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800",
  "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800",
];

export default function TravelCollage() {
  return (
    <div className="relative h-[650px] w-full">

      <motion.img
        src={images[0]}
        className="absolute left-0 top-10 h-64 w-52 rounded-3xl object-cover shadow-2xl"
        animate={{ y: [0, -12, 0] }}
        transition={{ repeat: Infinity, duration: 5 }}
      />

      <motion.img
        src={images[1]}
        className="absolute right-0 top-0 h-80 w-60 rounded-3xl object-cover shadow-2xl"
        animate={{ y: [0, 15, 0] }}
        transition={{ repeat: Infinity, duration: 6 }}
      />

      <motion.img
        src={images[2]}
        className="absolute bottom-0 left-12 h-60 w-60 rounded-3xl object-cover shadow-2xl"
        animate={{ y: [0, -15, 0] }}
        transition={{ repeat: Infinity, duration: 5 }}
      />

      <motion.img
        src={images[3]}
        className="absolute bottom-16 right-12 h-64 w-52 rounded-3xl object-cover shadow-2xl"
        animate={{ y: [0, 12, 0] }}
        transition={{ repeat: Infinity, duration: 6 }}
      />

      <div className="absolute left-1/2 top-1/2 h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/20 blur-[90px]" />

    </div>
  );
}