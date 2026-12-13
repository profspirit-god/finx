import { useEffect, useRef, useState } from 'react';
import { Send, Trash2, Settings as SettingsIcon, StopCircle, Plus, Menu, X } from 'lucide-react';
import { Button, useToast } from '@/ui';
import { getCachedKey } from '../lib/keyCache';
import { decryptString } from '../lib/crypto';
import { streamChat, messagesForAPI, ChatError } from '../lib/client';
import { findCommand, packContext, COMMANDS } from '../lib/commands';
import { randomId } from '@/lib/crypto/random';
import { useWallets } from '@/features/wallets/hooks/useWallets';
import { useRecords } from '@/features/records/hooks/useRecords';
import {
  createConversation,
  listConversations,
  listMessages,
  saveMessage,
  updateConversation,
  deriveTitle,
} from '../lib/conversations';
import type { AIMessage, AISettings, AIConversation } from '@/lib/db/schema';
import MessageBubble from './MessageBubble';
import CommandMenu from './CommandMenu';
import Mascot from '@/features/gamification/components/Mascot';
import { useAchievementsStore } from '@/features/gamification/state/achievements.store';

type Props = {
  onOpenSettings: () => void;
  settings: AISettings;
  saveHistory: boolean;
};

export default function ChatView({ onOpenSettings, settings, saveHistory }: Props) {
  const toast = useToast();
  const { wallets } = useWallets();
  const { records } = useRecords();
  const [messages, setMessages] = useState<AIMessage[]>([]);
  const [conversations, setConversations] = useState<AIConversation[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [showCommands, setShowCommands] = useState(false);
  const [loading, setLoading] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const abortRef = useRef<AbortController | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const lastConvIdRef = useRef<string | null>(null);
  const unlockAchievement = useAchievementsStore((s) => s.unlock);

  useEffect(() => {
    void (async () => {
      if (!saveHistory) {
        setLoading(false);
        return;
      }
      const convs = await listConversations();
      setConversations(convs);
      if (convs.length > 0) {
        setActiveId(convs[0].id);
        const msgs = await listMessages(convs[0].id);
        setMessages(msgs);
      }
      setLoading(false);
    })();
  }, [saveHistory]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  const switchTo = async (id: string) => {
    setActiveId(id);
    const msgs = await listMessages(id);
    setMessages(msgs);
    setMobileSidebarOpen(false);
  };

  const newChat = () => {
    setActiveId(null);
    setMessages([]);
    lastConvIdRef.current = null;
    setMobileSidebarOpen(false);
  };

  const clearChat = async () => {
    setActiveId(null);
    setMessages([]);
    lastConvIdRef.current = null;
  };

  const ensureConversation = async (firstMessage: string): Promise<string> => {
    if (!saveHistory) return 'ephemeral';
    if (activeId) return activeId;
    if (lastConvIdRef.current) return lastConvIdRef.current;
    const conv = await createConversation(deriveTitle(firstMessage));
    setConversations((prev) => [conv, ...prev]);
    setActiveId(conv.id);
    lastConvIdRef.current = conv.id;
    return conv.id;
  };

  const handleInputChange = (val: string) => {
    setInput(val);
    if (val.startsWith('/') && !val.includes(' ')) {
      setShowCommands(true);
    } else {
      setShowCommands(false);
    }
  };

  const send = async () => {
    if (sending) return;
    if (!input.trim()) return;
    setShowCommands(false);
    if (!settings.apiKeyCiphertext || !settings.apiKeyIv) {
      toast.push({ variant: 'error', title: 'No API key', message: 'Configure AI settings first.' });
      return;
    }
    const key = getCachedKey();
    if (!key) {
      toast.push({
        variant: 'error',
        title: 'AI locked',
        message: 'Your session key expired. Lock and unlock the app to use the assistant.',
      });
      return;
    }

    let apiKey: string;
    try {
      apiKey = await decryptString(settings.apiKeyCiphertext, settings.apiKeyIv, key);
    } catch (err) {
      toast.push({ variant: 'error', title: 'Could not decrypt API key', message: (err as Error).message });
      return;
    }

    const cmd = findCommand(input);
    if (cmd?.id === '/help') {
      const helpContent =
        'Available commands:\n\n' +
        COMMANDS.filter((c) => c.id !== '/help')
          .map((c) => `${c.id} — ${c.description}`)
          .join('\n');
      const convId = await ensureConversation('/help');
      const sysMsg: AIMessage = {
        id: randomId(),
        conversationId: convId,
        role: 'user',
        content: '/help',
        commandInvoked: '/help',
        streaming: false,
        error: null,
        createdAt: Date.now(),
      };
      const botMsg: AIMessage = {
        id: randomId(),
        conversationId: convId,
        role: 'assistant',
        content: helpContent,
        commandInvoked: '/help',
        streaming: false,
        error: null,
        createdAt: Date.now() + 1,
      };
      setMessages((m) => [...m, sysMsg, botMsg]);
      setInput('');
      if (saveHistory) {
        await Promise.all([saveMessage(sysMsg), saveMessage(botMsg)]);
        if (lastConvIdRef.current === convId) {
          void updateConversation(convId, { title: 'Help' });
        }
      }
      return;
    }

    let contextText: string | null = null;
    if (settings.contextConsent && cmd) {
      const currency = wallets.find((w) => !w.archived)?.currency ?? 'USD';
      contextText = packContext(wallets, records, currency);
    } else if (
      settings.contextConsent &&
      !cmd &&
      (input.toLowerCase().includes('report') ||
        input.toLowerCase().includes('spend') ||
        input.toLowerCase().includes('income'))
    ) {
      const currency = wallets.find((w) => !w.archived)?.currency ?? 'USD';
      contextText = packContext(wallets, records, currency);
    }

    const effectivePrompt = cmd
      ? cmd.buildPrompt(contextText)
      : contextText
        ? `${input.trim()}\n\nContext:\n${contextText}`
        : input.trim();

    const convId = await ensureConversation(input);
        // Trigger achievements
    void unlockAchievement('conversationalist');
    if (cmd) void unlockAchievement('ai-commander');
    const userMsg: AIMessage = {
      id: randomId(),
      conversationId: convId,
      role: 'user',
      content: input.trim(),
      commandInvoked: cmd ? cmd.id : null,
      streaming: false,
      error: null,
      createdAt: Date.now(),
    };
    const assistantMsg: AIMessage = {
      id: randomId(),
      conversationId: convId,
      role: 'assistant',
      content: '',
      commandInvoked: cmd ? cmd.id : null,
      streaming: true,
      error: null,
      createdAt: Date.now() + 1,
    };

    setMessages((m) => [...m, userMsg, assistantMsg]);
    setInput('');
    setSending(true);

    if (saveHistory) {
      await Promise.all([saveMessage(userMsg), saveMessage(assistantMsg)]);
      if (lastConvIdRef.current === convId && cmd === null) {
        void updateConversation(convId, { title: deriveTitle(input) });
        lastConvIdRef.current = null;
      }
    }

    abortRef.current = new AbortController();
    const history = [...messages, userMsg];
    const apiMessages = messagesForAPI(history);
    if (apiMessages.length > 0) {
      apiMessages[apiMessages.length - 1] = { role: 'user', content: effectivePrompt };
    }

    try {
      await streamChat({
        baseUrl: settings.baseUrl,
        model: settings.model,
        apiKey,
        messages: apiMessages,
        signal: abortRef.current.signal,
        onChunk: (text) => {
          setMessages((prev) => {
            const last = prev[prev.length - 1];
            if (!last || last.role !== 'assistant') return prev;
            return [...prev.slice(0, -1), { ...last, content: last.content + text }];
          });
        },
      });

      setMessages((prev) => {
        const last = prev[prev.length - 1];
        if (!last) return prev;
        const final = { ...last, streaming: false };
        if (saveHistory) void saveMessage(final);
        return [...prev.slice(0, -1), final];
      });
    } catch (err) {
      if ((err as Error).name === 'AbortError') {
        setMessages((prev) => {
          const last = prev[prev.length - 1];
          if (!last) return prev;
          const final = { ...last, streaming: false };
          if (saveHistory) void saveMessage(final);
          return [...prev.slice(0, -1), final];
        });
      } else {
        const msg = err instanceof ChatError ? err.message : (err as Error).message;
        setMessages((prev) => {
          const last = prev[prev.length - 1];
          if (!last) return prev;
          const final = { ...last, streaming: false, error: msg };
          if (saveHistory) void saveMessage(final);
          return [...prev.slice(0, -1), final];
        });
      }
    } finally {
      setSending(false);
      abortRef.current = null;
    }
  };

  const stop = () => abortRef.current?.abort();

  if (loading) return <div className="p-8 text-center text-dim text-sm">Loading chat…</div>;

  const conversationList = (
    <>
      <Button
        variant="secondary"
        size="sm"
        onClick={newChat}
        leftIcon={<Plus size={14} />}
        className="mb-2 w-full"
      >
        New chat
      </Button>
      <div className="flex-1 overflow-y-auto space-y-1">
        {conversations.length === 0 && (
          <p className="text-xs text-mute p-2">No saved chats yet.</p>
        )}
        {conversations.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => void switchTo(c.id)}
            className={[
              'w-full text-left px-2 py-1.5 rounded-lg text-xs truncate transition-colors',
              activeId === c.id
                ? 'bg-gold-400/15 text-gold-400'
                : 'text-dim hover:bg-white/5 hover:text-white',
            ].join(' ')}
          >
            {c.title}
          </button>
        ))}
      </div>
    </>
  );

  return (
    <div className="flex gap-3 h-[calc(100vh-140px)] w-full min-w-0">
      {/* Desktop sidebar */}
      {saveHistory && (
        <aside className="hidden md:flex w-56 glass-strong p-2 flex-col shrink-0">
          {conversationList}
        </aside>
      )}

      {/* Mobile drawer */}
      {saveHistory && mobileSidebarOpen && (
        <div className="md:hidden fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileSidebarOpen(false)}
          />
          <aside className="relative h-full w-[280px] max-w-[80vw] glass-strong p-3 flex flex-col">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-semibold">Conversations</p>
              <button
                onClick={() => setMobileSidebarOpen(false)}
                aria-label="Close"
                className="p-1 rounded text-dim hover:text-white"
              >
                <X size={18} />
              </button>
            </div>
            {conversationList}
          </aside>
        </div>
      )}

      {/* Main chat area */}
      <div className="flex flex-col flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2 min-w-0">
            {saveHistory && (
              <button
                onClick={() => setMobileSidebarOpen(true)}
                aria-label="Open conversations"
                className="md:hidden p-2 -ml-2 rounded-lg text-dim hover:text-white hover:bg-white/5 shrink-0"
              >
                <Menu size={18} />
              </button>
            )}
            <h1 className="text-2xl font-semibold truncate">AI Assistant</h1>
          </div>
          <div className="flex gap-1 shrink-0">
            <Button variant="ghost" size="sm" onClick={clearChat} leftIcon={<Trash2 size={14} />}>
              Clear
            </Button>
            <Button variant="ghost" size="sm" onClick={onOpenSettings} leftIcon={<SettingsIcon size={14} />}>
              Settings
            </Button>
          </div>
        </div>

        <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-4 pr-2">
          {messages.length === 0 && (
            <div className="flex flex-col items-center justify-center text-center py-12 space-y-4">
              <Mascot mood="wave" size={80} />
              <div>
                <h3 className="text-lg font-semibold text-white">How can I help?</h3>
                <p className="text-sm text-dim mt-1 max-w-xs mx-auto">
                  I'm your financial assistant. Ask a question or type <code className="text-gold-400">/</code> for commands.
                </p>
              </div>
            </div>
          )}
          {messages.map((m) => (
            <MessageBubble key={m.id} message={m} />
          ))}
        </div>

        <div className="relative glass-strong p-3 mt-3">
          {showCommands && (
            <CommandMenu
              query={input}
              onSelect={(cmd) => { setInput(cmd + ' '); setShowCommands(false); }}
              onClose={() => setShowCommands(false)}
            />
          )}
          <div className="flex items-end gap-2">
            <textarea
              value={input}
              onChange={(e) => handleInputChange(e.target.value)}
              placeholder="Message the assistant…"
              rows={1}
              maxLength={2000}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  void send();
                }
                if (e.key === 'Escape') setShowCommands(false);
              }}
              className="flex-1 min-w-0 bg-transparent border-0 outline-none resize-none text-sm px-2 py-2 max-h-32"
            />
            {sending ? (
              <Button variant="danger" onClick={stop} leftIcon={<StopCircle size={14} />}>
                Stop
              </Button>
            ) : (
              <Button onClick={() => void send()} disabled={!input.trim()} leftIcon={<Send size={14} />}>
                Send
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}