/* Diagnostics: what the server script answered, which API pieces exist, the last use. */

import { useState } from 'preact/hooks';
import { useApp } from '../../hooks.js';
import { Note, Section } from './parts.jsx';

export const Diagnostics = () => {
    const { report, toast } = useApp();
    const [text, setText] = useState('');

    const run = async () => {
        setText('Running…');
        setText(await report());
    };

    const copy = async () => {
        const next = await report();
        setText(next);
        try {
            await navigator.clipboard.writeText(next);
            toast('Report copied');
        } catch {
            toast('Select the text and copy it by hand', true);
        }
    };

    return (
        <Section title="Diagnostics">
            <div class="flex gap-1.5">
                <button onClick={run}>Run check</button>
                <button onClick={copy}>Copy report</button>
            </div>
            {text ? (
                <pre class="mt-2 max-h-80 overflow-auto rounded bg-code p-2 font-mono text-[11px] leading-snug whitespace-pre-wrap select-text">
                    {text}
                </pre>
            ) : (
                <Note class="mt-1.5">Checks the server script and the client API, and lists the last few uses.</Note>
            )}
        </Section>
    );
};
