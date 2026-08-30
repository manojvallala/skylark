import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, AlertCircle, ArrowRight, BarChart2, CheckCircle, Clock, Zap, Percent, Layers, DollarSign, FileText, XCircle, Briefcase, Play, PauseCircle, Sun, Box, Navigation, Grid, Award, Mic, Download } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { processFounderQuery } from '../services/biAgentEngine';

const ICON_MAP = {
  Zap, TrendingUp: BarChart2, CheckCircle, Percent, Layers, Clock, XCircle, FileText, DollarSign, AlertTriangle: AlertCircle, Briefcase, CheckSquare: CheckCircle, Play, PauseCircle, Sun, Box, Navigation, Grid, Award
};

const PIE_COLORS = ['#fafafa', '#a1a1aa', '#71717a', '#3f3f46', '#27272a'];

export default function ChatAgent({ deals, workOrders }) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'agent',
      response: processFounderQuery('', deals, workOrders),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const chatEndRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (textToSend) => {
    const text = textToSend || inputValue;
    if (!text.trim()) return;

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      const agentRes = processFounderQuery(text, deals, workOrders);
      setMessages(prev => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'agent',
          response: agentRes,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
      setIsTyping(false);
    }, 300);
  };

  // Web Speech Recognition API Integration
  const startVoiceInput = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Speech recognition is not supported in this browser mode.");
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';

      recognition.onstart = () => setIsListening(true);
      recognition.onend = () => setIsListening(false);
      recognition.onerror = () => setIsListening(false);

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setInputValue(transcript);
        handleSend(transcript);
      };

      recognition.start();
    } catch (e) {
      console.error("Speech recognition error", e);
      setIsListening(false);
    }
  };

  // CSV Export Helper
  const downloadCSV = (tableData, filename = 'bi_report.csv') => {
    if (!tableData || tableData.length === 0) return;
    const headers = Object.keys(tableData[0]).join(',');
    const rows = tableData.map(r => Object.values(r).map(v => `"${v ?? ''}"`).join(','));
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers, ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div style={{ maxWidth: '1100px', margin: '20px auto', padding: '0 16px', display: 'flex', flexDirection: 'column', height: 'calc(100vh - 110px)' }}>
      
      {/* Messages Scroll Area */}
      <div style={{ flex: 1, overflowY: 'auto', paddingRight: '6px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {messages.map((msg) => (
          <div key={msg.id} className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', alignItems: msg.sender === 'user' ? 'flex-end' : 'flex-start' }}>
            
            <div style={{ display: 'flex', gap: '10px', maxWidth: msg.sender === 'user' ? '70%' : '100%', flexDirection: msg.sender === 'user' ? 'row-reverse' : 'row' }}>
              
              {/* Avatar */}
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                background: msg.sender === 'user' ? '#27272a' : '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                {msg.sender === 'user' ? <User size={16} color="#fafafa" /> : <Bot size={16} color="#09090b" />}
              </div>

              {/* Message Content */}
              <div style={{ flex: 1 }}>
                
                {msg.sender === 'user' ? (
                  <div style={{
                    background: '#27272a',
                    color: '#ffffff',
                    padding: '10px 16px',
                    borderRadius: '12px 12px 2px 12px',
                    fontSize: '0.9rem',
                    fontWeight: '400'
                  }}>
                    {msg.text}
                  </div>
                ) : (
                  <div className="glass-panel" style={{ padding: '18px', borderRadius: '2px 12px 12px 12px', width: '100%' }}>
                    
                    {/* Narrative Text */}
                    <div style={{ fontSize: '0.9rem', color: 'var(--text-main)', lineHeight: 1.6 }}
                         dangerouslySetInnerHTML={{ __html: formatMarkdown(msg.response.narrative) }} />

                    {/* Clarification Options */}
                    {msg.response.type === 'clarification' && msg.response.clarifyingOptions && (
                      <div style={{ marginTop: '14px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        {msg.response.clarifyingOptions.map((opt, i) => (
                          <button
                            key={i}
                            className="btn-secondary"
                            style={{ justifyContent: 'flex-start', textAlign: 'left', width: '100%', fontSize: '0.85rem' }}
                            onClick={() => handleSend(opt)}
                          >
                            <ArrowRight size={14} color="var(--text-muted)" />
                            <span>{opt}</span>
                          </button>
                        ))}
                      </div>
                    )}

                    {/* KPIs Summary Grid */}
                    {msg.response.kpis && msg.response.kpis.length > 0 && (
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '10px', marginTop: '14px' }}>
                        {msg.response.kpis.map((kpi, idx) => {
                          const IconComp = ICON_MAP[kpi.icon] || BarChart2;
                          return (
                            <div key={idx} style={{
                              background: 'rgba(255, 255, 255, 0.03)',
                              border: '1px solid var(--border-color)',
                              borderRadius: '8px',
                              padding: '10px 14px',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '10px'
                            }}>
                              <div style={{ padding: '6px', borderRadius: '6px', background: 'rgba(255, 255, 255, 0.06)' }}>
                                <IconComp size={16} color="#fafafa" />
                              </div>
                              <div>
                                <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{kpi.label}</p>
                                <p style={{ fontSize: '1rem', fontWeight: '700', color: '#ffffff' }}>{kpi.value}</p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {/* Chart Visualization */}
                    {msg.response.chartData && msg.response.chartData.length > 0 && (
                      <div style={{ marginTop: '16px', background: 'rgba(0, 0, 0, 0.4)', padding: '14px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                          <span style={{ fontSize: '0.78rem', fontWeight: '600', color: 'var(--text-muted)' }}>
                            {msg.response.chartLabel || 'Analytics Breakdown'}
                          </span>
                        </div>
                        <div style={{ width: '100%', height: 200 }}>
                          <ResponsiveContainer width="100%" height="100%">
                            {msg.response.chartType === 'pie' ? (
                              <PieChart>
                                <Pie data={msg.response.chartData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={70} stroke="#09090b">
                                  {msg.response.chartData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                                  ))}
                                </Pie>
                                <Tooltip contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '6px', color: '#fff', fontSize: '12px' }} />
                              </PieChart>
                            ) : (
                              <BarChart data={msg.response.chartData}>
                                <XAxis dataKey={msg.response.chartXKey || 'name'} stroke="#71717a" fontSize={11} tickLine={false} />
                                <YAxis stroke="#71717a" fontSize={11} tickLine={false} axisLine={false} />
                                <Tooltip contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '6px', color: '#fff', fontSize: '12px' }} />
                                <Bar dataKey={msg.response.chartYKey || 'value'} fill="#fafafa" radius={[3, 3, 0, 0]} />
                              </BarChart>
                            )}
                          </ResponsiveContainer>
                        </div>
                      </div>
                    )}

                    {/* Table Data View + CSV Export */}
                    {msg.response.tableData && msg.response.tableData.length > 0 && (
                      <div style={{ marginTop: '14px' }}>
                        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '6px' }}>
                          <button
                            className="btn-secondary"
                            style={{ padding: '4px 10px', fontSize: '0.75rem' }}
                            onClick={() => downloadCSV(msg.response.tableData)}
                          >
                            <Download size={12} />
                            <span>Export CSV</span>
                          </button>
                        </div>
                        <div className="data-table-container">
                          <table className="data-table">
                            <thead>
                              <tr>
                                {Object.keys(msg.response.tableData[0]).map((head, hIdx) => (
                                  <th key={hIdx}>{head}</th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {msg.response.tableData.map((row, rIdx) => (
                                <tr key={rIdx}>
                                  {Object.values(row).map((val, cIdx) => (
                                    <td key={cIdx}>{val ?? 'N/A'}</td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}

                    {/* Data Quality Caveats Box */}
                    {msg.response.caveats && msg.response.caveats.length > 0 && (
                      <div style={{
                        marginTop: '14px',
                        padding: '10px 14px',
                        background: 'rgba(255, 255, 255, 0.02)',
                        border: '1px solid var(--border-color)',
                        borderRadius: '6px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '2px'
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: '600' }}>
                          <AlertCircle size={13} />
                          <span>Data Resilience Caveats</span>
                        </div>
                        {msg.response.caveats.map((cav, cIdx) => (
                          <p key={cIdx} style={{ fontSize: '0.75rem', color: 'var(--text-dim)', margin: 0 }}>
                            • {cav}
                          </p>
                        ))}
                      </div>
                    )}

                    {/* Follow-up Suggestion Chips */}
                    {msg.response.suggestions && msg.response.suggestions.length > 0 && (
                      <div style={{ marginTop: '14px', display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                        {msg.response.suggestions.map((sug, sIdx) => (
                          <button
                            key={sIdx}
                            className="glass-pill"
                            style={{ cursor: 'pointer', fontSize: '0.75rem' }}
                            onClick={() => handleSend(sug)}
                          >
                            <Sparkles size={11} color="var(--text-muted)" />
                            <span>{sug}</span>
                          </button>
                        ))}
                      </div>
                    )}

                  </div>
                )}
                
                <span style={{ fontSize: '0.68rem', color: 'var(--text-dim)', marginTop: '4px', display: 'block', textAlign: msg.sender === 'user' ? 'right' : 'left' }}>
                  {msg.timestamp}
                </span>
              </div>

            </div>

          </div>
        ))}

        {isTyping && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-dim)', fontSize: '0.8rem' }}>
            <Bot size={16} color="var(--text-muted)" />
            <span>Agent is analyzing Monday.com datasets...</span>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Input Form with Voice Button */}
      <div style={{ marginTop: '12px', paddingBottom: '12px' }}>
        <form
          onSubmit={(e) => { e.preventDefault(); handleSend(); }}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            background: 'var(--bg-input)',
            border: '1px solid var(--border-color)',
            borderRadius: '12px',
            padding: '6px 8px 6px 14px'
          }}
        >
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Ask business query (e.g. 'Pipeline for energy sector', 'Billed vs collected revenue')..."
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: '#ffffff',
              fontSize: '0.9rem',
              fontFamily: 'var(--font-body)'
            }}
          />
          <button
            type="button"
            className="btn-secondary"
            onClick={startVoiceInput}
            style={{ padding: '8px 10px', background: isListening ? '#3f3f46' : 'transparent' }}
            title="Voice query input"
          >
            <Mic size={16} color={isListening ? '#ffffff' : 'var(--text-muted)'} />
          </button>
          <button type="submit" className="btn-primary" style={{ borderRadius: '8px', padding: '8px 14px', fontSize: '0.82rem' }}>
            <span>Query</span>
            <Send size={14} />
          </button>
        </form>
      </div>

    </div>
  );
}

function formatMarkdown(text) {
  if (!text) return '';
  return text
    .replace(/^### (.*$)/gim, '<h3 style="font-size:1.05rem;margin:10px 0 4px 0;color:#fff;">$1</h3>')
    .replace(/^#### (.*$)/gim, '<h4 style="font-size:0.9rem;margin:8px 0 2px 0;color:#a1a1aa;">$1</h4>')
    .replace(/\*\*(.*?)\*\*/g, '<strong style="color:#fff;">$1</strong>')
    .replace(/^\- (.*$)/gim, '<li style="margin-left:14px;color:var(--text-muted);">$1</li>');
}
