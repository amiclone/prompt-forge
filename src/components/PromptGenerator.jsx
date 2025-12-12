import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Copy, Check, Wand2 } from 'lucide-react';
import { generatePrompt } from '../utils/generator';
import './PromptGenerator.css'; // We'll create this for component specific styles if needed, or use inline/global

const PromptGenerator = () => {
    const [idea, setIdea] = useState('');
    const [generatedPrompt, setGeneratedPrompt] = useState('');
    const [loading, setLoading] = useState(false);
    const [copied, setCopied] = useState(false);

    const handleGenerate = async () => {
        if (!idea.trim()) return;
        setLoading(true);
        setGeneratedPrompt('');
        try {
            const result = await generatePrompt(idea);
            setGeneratedPrompt(result);
        } catch (error) {
            console.error("Generation failed", error);
        } finally {
            setLoading(false);
        }
    };

    const copyToClipboard = () => {
        if (!generatedPrompt) return;
        navigator.clipboard.writeText(generatedPrompt);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="generator-container">
            <motion.div
                className="input-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <div className="input-header">
                    <Wand2 className="icon-pulse" size={24} color="var(--accent-primary)" />
                    <h2>Magic Prompt Creator</h2>
                </div>

                <textarea
                    placeholder="Describe your idea (e.g., 'A futuristic city in the clouds')..."
                    value={idea}
                    onChange={(e) => setIdea(e.target.value)}
                    className="idea-input"
                    rows={4}
                />

                <button
                    className={`generate-btn ${loading ? 'loading' : ''}`}
                    onClick={handleGenerate}
                    disabled={loading || !idea.trim()}
                >
                    {loading ? (
                        <span className="spinner"></span>
                    ) : (
                        <>
                            <Sparkles size={18} />
                            Generate Prompt
                        </>
                    )}
                </button>
            </motion.div>

            <AnimatePresence>
                {generatedPrompt && (
                    <motion.div
                        className="result-card"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    >
                        <div className="result-header">
                            <h3>Generated Result</h3>
                            <button className="copy-btn" onClick={copyToClipboard} title="Copy to clipboard">
                                {copied ? <Check size={16} color="#4ade80" /> : <Copy size={16} />}
                            </button>
                        </div>
                        <p className="prompt-text">{generatedPrompt}</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default PromptGenerator;
