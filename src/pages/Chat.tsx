import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Send, Bot, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { initialChatMessages, type ChatMessage } from "@/data/dummyData";
import { cn } from "@/lib/utils";

const Chat = () => {
  const [messages, setMessages] = useState<ChatMessage[]>(initialChatMessages);
  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getAgentResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes("fever") || lowerMessage.includes("temperature")) {
      return "For fever, please rest and stay hydrated. Take paracetamol if needed. If the fever persists for more than 3 days or exceeds 103°F, please book an appointment with a doctor.";
    }
    
    if (lowerMessage.includes("appointment") || lowerMessage.includes("book")) {
      return "To book an appointment, please visit our 'Book Appointment' page. You can select your preferred hospital, doctor, date, and time slot.";
    }
    
    if (lowerMessage.includes("scheme") || lowerMessage.includes("ayushman")) {
      return "We have several government health schemes available. Please visit the 'Government Schemes' page to check your eligibility and apply for schemes like Ayushman Bharat, Maternal Health Scheme, and more.";
    }
    
    if (lowerMessage.includes("hospital") || lowerMessage.includes("nearby")) {
      return "You can find nearby hospitals by visiting our 'Find Hospitals' page. Enter your location to see hospitals near you along with their specialties and available doctors.";
    }
    
    if (lowerMessage.includes("emergency")) {
      return "For medical emergencies, please call 108 immediately for ambulance services. For urgent but non-emergency cases, you can also visit the nearest hospital's emergency department.";
    }
    
    return "Thank you for reaching out. I can help you with booking appointments, finding hospitals, government schemes, and general health queries. Please feel free to ask your question!";
  };

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMessage: ChatMessage = {
      id: messages.length + 1,
      sender: "patient",
      message: inputMessage,
      timestamp: new Date(),
    };

    setMessages([...messages, userMessage]);
    setInputMessage("");
    setIsTyping(true);

    // Simulate agent typing and response
    setTimeout(() => {
      const agentResponse: ChatMessage = {
        id: messages.length + 2,
        sender: "agent",
        message: getAgentResponse(inputMessage),
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, agentResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Health Support Chat</h1>
          <p className="text-muted-foreground">
            Connect with our health support agent for assistance
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="h-[600px] flex flex-col">
            <CardHeader className="border-b">
              <CardTitle className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary">
                  <Bot className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-base">Health Desk Agent</p>
                  <p className="text-xs text-muted-foreground font-normal">Online - Ready to help</p>
                </div>
              </CardTitle>
            </CardHeader>

            <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={cn(
                    "flex gap-3",
                    message.sender === "patient" ? "justify-end" : "justify-start"
                  )}
                >
                  {message.sender === "agent" && (
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary/20 flex-shrink-0">
                      <Bot className="h-4 w-4 text-secondary" />
                    </div>
                  )}
                  <div
                    className={cn(
                      "rounded-2xl px-4 py-3 max-w-[80%]",
                      message.sender === "patient"
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted"
                    )}
                  >
                    <p className="text-sm whitespace-pre-wrap">{message.message}</p>
                    <p className={cn(
                      "text-xs mt-1",
                      message.sender === "patient" ? "text-primary-foreground/70" : "text-muted-foreground"
                    )}>
                      {message.timestamp.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                  {message.sender === "patient" && (
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 flex-shrink-0">
                      <User className="h-4 w-4 text-primary" />
                    </div>
                  )}
                </motion.div>
              ))}

              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex gap-3"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary/20">
                    <Bot className="h-4 w-4 text-secondary" />
                  </div>
                  <div className="rounded-2xl px-4 py-3 bg-muted">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 rounded-full bg-muted-foreground/50 animate-bounce" />
                      <div className="w-2 h-2 rounded-full bg-muted-foreground/50 animate-bounce" style={{ animationDelay: "0.1s" }} />
                      <div className="w-2 h-2 rounded-full bg-muted-foreground/50 animate-bounce" style={{ animationDelay: "0.2s" }} />
                    </div>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </CardContent>

            <div className="border-t p-4">
              <div className="flex gap-2">
                <Input
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message..."
                  className="flex-1"
                />
                <Button onClick={handleSendMessage} size="icon">
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default Chat;
