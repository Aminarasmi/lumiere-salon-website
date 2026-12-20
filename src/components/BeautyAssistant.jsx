
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabase";
import "../styles/BeautyAssistant.css";

function BeautyAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Welcome to LUMIÈRE! ✨ I'm your Beauty Assistant. How can I help you today?"
    }
  ]);

  useEffect(() => {
    const fetchServices = async () => {
      const { data, error } = await supabase
        .from("services")
        .select("name, category, description, price, duration")
        .eq("is_active", true)
        .order("name");

      if (error) {
        console.error("Could not load services:", error);
        return;
      }

      setServices(data || []);
    };

    fetchServices();
  }, []);

  const sendMessage = async (e) => {
    e.preventDefault();

    const userMessage = message.trim();

    if (!userMessage || loading) return;

    setMessages((previous) => [
      ...previous,
      { role: "user", text: userMessage }
    ]);

    setMessage("");
    setLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke(
        "beauty-assistant",
        {
          body: {
            message: userMessage,
            services
          }
        }
      );

      if (error) {
        throw error;
      }

      if (!data?.reply) {
        throw new Error("No response received from the assistant.");
      }

      setMessages((previous) => [
        ...previous,
        { role: "assistant", text: data.reply }
      ]);
    } catch (error) {
      console.error("Beauty Assistant error:", error);

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          text: "I'm sorry, I'm having trouble responding right now. Please try again in a moment."
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="beauty-assistant">

      {isOpen && (
        <div className="assistant-window">

          <div className="assistant-header">
            <div>
              <span className="assistant-brand">LUMIÈRE</span>
              <p>Your Personal Beauty Assistant</p>
            </div>

            <button
              className="assistant-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close assistant"
            >
              ×
            </button>
          </div>

          <div className="assistant-messages">
                            {messages.length === 1 && (
                <div className="assistant-suggestions">
                    <p>Here are a few things you can ask me:</p>

                    {[
                    "Which facial is best for dry skin?",
                    "Suggest a relaxing spa treatment",
                    "What services are available under ₹1500?",
                    "How much does Hair Spa cost?"
                    ].map((question, index) => (
                    <button
                        key={index}
                        type="button"
                        onClick={() => setMessage(question)}
                    >
                        {question} →
                    </button>
                    ))}
                </div>
                )}
            {messages.map((item, index) => (
              <div
                key={index}
                className={`assistant-message ${item.role}`}
              >
                {item.text}
              </div>
            ))}

            {loading && (
            <div className="assistant-message assistant typing-message">
                <span></span>
                <span></span>
                <span></span>
            </div>
            )}
          </div>

          <div className="assistant-booking">
            <Link to="/booking" onClick={() => setIsOpen(false)}>
              Explore services & book an appointment
            </Link>
          </div>

          <form className="assistant-input" onSubmit={sendMessage}>
            <input
              type="text"
              placeholder="Ask me about our services..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              disabled={loading}
              maxLength={1000}
            />

            <button type="submit" disabled={loading || !message.trim()}>
              <span>Send</span>
            </button>
          </form>

        </div>
      )}

     <div className="assistant-launcher">
            {!isOpen && (
                <div className="assistant-welcome">
                <span className="welcome-tag">✨ YOUR PERSONAL AI ASSISTANT</span>
                <p>Need help choosing a treatment?</p>
                <span>Chat with us →</span>
                </div>
            )}

            <button
                className="assistant-toggle"
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Open AI Beauty Assistant"
            >
                {isOpen ? "×" : "✦"}
            </button>
            </div>

                </div>
            );
            }

  export default BeautyAssistant;
