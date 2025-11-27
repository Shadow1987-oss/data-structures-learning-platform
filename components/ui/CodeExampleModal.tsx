'use client';
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './dialog';
import { Button } from './button';
import { Copy, Check, Download, Code2 } from 'lucide-react';

export type ProgrammingLanguage = 'typescript' | 'python' | 'java' | 'cpp';

export interface CodeExample {
  language: ProgrammingLanguage;
  code: string;
  filename: string;
}

interface CodeExampleModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  examples: CodeExample[];
}

const languageLabels: Record<ProgrammingLanguage, string> = {
  typescript: 'TypeScript',
  python: 'Python',
  java: 'Java',
  cpp: 'C++',
};

const languageExtensions: Record<ProgrammingLanguage, string> = {
  typescript: 'ts',
  python: 'py',
  java: 'java',
  cpp: 'cpp',
};

export function CodeExampleModal({
  open,
  onClose,
  title,
  description,
  examples,
}: CodeExampleModalProps) {
  const [selectedLanguage, setSelectedLanguage] = useState<ProgrammingLanguage>(
    examples[0]?.language || 'typescript'
  );
  const [copied, setCopied] = useState(false);

  const currentExample = examples.find((ex) => ex.language === selectedLanguage) || examples[0];

  const handleCopy = async () => {
    if (!currentExample) return;
    
    try {
      await navigator.clipboard.writeText(currentExample.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleDownload = () => {
    if (!currentExample) return;

    const blob = new Blob([currentExample.code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = currentExample.filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent className="max-w-4xl max-h-[85vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Code2 className="h-5 w-5" />
            {title}
          </DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>

        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Language selector */}
          <div className="flex gap-2 mb-3 flex-wrap">
            {examples.map((example) => (
              <Button
                key={example.language}
                variant={selectedLanguage === example.language ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedLanguage(example.language)}
                className={
                  selectedLanguage === example.language
                    ? 'bg-purple-600 hover:bg-purple-700'
                    : ''
                }
              >
                {languageLabels[example.language]}
              </Button>
            ))}
          </div>

          {/* Code display */}
          <div className="flex-1 relative rounded-lg border border-gray-200 bg-slate-900 overflow-hidden flex flex-col">
            {/* Header with filename and actions */}
            <div className="flex items-center justify-between px-4 py-2 bg-slate-800 border-b border-slate-700">
              <span className="text-sm font-mono text-slate-300">
                {currentExample?.filename}
              </span>
              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleCopy}
                  className="h-8 text-slate-300 hover:text-white hover:bg-slate-700"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 mr-1" />
                      Copiado
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 mr-1" />
                      Copiar
                    </>
                  )}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleDownload}
                  className="h-8 text-slate-300 hover:text-white hover:bg-slate-700"
                >
                  <Download className="h-4 w-4 mr-1" />
                  Descargar
                </Button>
              </div>
            </div>

            {/* Code content */}
            <div className="flex-1 overflow-auto p-4">
              <pre className="text-sm">
                <code className="text-slate-100 font-mono leading-relaxed whitespace-pre">
                  {currentExample?.code}
                </code>
              </pre>
            </div>
          </div>

          {/* Footer info */}
          <div className="mt-3 text-xs text-gray-500">
            💡 Puedes copiar el código al portapapeles o descargarlo como archivo .
            {languageExtensions[selectedLanguage]}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
