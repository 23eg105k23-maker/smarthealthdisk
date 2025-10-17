import { useState } from "react";
import { motion } from "framer-motion";
import { Search, MapPin, Phone, Star, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { hospitals } from "@/data/dummyData";
import { Link } from "react-router-dom";

const HospitalFinder = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCity, setSelectedCity] = useState<string>("all");

  const cities = ["all", ...Array.from(new Set(hospitals.map((h) => h.city)))];

  const filteredHospitals = hospitals.filter((hospital) => {
    const matchesSearch =
      hospital.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      hospital.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
      hospital.specialties.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCity = selectedCity === "all" || hospital.city === selectedCity;
    
    return matchesSearch && matchesCity;
  });

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Find Hospitals</h1>
          <p className="text-muted-foreground">
            Search for nearby hospitals and healthcare facilities
          </p>
        </motion.div>

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by hospital name, location, or specialty..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <div className="flex gap-2 flex-wrap">
                  {cities.map((city) => (
                    <Button
                      key={city}
                      variant={selectedCity === city ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedCity(city)}
                    >
                      {city === "all" ? "All Cities" : city}
                    </Button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Results Count */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-4"
        >
          <p className="text-sm text-muted-foreground">
            Found {filteredHospitals.length} hospital{filteredHospitals.length !== 1 ? "s" : ""}
            {selectedCity !== "all" && ` in ${selectedCity}`}
          </p>
        </motion.div>

        {/* Hospital Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredHospitals.map((hospital, index) => (
            <motion.div
              key={hospital.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
            >
              <Card className="h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <Building2 className="h-10 w-10 text-primary" />
                    <Badge variant="secondary" className="flex items-center gap-1">
                      <Star className="h-3 w-3 fill-current text-yellow-500" />
                      {hospital.rating}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl">{hospital.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-start gap-2 text-sm">
                      <MapPin className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-foreground">{hospital.address}</p>
                        <p className="text-muted-foreground">{hospital.city}</p>
                        <p className="text-primary font-medium mt-1">
                          {hospital.distance} away
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-sm">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <a
                        href={`tel:${hospital.contact}`}
                        className="text-foreground hover:text-primary transition-colors"
                      >
                        {hospital.contact}
                      </a>
                    </div>

                    <div>
                      <p className="text-sm font-medium mb-2">Specialties:</p>
                      <div className="flex flex-wrap gap-2">
                        {hospital.specialties.map((specialty) => (
                          <Badge key={specialty} variant="outline">
                            {specialty}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-sm font-medium mb-2">Available Doctors:</p>
                      <div className="flex flex-wrap gap-2">
                        {hospital.doctors.map((doctor) => (
                          <Badge key={doctor} variant="secondary">
                            {doctor}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <Link to="/appointment" state={{ hospitalId: hospital.id }}>
                      <Button className="w-full mt-4">Book Appointment</Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {filteredHospitals.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <Building2 className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No hospitals found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search criteria or selecting a different city
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default HospitalFinder;
