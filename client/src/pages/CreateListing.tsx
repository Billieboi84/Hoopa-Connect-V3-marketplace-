import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertProductSchema, type InsertProduct } from "@shared/schema";
import { useCreateProduct } from "@/hooks/use-products";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, ImagePlus } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useEffect } from "react";
import { z } from "zod";

const CATEGORIES = ["Cars", "Tools", "Furniture", "Artwork", "Electronics", "Other"];

// Schema for the form (input strings need coerce for numbers)
const formSchema = insertProductSchema.extend({
  price: z.coerce.number().min(1, "Price must be at least 1 cent"),
});

export default function CreateListing() {
  const { user, isLoading: authLoading } = useAuth();
  const [, setLocation] = useLocation();
  const createProduct = useCreateProduct();

  // Redirect if not logged in
  useEffect(() => {
    if (!authLoading && !user) {
      setLocation("/");
    }
  }, [user, authLoading, setLocation]);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      description: "",
      price: 0,
      category: "",
      location: "",
      images: [],
      status: "available",
    },
  });

  function onSubmit(data: z.infer<typeof formSchema>) {
    // For MVP, we're putting a placeholder image if none provided
    // Ideally this would be a file upload returning a URL
    const payload = {
      ...data,
      images: ["https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=2070"], // Placeholder logic
    };
    
    createProduct.mutate(payload, {
      onSuccess: () => setLocation("/marketplace"),
    });
  }

  if (authLoading || !user) return null;

  return (
    <div className="min-h-screen bg-background py-12 px-4 flex items-center justify-center">
      <Card className="w-full max-w-2xl border-white/10 bg-card/50 backdrop-blur">
        <CardHeader className="border-b border-white/5 pb-6">
          <CardTitle className="text-2xl font-display font-bold text-center">Create New Listing</CardTitle>
        </CardHeader>
        <CardContent className="pt-8">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem className="col-span-2">
                      <FormLabel>Title</FormLabel>
                      <FormControl>
                        <Input placeholder="What are you selling?" {...field} className="bg-background/50" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="price"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Price (in cents)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="0" {...field} className="bg-background/50" />
                      </FormControl>
                      <p className="text-xs text-muted-foreground">
                        ${((field.value || 0) / 100).toFixed(2)}
                      </p>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="category"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Category</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="bg-background/50">
                            <SelectValue placeholder="Select a category" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {CATEGORIES.map((cat) => (
                            <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="location"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Location</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. Sector 7, Downtown Valley" {...field} className="bg-background/50" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Describe your item in detail..." 
                        className="min-h-[150px] bg-background/50" 
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Image Upload Placeholder */}
              <div className="border-2 border-dashed border-white/10 rounded-xl p-8 text-center hover:border-primary/50 transition-colors cursor-pointer bg-background/20">
                <div className="flex flex-col items-center gap-2 text-muted-foreground">
                  <div className="h-12 w-12 rounded-full bg-background flex items-center justify-center mb-2">
                    <ImagePlus className="w-6 h-6" />
                  </div>
                  <p className="font-medium">Upload Photos</p>
                  <p className="text-xs">Drag and drop or click to upload</p>
                  <p className="text-xs text-primary mt-2">* MVP: Using placeholder image</p>
                </div>
              </div>

              <div className="flex justify-end gap-4 pt-4">
                <Button type="button" variant="ghost" onClick={() => setLocation("/marketplace")}>
                  Cancel
                </Button>
                <Button 
                  type="submit" 
                  disabled={createProduct.isPending}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold shadow-[0_0_15px_rgba(6,182,212,0.4)] min-w-[150px]"
                >
                  {createProduct.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Creating...
                    </>
                  ) : (
                    "Publish Listing"
                  )}
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
