// Blood bank events page - manages blood donation events and campaigns
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Calendar, Plus, MapPin, Clock, Edit, Trash2 } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { 
  getEvents, 
  createEvent,
  updateEvent,
  getBloodBank,
  BloodEvent,
  logActivity
} from '@/lib/storage';
import { useToast } from '@/hooks/use-toast';

const BloodBankEvents: React.FC = () => {
  const { user } = useAuth();
  const [events, setEvents] = useState<BloodEvent[]>([]);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<BloodEvent | null>(null);
  const { toast } = useToast();

  const bloodBankId = user?.bloodBankId || 'bb-1';
  const bloodBank = getBloodBank(bloodBankId);

  useEffect(() => {
    loadEvents();
  }, [bloodBankId]);

  const loadEvents = () => {
    setEvents(getEvents(bloodBankId));
  };

  const handleCreateEvent = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    createEvent({
      bloodBankId,
      bloodBankName: bloodBank?.name || 'Blood Bank',
      title: formData.get('title') as string,
      description: formData.get('description') as string,
      date: formData.get('date') as string,
      startTime: formData.get('startTime') as string,
      endTime: formData.get('endTime') as string,
      venue: formData.get('venue') as string,
      city: formData.get('city') as string,
      isActive: true,
    });

    if (user) {
      logActivity(user.id, user.email, 'EVENT_CREATED', 
        `Created event: ${formData.get('title')}`);
    }

    loadEvents();
    setIsAddDialogOpen(false);
    toast({
      title: 'Event created',
      description: 'Blood donation camp has been scheduled.',
    });
  };

  const handleUpdateEvent = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingEvent) return;

    const formData = new FormData(e.currentTarget);
    
    updateEvent(editingEvent.id, {
      title: formData.get('title') as string,
      description: formData.get('description') as string,
      date: formData.get('date') as string,
      startTime: formData.get('startTime') as string,
      endTime: formData.get('endTime') as string,
      venue: formData.get('venue') as string,
      city: formData.get('city') as string,
    });

    if (user) {
      logActivity(user.id, user.email, 'EVENT_UPDATED', 
        `Updated event: ${formData.get('title')}`);
    }

    loadEvents();
    setEditingEvent(null);
    toast({
      title: 'Event updated',
      description: 'Changes have been saved.',
    });
  };

  const handleToggleActive = (event: BloodEvent) => {
    updateEvent(event.id, { isActive: !event.isActive });
    loadEvents();
    toast({
      title: event.isActive ? 'Event deactivated' : 'Event activated',
      description: `${event.title} has been ${event.isActive ? 'deactivated' : 'activated'}.`,
    });
  };

  const upcomingEvents = events.filter(e => new Date(e.date) >= new Date() && e.isActive);
  const pastEvents = events.filter(e => new Date(e.date) < new Date() || !e.isActive);

  const EventForm = ({ event, onSubmit }: { event?: BloodEvent; onSubmit: (e: React.FormEvent<HTMLFormElement>) => void }) => (
    <form onSubmit={onSubmit} className="space-y-4 ">
      <div className="space-y-2">
        <Label htmlFor="title">Event Title</Label>
        <Input id="title" name="title" defaultValue={event?.title} placeholder="Blood Donation Camp" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea 
          id="description" 
          name="description" 
          defaultValue={event?.description}
          placeholder="Describe the event..."
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="space-y-2">
          <Label htmlFor="date">Date</Label>
          <Input id="date" name="date" type="date" defaultValue={event?.date} required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="startTime">Start Time</Label>
          <Input id="startTime" name="startTime" type="time" defaultValue={event?.startTime} required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="endTime">End Time</Label>
          <Input id="endTime" name="endTime" type="time" defaultValue={event?.endTime} required />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="venue">Venue</Label>
          <Input id="venue" name="venue" defaultValue={event?.venue} placeholder="Community Center" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="city">City</Label>
          <Input id="city" name="city" defaultValue={event?.city} placeholder="City name" required />
        </div>
      </div>
      <DialogFooter>
        <Button type="submit">{event ? 'Save Changes' : 'Create Event'}</Button>
      </DialogFooter>
    </form>
  );

  return (
    <div className="space-y-4 mt-[-900px]">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Blood Donation Events</h1>
          <p className="text-muted-foreground mt-0.5">
            Organize and manage blood donation camps
          </p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              New Event
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Create New Event</DialogTitle>
              <DialogDescription>
                Schedule a blood donation camp
              </DialogDescription>
            </DialogHeader>
            <EventForm onSubmit={handleCreateEvent} />
          </DialogContent>
        </Dialog>
      </div>

      {/* Upcoming Events */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-green-600" />
            Upcoming Events
          </CardTitle>
          <CardDescription>
            Scheduled blood donation camps
          </CardDescription>
        </CardHeader>
        <CardContent>
          {upcomingEvents.length === 0 ? (
            <div className="text-center py-8">
              <Calendar className="h-12 w-12 mx-auto text-muted-foreground/50 mb-2" />
              <p className="text-muted-foreground">No upcoming events</p>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {upcomingEvents.map((event) => (
                <Card key={event.id} className="border-2 border-green-100 bg-green-50/30">
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="font-semibold text-lg">{event.title}</h3>
                      <Badge className="bg-success text-success-foreground">Active</Badge>
                    </div>
                    {event.description && (
                      <p className="text-sm text-muted-foreground mb-3">{event.description}</p>
                    )}
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        {new Date(event.date).toLocaleDateString('en-US', { 
                          weekday: 'long', 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        {event.startTime} - {event.endTime}
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        {event.venue}, {event.city}
                      </div>
                    </div>
                    <div className="flex items-center justify-between mt-4 pt-4 border-t">
                      <div className="flex items-center gap-2">
                        <Switch 
                          checked={event.isActive}
                          onCheckedChange={() => handleToggleActive(event)}
                        />
                        <span className="text-sm text-muted-foreground">Active</span>
                      </div>
                      <Dialog open={editingEvent?.id === event.id} onOpenChange={(open) => !open && setEditingEvent(null)}>
                        <DialogTrigger asChild>
                          <Button variant="ghost" size="sm" onClick={() => setEditingEvent(event)}>
                            <Edit className="h-4 w-4 mr-1" />
                            Edit
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-lg">
                          <DialogHeader>
                            <DialogTitle>Edit Event</DialogTitle>
                            <DialogDescription>
                              Update event details
                            </DialogDescription>
                          </DialogHeader>
                          <EventForm event={event} onSubmit={handleUpdateEvent} />
                        </DialogContent>
                      </Dialog>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Past Events */}
      {pastEvents.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Past Events</CardTitle>
            <CardDescription>
              Completed or cancelled events
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {pastEvents.slice(0, 5).map((event) => (
                <div
                  key={event.id}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/50 opacity-60"
                >
                  <div>
                    <p className="font-medium">{event.title}</p>
                    <p className="text-sm text-muted-foreground">
                      {new Date(event.date).toLocaleDateString()} • {event.venue}
                    </p>
                  </div>
                  <Badge variant="outline">{event.isActive ? 'Completed' : 'Cancelled'}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default BloodBankEvents;
