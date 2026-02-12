import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Send, Paperclip, Image, MoreVertical, Phone, ArrowLeft } from 'lucide-react';
import { getTalentById, sampleChats, formatTime } from '../data/sampleData';
import type { Message } from '../types';

const ChatPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const talentId = searchParams.get('talent');
  const talent = talentId ? getTalentById(talentId) : null;

  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize with welcome message or existing chat
  useEffect(() => {
    const existingChat = sampleChats.find(c => c.talentId === talentId);
    if (existingChat) {
      setMessages(existingChat.messages);
    } else {
      // Initial welcome message from admin
      const welcomeMessages: Message[] = [
        {
          id: 'welcome-1',
          senderId: 'admin-1',
          senderType: 'admin',
          content: `Halo! Selamat datang di Temenin. 👋\n\nSaya Admin yang akan membantu Anda dalam proses booking${talent ? ` untuk ${talent.name}` : ''}.\n\nAda yang bisa saya bantu?`,
          timestamp: new Date().toISOString(),
          isRead: true,
        }
      ];
      setMessages(welcomeMessages);
    }
  }, [talentId, talent]);

  // Scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const userMessage: Message = {
      // eslint-disable-next-line react-hooks/purity
      id: `msg-${Math.floor(Math.random() * 1000000)}`,
      senderId: 'user-1',
      senderType: 'user',
      content: newMessage,
      timestamp: new Date().toISOString(),
      isRead: false,
    };

    setMessages(prev => [...prev, userMessage]);
    setNewMessage('');

    // Simulate admin typing
    setIsTyping(true);

    // Simulate admin response after delay
    setTimeout(() => {
      setIsTyping(false);
      const adminResponse: Message = {

        id: `msg-${Math.floor(Math.random() * 1000000)}`,
        senderId: 'admin-1',
        senderType: 'admin',
        content: getAutoResponse(userMessage.content, talent?.name),
        timestamp: new Date().toISOString(),
        isRead: false,
      };
      setMessages(prev => [...prev, adminResponse]);
    }, 1500);
  };

  const getAutoResponse = (userMsg: string, talentName?: string): string => {
    const lowerMsg = userMsg.toLowerCase();

    if (lowerMsg.includes('harga') || lowerMsg.includes('price') || lowerMsg.includes('biaya')) {
      return `Untuk informasi harga${talentName ? ` ${talentName}` : ''}, kami memiliki beberapa paket:\n\n• Paket Reguler: Rp 150.000/jam\n• Paket Premium: Rp 350.000/3jam\n• Paket Lengkap: Rp 750.000/hari\n\nPaket mana yang Kakak tertarik?`;
    }

    if (lowerMsg.includes('booking') || lowerMsg.includes('pesan') || lowerMsg.includes('book')) {
      return `Baik Kak! Untuk melanjutkan booking, mohon informasikan:\n\n1. Tanggal dan jam berapa?\n2. Lokasi pertemuan dimana?\n3. Durasi berapa jam?\n4. Acara/keperluan apa?\n\nSetelah itu saya akan cek ketersediaan dan konfirmasi ke Kakak. 😊`;
    }

    if (lowerMsg.includes('available') || lowerMsg.includes('tersedia') || lowerMsg.includes('jadwal')) {
      return `Untuk cek ketersediaan${talentName ? ` ${talentName}` : ''}, mohon informasikan tanggal yang Kakak inginkan ya. Saya akan segera mengecek dan konfirmasi. 📅`;
    }

    if (lowerMsg.includes('bayar') || lowerMsg.includes('payment') || lowerMsg.includes('transfer')) {
      return `Pembayaran bisa dilakukan melalui:\n\n• Transfer Bank (BCA, Mandiri, BNI)\n• E-Wallet (GoPay, OVO, DANA)\n\nPembayaran dilakukan setelah booking dikonfirmasi, dan menggunakan sistem escrow untuk keamanan kedua pihak. 🔒`;
    }

    return `Terima kasih atas pertanyaannya, Kak! 🙏\n\nSaya akan segera membantu. Apakah ada hal spesifik yang ingin Kakak tanyakan tentang layanan kami${talentName ? ` atau ${talentName}` : ''}?`;
  };

  return (
    <div className="chat-page">
      {/* Chat Header */}
      <header className="chat-header">
        <button className="back-btn" onClick={() => window.history.back()}>
          <ArrowLeft size={20} />
        </button>
        <div className="chat-info">
          <div className="admin-avatar">
            <img src="https://i.pravatar.cc/40?img=1" alt="Admin" />
            <span className="online-indicator"></span>
          </div>
          <div className="admin-details">
            <h3 className="admin-name">Admin Temenin</h3>
            <p className="admin-status">
              {isTyping ? 'Sedang mengetik...' : 'Online'}
            </p>
          </div>
        </div>
        <div className="chat-actions">
          <button className="action-btn">
            <Phone size={20} />
          </button>
          <button className="action-btn">
            <MoreVertical size={20} />
          </button>
        </div>
      </header>

      {/* Talent Context Banner */}
      {talent && (
        <div className="talent-context">
          <img
            src={talent.profileImage}
            alt={talent.name}
            className="talent-thumb"
          />
          <div className="talent-info">
            <p className="context-label">Konsultasi tentang:</p>
            <p className="context-name">{talent.name}</p>
          </div>
        </div>
      )}

      {/* Messages Container */}
      <div className="messages-container">
        <div className="messages-list">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`message ${message.senderType === 'user' ? 'sent' : 'received'}`}
            >
              <div className="message-content">
                {message.content.split('\n').map((line, i) => (
                  <React.Fragment key={i}>
                    {line}
                    {i < message.content.split('\n').length - 1 && <br />}
                  </React.Fragment>
                ))}
              </div>
              <span className="message-time">
                {formatTime(message.timestamp)}
              </span>
            </div>
          ))}

          {isTyping && (
            <div className="message received">
              <div className="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Message Input */}
      <form className="message-input-form" onSubmit={handleSendMessage}>
        <div className="input-container">
          <button type="button" className="attachment-btn">
            <Paperclip size={20} />
          </button>
          <button type="button" className="attachment-btn">
            <Image size={20} />
          </button>
          <input
            type="text"
            placeholder="Ketik pesan..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            className="message-input"
          />
          <button
            type="submit"
            className="send-btn"
            disabled={!newMessage.trim()}
          >
            <Send size={20} />
          </button>
        </div>
      </form>

      <style>{`
        .chat-page {
          display: flex;
          flex-direction: column;
          height: calc(100vh - 80px);
          background: var(--bg-light);
        }

        /* Chat Header */
        .chat-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem 1.5rem;
          background: var(--bg-card);
          border-bottom: 1px solid var(--border-light);
        }

        .back-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          background: transparent;
          border: none;
          color: var(--text-primary);
          cursor: pointer;
          border-radius: 9999px;
          transition: background 0.2s ease;
        }

        .back-btn:hover {
          background: var(--bg-light);
        }

        .chat-info {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          flex: 1;
        }

        .admin-avatar {
          position: relative;
          width: 44px;
          height: 44px;
        }

        .admin-avatar img {
          width: 100%;
          height: 100%;
          border-radius: 9999px;
          object-fit: cover;
        }

        .online-indicator {
          position: absolute;
          bottom: 2px;
          right: 2px;
          width: 12px;
          height: 12px;
          background: var(--success);
          border: 2px solid var(--bg-card);
          border-radius: 9999px;
        }

        .admin-name {
          font-size: 1rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .admin-status {
          font-size: 0.75rem;
          color: var(--success);
        }

        .chat-actions {
          display: flex;
          gap: 0.5rem;
        }

        .action-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          background: transparent;
          border: none;
          color: var(--text-secondary);
          cursor: pointer;
          border-radius: 9999px;
          transition: all 0.2s ease;
        }

        .action-btn:hover {
          background: var(--bg-light);
          color: var(--primary);
        }

        /* Talent Context */
        .talent-context {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.75rem 1.5rem;
          background: rgba(79, 70, 229, 0.05);
          border-bottom: 1px solid var(--border-light);
        }

        .talent-thumb {
          width: 40px;
          height: 40px;
          border-radius: 0.5rem;
          object-fit: cover;
        }

        .context-label {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .context-name {
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--primary);
        }

        /* Messages Container */
        .messages-container {
          flex: 1;
          overflow-y: auto;
          padding: 1.5rem;
        }

        .messages-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          max-width: 800px;
          margin: 0 auto;
        }

        .message {
          display: flex;
          flex-direction: column;
          max-width: 75%;
        }

        .message.sent {
          align-self: flex-end;
        }

        .message.received {
          align-self: flex-start;
        }

        .message-content {
          padding: 0.875rem 1.125rem;
          font-size: 0.9375rem;
          line-height: 1.5;
          border-radius: 1rem;
        }

        .message.sent .message-content {
          background: var(--primary);
          color: white;
          border-bottom-right-radius: 0.25rem;
        }

        .message.received .message-content {
          background: var(--bg-card);
          color: var(--text-primary);
          border-bottom-left-radius: 0.25rem;
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
        }

        .message-time {
          font-size: 0.6875rem;
          color: var(--text-secondary);
          margin-top: 0.25rem;
          padding: 0 0.5rem;
        }

        .message.sent .message-time {
          text-align: right;
        }

        /* Typing Indicator */
        .typing-indicator {
          display: flex;
          gap: 0.25rem;
          padding: 1rem 1.25rem;
          background: var(--bg-card);
          border-radius: 1rem;
          border-bottom-left-radius: 0.25rem;
        }

        .typing-indicator span {
          width: 8px;
          height: 8px;
          background: var(--text-secondary);
          border-radius: 999px;
          animation: typing 1.4s infinite ease-in-out;
        }

        .typing-indicator span:nth-child(1) {
          animation-delay: 0s;
        }

        .typing-indicator span:nth-child(2) {
          animation-delay: 0.2s;
        }

        .typing-indicator span:nth-child(3) {
          animation-delay: 0.4s;
        }

        @keyframes typing {
          0%, 60%, 100% {
            transform: translateY(0);
            opacity: 0.5;
          }
          30% {
            transform: translateY(-4px);
            opacity: 1;
          }
        }

        /* Message Input Form */
        .message-input-form {
          padding: 1rem 1.5rem;
          background: var(--bg-card);
          border-top: 1px solid var(--border-light);
        }

        .input-container {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          max-width: 800px;
          margin: 0 auto;
        }

        .attachment-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          background: transparent;
          border: none;
          color: var(--text-secondary);
          cursor: pointer;
          border-radius: 9999px;
          transition: all 0.2s ease;
        }

        .attachment-btn:hover {
          background: var(--bg-light);
          color: var(--primary);
        }

        .message-input {
          flex: 1;
          padding: 0.875rem 1.25rem;
          font-size: 0.9375rem;
          font-family: inherit;
          background: var(--bg-light);
          border: 1px solid var(--border-light);
          border-radius: 9999px;
          outline: none;
          transition: all 0.2s ease;
        }

        .message-input:focus {
          border-color: var(--primary);
          box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.1);
        }

        .send-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 44px;
          height: 44px;
          background: var(--primary);
          color: white;
          border: none;
          border-radius: 9999px;
          cursor: pointer;
          transition: all 0.2s ease;
          box-shadow: 0 4px 12px rgba(236, 91, 19, 0.3);
        }

        .send-btn:hover:not(:disabled) {
          transform: scale(1.05);
        }

        .send-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
      `}</style>
    </div>
  );
};

export default ChatPage;
