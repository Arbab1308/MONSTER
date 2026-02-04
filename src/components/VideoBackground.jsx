import React from "react";
import { motion, AnimatePresence } from "framer-motion";

const VideoBackground = ({ activeProduct }) => {
    return (
        <div className="absolute inset-0 w-full h-full overflow-hidden bg-black z-0">
            <AnimatePresence>
                <motion.video
                    key={activeProduct.video}
                    src={activeProduct.video}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1, ease: "easeInOut" }}
                    className="absolute inset-0 object-cover"
                    style={{ width: '100vw', height: '100vh', objectPosition: 'center 30%' }}
                    autoPlay
                    loop
                    muted
                    playsInline
                />
            </AnimatePresence>
        </div>
    );
};

export default VideoBackground;
