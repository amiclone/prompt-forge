export const generatePrompt = async (idea) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const templates = [
                `High-quality detailed photograph of ${idea}, cinematic lighting, 8k resolution, highly detailed, photorealistic, shallow depth of field, bokeh, shot on 35mm lens.`,
                `Cyberpunk illustration of ${idea}, neon lights, futuristic city background, vivid colors, digital art, highly detailed, sharp focus, trending on ArtStation.`,
                `Oil painting of ${idea} in the style of Van Gogh, thick brushstrokes, vibrant swirls, starry night sky, emotional, textured, masterpiece.`,
                `Minimalist vector art of ${idea}, flat design, clean lines, pastel colors, white background, simple, elegant, iconic.`
            ];
            // Simple random selection for variety
            const randomTemplate = templates[Math.floor(Math.random() * templates.length)];
            resolve(randomTemplate);
        }, 1500); // 1.5s delay simulation
    });
};
