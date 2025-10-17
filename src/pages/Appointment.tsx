import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar as CalendarIcon, Clock, CheckCircle, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { hospitals, initialAppointments, type Appointment } from "@/data/dummyData";
import toast from "react-hot-toast";
import { Badge } from "@/components/ui/badge";

const Appointment = () => {
  const [appointments, setAppointments] = useState<Appointment[]>(initialAppointments);
  const [selectedHospital, setSelectedHospital] = useState("");
  const [selectedDoctor, setSelectedDoctor] = useState("");
  const [date, setDate] = useState<Date>();
  const [selectedTime, setSelectedTime] = useState("");

  const timeSlots = [
    "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM",
    "11:00 AM", "11:30 AM", "02:00 PM", "02:30 PM",
    "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM",
  ];

  const selectedHospitalData = hospitals.find(
    (h) => h.id.toString() === selectedHospital
  );

  const isSlotBooked = (time: string) => {
    if (!date || !selectedHospital || !selectedDoctor) return false;
    return appointments.some(
      (apt) =>
        apt.hospitalId.toString() === selectedHospital &&
        apt.doctor === selectedDoctor &&
        apt.date === format(date, "yyyy-MM-dd") &&
        apt.time === time
    );
  };

  const handleBookAppointment = () => {
    if (!selectedHospital || !selectedDoctor || !date || !selectedTime) {
      toast.error("Please fill all fields");
      return;
    }

    if (isSlotBooked(selectedTime)) {
      toast.error("This slot is already booked. Please select another time.");
      return;
    }

    const hospital = hospitals.find((h) => h.id.toString() === selectedHospital);
    const newAppointment: Appointment = {
      id: appointments.length + 1,
      hospitalId: parseInt(selectedHospital),
      hospitalName: hospital?.name,
      doctor: selectedDoctor,
      date: format(date, "yyyy-MM-dd"),
      time: selectedTime,
      patientName: "Current User",
    };

    setAppointments([...appointments, newAppointment]);
    toast.success("Appointment booked successfully!");
    
    // Reset form
    setSelectedHospital("");
    setSelectedDoctor("");
    setDate(undefined);
    setSelectedTime("");
  };

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Book Appointment</h1>
          <p className="text-muted-foreground">
            Schedule an appointment with your preferred doctor
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Booking Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Appointment Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Hospital Selection */}
                <div className="space-y-2">
                  <Label>Select Hospital</Label>
                  <Select value={selectedHospital} onValueChange={setSelectedHospital}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose a hospital" />
                    </SelectTrigger>
                    <SelectContent>
                      {hospitals.map((hospital) => (
                        <SelectItem key={hospital.id} value={hospital.id.toString()}>
                          {hospital.name} - {hospital.city}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Doctor Selection */}
                <div className="space-y-2">
                  <Label>Select Doctor</Label>
                  <Select
                    value={selectedDoctor}
                    onValueChange={setSelectedDoctor}
                    disabled={!selectedHospital}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Choose a doctor" />
                    </SelectTrigger>
                    <SelectContent>
                      {selectedHospitalData?.doctors.map((doctor) => (
                        <SelectItem key={doctor} value={doctor}>
                          {doctor}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Date Selection */}
                <div className="space-y-2">
                  <Label>Select Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !date && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date ? format(date, "PPP") : "Pick a date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        disabled={(date) => date < new Date()}
                        initialFocus
                        className="pointer-events-auto"
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                {/* Time Selection */}
                <div className="space-y-2">
                  <Label>Select Time Slot</Label>
                  <div className="grid grid-cols-3 gap-2">
                    {timeSlots.map((time) => {
                      const isBooked = isSlotBooked(time);
                      const isSelected = selectedTime === time;
                      return (
                        <Button
                          key={time}
                          variant={isSelected ? "default" : "outline"}
                          size="sm"
                          disabled={isBooked || !date || !selectedDoctor}
                          onClick={() => setSelectedTime(time)}
                          className="text-xs"
                        >
                          {isBooked ? (
                            <XCircle className="h-3 w-3 mr-1" />
                          ) : (
                            <Clock className="h-3 w-3 mr-1" />
                          )}
                          {time}
                        </Button>
                      );
                    })}
                  </div>
                </div>

                <Button onClick={handleBookAppointment} className="w-full" size="lg">
                  <CheckCircle className="mr-2 h-5 w-5" />
                  Book Appointment
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* My Appointments */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Your Appointments</CardTitle>
              </CardHeader>
              <CardContent>
                {appointments.length === 0 ? (
                  <p className="text-center text-muted-foreground py-8">
                    No appointments booked yet
                  </p>
                ) : (
                  <div className="space-y-3">
                    {appointments.map((apt) => (
                      <Card key={apt.id} className="border-2">
                        <CardContent className="pt-4">
                          <div className="space-y-2">
                            <h4 className="font-semibold text-lg">{apt.hospitalName}</h4>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Badge variant="secondary">{apt.doctor}</Badge>
                            </div>
                            <div className="flex items-center gap-4 text-sm">
                              <div className="flex items-center gap-1">
                                <CalendarIcon className="h-4 w-4 text-primary" />
                                <span>{apt.date}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Clock className="h-4 w-4 text-primary" />
                                <span>{apt.time}</span>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Appointment;
