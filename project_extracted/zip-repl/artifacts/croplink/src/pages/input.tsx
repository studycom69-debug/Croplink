import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useCreateDemand } from "@workspace/api-client-react";
import { useLocation } from "wouter";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Loader2, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const crops = ["Tomato", "Onion", "Potato"] as const;

const demandSchema = z.object({
  crop: z.enum(crops),
  quantity: z.number().min(1, "Must be at least 1 ton"),
  deliveryWindow: z.number().min(1, "Must be at least 1 day"),
  region: z.string().min(1, "Region is required"),
});

type DemandForm = z.infer<typeof demandSchema>;

export default function InputPage() {
  const [, navigate] = useLocation();
  const mutation = useCreateDemand();

  const form = useForm<DemandForm>({
    resolver: zodResolver(demandSchema),
    defaultValues: {
      crop: "Tomato",
      quantity: 10,
      deliveryWindow: 30,
      region: "",
    },
  });

  const onSubmit = (data: DemandForm) => {
    mutation.mutate(
      { data },
      {
        onSuccess: (result) => {
          sessionStorage.setItem("lastPrediction", JSON.stringify(result));
          navigate("/results");
        },
      }
    );
  };

  return (
    <div className="min-h-screen bg-muted/30 font-sans">
      <Navbar />

      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">
              Plan your harvest with{" "}
              <span className="text-primary">confidence</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Our Decision Engine analyzes market trends, weather patterns, and
              buyer demand to give you the most accurate pre-harvest insights.
            </p>

            <div className="space-y-6">
              {[
                {
                  step: 1,
                  title: "Input your parameters",
                  desc: "Tell us what you plan to grow and where.",
                },
                {
                  step: 2,
                  title: "Get instant analysis",
                  desc: "Receive price ranges, risk assessments, and buyer interest.",
                },
                {
                  step: 3,
                  title: "Connect with buyers",
                  desc: "Lock in contracts before you sow.",
                },
              ].map(({ step, title, desc }) => (
                <div key={step} className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-1">
                    <span className="font-bold text-primary">{step}</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{title}</h3>
                    <p className="text-muted-foreground">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="shadow-2xl border-primary/10 overflow-hidden">
              <div className="h-2 bg-gradient-to-r from-primary to-accent" />
              <CardHeader className="bg-white">
                <CardTitle>Buyer Demand Analysis</CardTitle>
                <CardDescription>
                  Enter details to get a supply forecast.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6 bg-white">
                <Form {...form}>
                  <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="space-y-6"
                  >
                    <FormField
                      control={form.control}
                      name="crop"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Crop Selection</FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger className="h-12 text-base">
                                <SelectValue placeholder="Select a crop" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {crops.map((crop) => (
                                <SelectItem key={crop} value={crop}>
                                  {crop}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="quantity"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Quantity (Tons)</FormLabel>
                            <FormControl>
                              <Input
                                type="number"
                                placeholder="10"
                                {...field}
                                onChange={(e) =>
                                  field.onChange(Number(e.target.value))
                                }
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="deliveryWindow"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Window (Days)</FormLabel>
                            <FormControl>
                              <Input
                                type="number"
                                placeholder="30"
                                {...field}
                                onChange={(e) =>
                                  field.onChange(Number(e.target.value))
                                }
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="region"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Region / State</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g. Maharashtra" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button
                      type="submit"
                      className="w-full text-lg h-14 bg-primary hover:bg-primary/90 mt-4"
                      disabled={mutation.isPending}
                    >
                      {mutation.isPending ? (
                        <>
                          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                          Analyzing Market...
                        </>
                      ) : (
                        <>
                          Analyze Demand
                          <ArrowRight className="ml-2 h-5 w-5" />
                        </>
                      )}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
