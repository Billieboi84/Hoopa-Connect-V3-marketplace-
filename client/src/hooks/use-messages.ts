import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl, type InsertMessage } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

export function useMessages(filters?: { productId?: number; otherUserId?: string }) {
  return useQuery({
    queryKey: [api.messages.list.path, filters],
    queryFn: async () => {
      const url = new URL(api.messages.list.path, window.location.origin);
      if (filters?.productId) url.searchParams.set("productId", String(filters.productId));
      if (filters?.otherUserId) url.searchParams.set("otherUserId", filters.otherUserId);

      const res = await fetch(url.toString(), { credentials: "include" });
      if (res.status === 401) return []; // Return empty if unauthorized (handled by auth check elsewhere)
      if (!res.ok) throw new Error("Failed to fetch messages");
      return api.messages.list.responses[200].parse(await res.json());
    },
  });
}

export function useCreateMessage() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: InsertMessage) => {
      const res = await fetch(api.messages.create.path, {
        method: api.messages.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 401) throw new Error("Please log in to send messages");
        throw new Error("Failed to send message");
      }
      return api.messages.create.responses[201].parse(await res.json());
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: [api.messages.list.path] });
      toast({
        title: "Message Sent",
        description: "Your message has been delivered.",
        className: "border-primary",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}
