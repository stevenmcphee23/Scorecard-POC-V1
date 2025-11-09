import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { marked } from 'marked';
import Card from './common/Card';
import Button from './common/Button';
import Input from './common/Input';

const AIAssistant: React.FC = () => {
    const [prompt, setPrompt] = useState('');
    const [response, setResponse] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async () => {
        if (!prompt) return;

        setIsLoading(true);
        setError('');
        setResponse('');

        try {
            // Per guidelines, API key is in process.env.API_KEY and is assumed to be available.
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });
            
            const fullPrompt = `You are an AI assistant for a use case prioritization tool. A user is looking for ideas. 
            Based on their prompt, suggest a potential use case title, owner, and a brief description.
            User prompt: "${prompt}"
            
            Provide the response in a clear, concise format using Markdown.`;
            
            const result = await ai.models.generateContent({
              model: 'gemini-2.5-flash',
              contents: fullPrompt,
            });

            const parsedHtml = await marked.parse(result.text);
            setResponse(parsedHtml);
        } catch (e) {
            console.error(e);
            setError("An error occurred while communicating with the AI. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Card>
            <h3 className="text-xl font-bold text-slate-900 mb-2">✨ AI Assistant</h3>
            <p className="text-sm text-slate-500 mb-4">Stuck for ideas? Describe a business area or problem, and the AI will suggest a use case.</p>
            <div className="flex gap-4">
                 <div className="flex-grow">
                    <Input 
                        label="Describe a business area or problem"
                        name="ai-prompt"
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="e.g., 'high customer support ticket volume'"
                    />
                </div>
                <Button variant="primary" onClick={handleSubmit} disabled={isLoading || !prompt} className="self-end h-[42px]">
                    {isLoading ? 'Generating...' : 'Get Idea'}
                </Button>
            </div>
            {error && <p className="text-red-600 text-sm mt-4">{error}</p>}
            {response && (
                <div className="mt-4 p-4 bg-slate-50 rounded-md border border-slate-200">
                    <h4 className="font-semibold text-slate-800 mb-2">AI Suggestion:</h4>
                    <div 
                        className="prose prose-sm max-w-none text-slate-700"
                        dangerouslySetInnerHTML={{ __html: response }} 
                    />
                </div>
            )}
        </Card>
    );
};

export default AIAssistant;