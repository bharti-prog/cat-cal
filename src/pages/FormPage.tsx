import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";
import { GraduationCap, TrendingUp, Target } from "lucide-react";

const formSchema = z.object({
  responseSheetLink: z.string().url("Please enter a valid URL"),
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().regex(/^[6-9]\d{9}$/, "Please enter a valid Indian phone number"),
  email: z.string().email("Please enter a valid email"),
  city: z.string().optional(),
  workExperience: z.string().optional(),
  targetColleges: z.array(z.string()).optional(),
  consent: z.boolean().refine((val) => val === true, "You must agree to continue"),
});

type FormData = z.infer<typeof formSchema>;

const colleges = [
  "IIM Indore",
  "SPJIMR",
  "IIM Kozhikode",
  "MDI",
  "NMIMS",
  "IMT",
  "IIM Nagpur",
  "IIM Lucknow",
  "IIM Calcutta",
  "XLRI",
];

const FormPage = () => {
  const navigate = useNavigate();
  const [selectedColleges, setSelectedColleges] = useState<string[]>([]);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = (data: FormData) => {
    sessionStorage.setItem("studentData", JSON.stringify({ ...data, targetColleges: selectedColleges }));
    toast({
      title: "Processing your response sheet...",
      description: "Calculating your CAT score and percentile.",
    });
    setTimeout(() => {
      navigate("/dashboard");
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <div className="text-center mb-12 space-y-4">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-gradient-hero rounded-2xl shadow-medium">
              <GraduationCap className="w-12 h-12 text-primary-foreground" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground">
            Get Your CAT Score, Percentile & College Fit
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Paste your response-sheet link to see your estimated score, percentile band, and recommended colleges.
          </p>
        </div>

        <div className="bg-card rounded-2xl shadow-medium p-8 md:p-12">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <Label htmlFor="responseSheetLink" className="text-base font-semibold">
                Response Sheet Link <span className="text-destructive">*</span>
              </Label>
              <Input
                id="responseSheetLink"
                type="url"
                placeholder="https://example.com/your-response-sheet"
                className="mt-2"
                {...register("responseSheetLink")}
              />
              {errors.responseSheetLink && (
                <p className="text-sm text-destructive mt-1">{errors.responseSheetLink.message}</p>
              )}
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="name" className="text-base font-semibold">
                  Full Name <span className="text-destructive">*</span>
                </Label>
                <Input id="name" placeholder="Aman Sharma" className="mt-2" {...register("name")} />
                {errors.name && <p className="text-sm text-destructive mt-1">{errors.name.message}</p>}
              </div>

              <div>
                <Label htmlFor="phone" className="text-base font-semibold">
                  Phone Number <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="9876543210"
                  className="mt-2"
                  {...register("phone")}
                />
                {errors.phone && <p className="text-sm text-destructive mt-1">{errors.phone.message}</p>}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="email" className="text-base font-semibold">
                  Email <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="aman@example.com"
                  className="mt-2"
                  {...register("email")}
                />
                {errors.email && <p className="text-sm text-destructive mt-1">{errors.email.message}</p>}
              </div>

              <div>
                <Label htmlFor="city" className="text-base font-semibold">
                  City
                </Label>
                <Input id="city" placeholder="Mumbai" className="mt-2" {...register("city")} />
              </div>
            </div>

            <div>
              <Label htmlFor="workExperience" className="text-base font-semibold">
                Work Experience
              </Label>
              <Select onValueChange={(value) => setValue("workExperience", value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Select your experience" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">None</SelectItem>
                  <SelectItem value="<1">Less than 1 year</SelectItem>
                  <SelectItem value="1-3">1–3 years</SelectItem>
                  <SelectItem value="3+">3+ years</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-base font-semibold mb-3 block">Target Colleges</Label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {colleges.map((college) => (
                  <div key={college} className="flex items-center space-x-2">
                    <Checkbox
                      id={college}
                      checked={selectedColleges.includes(college)}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          setSelectedColleges([...selectedColleges, college]);
                        } else {
                          setSelectedColleges(selectedColleges.filter((c) => c !== college));
                        }
                      }}
                    />
                    <label
                      htmlFor={college}
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                    >
                      {college}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-start space-x-3 p-4 bg-muted rounded-lg">
              <Checkbox
                id="consent"
                onCheckedChange={(checked) => setValue("consent", checked as boolean)}
              />
              <label
                htmlFor="consent"
                className="text-sm leading-relaxed cursor-pointer"
              >
                I agree to be contacted for MBA counselling. <span className="text-destructive">*</span>
              </label>
            </div>
            {errors.consent && (
              <p className="text-sm text-destructive -mt-2">{errors.consent.message}</p>
            )}

            <Button
              type="submit"
              size="lg"
              className="w-full text-lg font-semibold bg-gradient-hero hover:opacity-90 transition-opacity"
            >
              Show My Report
            </Button>

            <p className="text-sm text-muted-foreground text-center">
              You'll see a private dashboard with your results and next steps.
            </p>
          </form>
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-6 text-center">
          <div className="p-6 bg-card rounded-xl shadow-soft">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold mb-2">Instant Analysis</h3>
            <p className="text-sm text-muted-foreground">
              Get your score, percentile, and section-wise breakdown
            </p>
          </div>
          <div className="p-6 bg-card rounded-xl shadow-soft">
            <div className="w-12 h-12 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Target className="w-6 h-6 text-success" />
            </div>
            <h3 className="font-semibold mb-2">College Recommendations</h3>
            <p className="text-sm text-muted-foreground">
              See which colleges match your profile and cutoff
            </p>
          </div>
          <div className="p-6 bg-card rounded-xl shadow-soft">
            <div className="w-12 h-12 bg-warning/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <GraduationCap className="w-6 h-6 text-warning" />
            </div>
            <h3 className="font-semibold mb-2">Actionable Next Steps</h3>
            <p className="text-sm text-muted-foreground">
              Get personalized fix plans and GD-PI preparation
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FormPage;
