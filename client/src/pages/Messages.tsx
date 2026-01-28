import { useMessages } from "@/hooks/use-messages";
import { useAuth } from "@/hooks/use-auth";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Loader2, MessageSquare } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { useEffect } from "react";
import { useLocation } from "wouter";

export default function Messages() {
  const { user, isLoading: authLoading } = useAuth();
  const [, setLocation] = useLocation();
  const { data: messages, isLoading } = useMessages();

  // Redirect if not logged in
  useEffect(() => {
    if (!authLoading && !user) {
      setLocation("/");
    }
  }, [user, authLoading, setLocation]);

  if (authLoading || !user) return null;

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container px-4 max-w-4xl">
        <h1 className="text-3xl font-display font-bold text-white mb-8">Messages</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[600px]">
          {/* Conversation List (Mocking sidebar behavior since we get a flat list) */}
          <Card className="col-span-1 border-white/10 bg-card/50 backdrop-blur overflow-hidden flex flex-col">
            <div className="p-4 border-b border-white/5">
              <h2 className="font-bold text-sm text-muted-foreground uppercase tracking-wider">Conversations</h2>
            </div>
            <ScrollArea className="flex-1">
              <div className="p-2">
                {/* In a real app, we'd group messages by conversation/user */}
                <div className="p-3 rounded-lg bg-primary/10 border border-primary/20 cursor-pointer">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-primary text-primary-foreground">All</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-bold text-white text-sm">All Messages</p>
                      <p className="text-xs text-muted-foreground">View all history</p>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollArea>
          </Card>

          {/* Chat Area */}
          <Card className="col-span-1 md:col-span-2 border-white/10 bg-card/50 backdrop-blur flex flex-col">
            {isLoading ? (
              <div className="flex-1 flex items-center justify-center">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
              </div>
            ) : messages && messages.length > 0 ? (
              <ScrollArea className="flex-1 p-4">
                <div className="space-y-4">
                  {messages.map((msg) => {
                    const isMe = msg.senderId === user.id;
                    return (
                      <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                        <div className={`flex gap-3 max-w-[80%] ${isMe ? 'flex-row-reverse' : 'flex-row'}`}>
                          <Avatar className="h-8 w-8 mt-1 border border-white/10">
                            <AvatarImage src={isMe ? msg.sender.profileImageUrl || undefined : msg.sender.profileImageUrl || undefined} />
                            <AvatarFallback>{isMe ? 'Me' : msg.sender.firstName?.charAt(0)}</AvatarFallback>
                          </Avatar>
                          
                          <div>
                            <div className={`p-3 rounded-2xl ${
                              isMe 
                                ? 'bg-primary text-primary-foreground rounded-tr-none' 
                                : 'bg-muted text-white rounded-tl-none'
                            }`}>
                              <p className="text-sm">{msg.content}</p>
                            </div>
                            <p className={`text-[10px] text-muted-foreground mt-1 ${isMe ? 'text-right' : 'text-left'}`}>
                              {msg.sender.firstName} • {msg.createdAt && formatDistanceToNow(new Date(msg.createdAt), { addSuffix: true })}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </ScrollArea>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground p-8 text-center">
                <div className="h-16 w-16 bg-muted/50 rounded-full flex items-center justify-center mb-4">
                  <MessageSquare className="w-8 h-8 opacity-50" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">No messages yet</h3>
                <p>Start a conversation by contacting a seller in the Marketplace.</p>
              </div>
            )}
            
            {/* Input area would go here - implemented in ProductDetails modal for now */}
          </Card>
        </div>
      </div>
    </div>
  );
}
