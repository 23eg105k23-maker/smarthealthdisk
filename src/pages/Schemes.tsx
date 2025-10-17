import { useState } from "react";
import { motion } from "framer-motion";
import { FileText, CheckCircle, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { schemes } from "@/data/dummyData";
import toast from "react-hot-toast";

const Schemes = () => {
  const [selectedScheme, setSelectedScheme] = useState<number | null>(null);
  const [eligibilityData, setEligibilityData] = useState({
    name: "",
    age: "",
    income: "",
    category: "",
  });

  const handleCheckEligibility = (schemeId: number) => {
    if (!eligibilityData.name || !eligibilityData.age) {
      toast.error("Please fill in your details");
      return;
    }

    const scheme = schemes.find((s) => s.id === schemeId);
    
    // Simple eligibility check logic
    let isEligible = false;
    let message = "";

    if (scheme?.name === "Ayushman Bharat") {
      isEligible = parseInt(eligibilityData.income) < 100000;
      message = isEligible
        ? "You are eligible for Ayushman Bharat scheme!"
        : "Sorry, your income exceeds the eligibility criteria.";
    } else if (scheme?.name === "Maternal Health Scheme") {
      isEligible = eligibilityData.category === "pregnant";
      message = isEligible
        ? "You are eligible for the Maternal Health Scheme!"
        : "This scheme is specifically for pregnant women.";
    } else if (scheme?.name === "Senior Citizen Health Support") {
      isEligible = parseInt(eligibilityData.age) >= 60;
      message = isEligible
        ? "You are eligible for Senior Citizen Health Support!"
        : "This scheme is for citizens aged 60 and above.";
    }

    if (isEligible) {
      toast.success(message);
    } else {
      toast.error(message);
    }

    // Reset form
    setEligibilityData({ name: "", age: "", income: "", category: "" });
    setSelectedScheme(null);
  };

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Government Health Schemes</h1>
          <p className="text-muted-foreground">
            Explore and apply for government health schemes you're eligible for
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {schemes.map((scheme, index) => (
            <motion.div
              key={scheme.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
            >
              <Card className="h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col">
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary">
                      <FileText className="h-6 w-6 text-white" />
                    </div>
                    <Badge variant="secondary">Active</Badge>
                  </div>
                  <CardTitle className="text-xl">{scheme.name}</CardTitle>
                  <CardDescription>{scheme.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col">
                  <div className="space-y-3 mb-4 flex-1">
                    <div className="flex items-start gap-2">
                      <Info className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-medium">Eligibility</p>
                        <p className="text-sm text-muted-foreground">{scheme.eligibility}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-secondary mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-medium">Benefits</p>
                        <p className="text-sm text-muted-foreground">{scheme.benefits}</p>
                      </div>
                    </div>
                  </div>

                  <Dialog>
                    <DialogTrigger asChild>
                      <Button className="w-full" onClick={() => setSelectedScheme(scheme.id)}>
                        Check Eligibility
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Check Eligibility - {scheme.name}</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">Full Name</Label>
                          <Input
                            id="name"
                            value={eligibilityData.name}
                            onChange={(e) =>
                              setEligibilityData({ ...eligibilityData, name: e.target.value })
                            }
                            placeholder="Enter your full name"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="age">Age</Label>
                          <Input
                            id="age"
                            type="number"
                            value={eligibilityData.age}
                            onChange={(e) =>
                              setEligibilityData({ ...eligibilityData, age: e.target.value })
                            }
                            placeholder="Enter your age"
                          />
                        </div>
                        {scheme.name === "Ayushman Bharat" && (
                          <div className="space-y-2">
                            <Label htmlFor="income">Annual Income (₹)</Label>
                            <Input
                              id="income"
                              type="number"
                              value={eligibilityData.income}
                              onChange={(e) =>
                                setEligibilityData({ ...eligibilityData, income: e.target.value })
                              }
                              placeholder="Enter your annual income"
                            />
                          </div>
                        )}
                        {scheme.name === "Maternal Health Scheme" && (
                          <div className="space-y-2">
                            <Label htmlFor="category">Category</Label>
                            <Input
                              id="category"
                              value={eligibilityData.category}
                              onChange={(e) =>
                                setEligibilityData({ ...eligibilityData, category: e.target.value })
                              }
                              placeholder="Type 'pregnant' if applicable"
                            />
                          </div>
                        )}
                        <Button
                          className="w-full"
                          onClick={() => handleCheckEligibility(scheme.id)}
                        >
                          Submit & Check
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Schemes;
