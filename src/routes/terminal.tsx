import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, useRef, useEffect, useCallback } from "react";
import { Window } from "@/components/chrome/Window";

export const Route = createFileRoute("/terminal")({
  head: () => ({
    meta: [
      { title: "Terminal — PIXEL//DEV" },
      { name: "description", content: "Interactive command line interface." },
    ],
  }),
  component: TerminalPage,
});

const HELP_TEXT = `Available commands:
  help      - Print this menu
  whoami    - Print user information
  ls        - List directory contents
  cat       - Concatenate and print files (ex: cat about.txt)
  clear     - Clear terminal
  start     - Launch GUI
  github    - Open my GitHub profile`;

interface HistoryItem {
  id: string;
  type: "command" | "output";
  content: string;
}

function TerminalPage() {
  const [history, setHistory] = useState<HistoryItem[]>([
    { id: "0", type: "output", content: "PIXEL//OS System Terminal v1.0.0" },
    { id: "1", type: "output", content: "Type 'help' to see a list of commands." },
  ]);
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const handleCommand = useCallback((cmd: string) => {
    const trimmed = cmd.trim();
    if (!trimmed) return;

    const command = trimmed.split(/\s+/)[0].toLowerCase();

    setHistory((prev) => [
      ...prev,
      { id: Date.now().toString(), type: "command", content: trimmed },
    ]);

    let output = "";

    switch (command) {
      case "help":
        output = HELP_TEXT;
        break;
      case "whoami":
        output = "user: guest\npermissions: read-only";
        break;
      case "ls":
        output = "about.txt  contact.txt  skills.sys  projects.exe";
        break;
      case "cat": {
        const file = trimmed.split(/\s+/)[1];
        if (file === "about.txt") {
          output = "I'm Guilherme. A systems programmer & full-stack engineer from Portugal.";
        } else if (file === "contact.txt") {
          output = "Email: guilhermesales4563@gmail.com";
        } else if (file === "skills.sys") {
          output = "Loading binary module... ERROR: MUST RUN AS ROOT";
        } else if (file) {
          output = `cat: ${file}: No such file or directory`;
        } else {
          output = "cat: missing file operand";
        }
        break;
      }
      case "clear":
        setHistory([]);
        setInput("");
        return;
      case "start":
        navigate({ to: "/" });
        return;
      case "github":
        window.open("https://github.com/kill74", "_blank");
        output = "Opening connection...";
        break;
      default:
        output = `Command not found: ${command}. Type 'help' for available commands.`;
    }

    setHistory((prev) => [
      ...prev,
      { id: (Date.now() + 1).toString(), type: "output", content: output },
    ]);
  }, [navigate]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  return (
    <div className="space-y-6">
      <h1 className="font-pixel text-2xl sm:text-3xl">► COMMAND_LINE</h1>

      <Window title="cmd.exe" tone="cyan" className="max-w-4xl mx-auto h-[60vh] flex flex-col">
        <div
          ref={scrollRef}
          className="flex-1 bg-ink text-retro-cyan font-mono-retro p-4 overflow-y-auto w-full text-lg cursor-text"
          onClick={() => inputRef.current?.focus()}
        >
          {history.map((item) => (
            <div key={item.id} className="whitespace-pre-wrap mb-2 leading-relaxed">
              {item.type === "command" && <span className="text-retro-lime mr-2">C:\&gt;</span>}
              {item.content}
            </div>
          ))}

          <div className="flex items-center">
            <span className="text-retro-lime mr-2">C:\&gt;</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleCommand(input);
                  setInput("");
                }
              }}
              className="flex-1 bg-transparent outline-none text-retro-cyan border-none p-0 m-0 shadow-none caret-transparent leading-relaxed"
              autoFocus
              spellCheck={false}
              autoComplete="off"
            />
            <span className="inline-block w-2 h-5 bg-retro-cyan animate-blink" />
          </div>
        </div>
      </Window>
    </div>
  );
}
