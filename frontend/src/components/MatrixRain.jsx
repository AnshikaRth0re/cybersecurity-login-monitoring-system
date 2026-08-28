import { useEffect, useRef } from "react";

function MatrixRain() {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resize();
        window.addEventListener("resize", resize);

        const chars =
            "アイウエオカキクケコサシスセソ0123456789ABCDEF$#@%&";
        const fontSize = 16;
        let columns = Math.floor(canvas.width / fontSize);
        let drops = Array(columns)
            .fill(0)
            .map(() => Math.random() * -100);

        const draw = () => {
            // Halka black trail effect
            ctx.fillStyle = "rgba(5, 8, 15, 0.08)";
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.fillStyle = "#22d3ee";
            ctx.font = `${fontSize}px monospace`;

            drops.forEach((y, i) => {
                const text = chars.charAt(
                    Math.floor(Math.random() * chars.length)
                );
                ctx.fillText(text, i * fontSize, y * fontSize);

                if (y * fontSize > canvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i] += 0.5;
            });
        };

        const interval = setInterval(draw, 50);

        return () => {
            clearInterval(interval);
            window.removeEventListener("resize", resize);
        };
    }, []);

    return <canvas id="matrix-rain" ref={canvasRef} />;
}

export default MatrixRain;
