import { createFileRoute, Link } from '@tanstack/react-router';
import { Home, Archive, Pencil, Users, UserCog } from 'lucide-react';
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

export const Route = createFileRoute('/example-1')({
  component: Example1,
});

// Mock Data Types
type SchoolEvent = {
  id: string;
  schoolName: string;
  eventName: string;
  eventDate: string;
  attendingStudents: number;
  coordinators: string[];
};

// Mock Data
const mockEvents: SchoolEvent[] = [
  {
    id: '1',
    schoolName: 'Lincoln High School',
    eventName: 'Science Fair 2024',
    eventDate: '2024-03-15',
    attendingStudents: 145,
    coordinators: ['Erin Yeager', 'Tori Grindle'],
  },
  {
    id: '2',
    schoolName: 'Washington Elementary',
    eventName: 'Spring Concert',
    eventDate: '2024-03-22',
    attendingStudents: 89,
    coordinators: ['Demetri Pascal'],
  },
  {
    id: '3',
    schoolName: 'Jefferson Middle School',
    eventName: 'Math Olympics',
    eventDate: '2024-04-05',
    attendingStudents: 67,
    coordinators: ['Johnny Peak', 'Erin Yeager'],
  },
  {
    id: '4',
    schoolName: 'Lincoln High School',
    eventName: 'Drama Production: Hamlet',
    eventDate: '2024-04-12',
    attendingStudents: 203,
    coordinators: ['Tori Grindle'],
  },
  {
    id: '5',
    schoolName: 'Roosevelt Academy',
    eventName: 'College Fair',
    eventDate: '2024-04-18',
    attendingStudents: 312,
    coordinators: ['Erin Yeager', 'Johnny Peak', 'Demetri Pascal'],
  },
  {
    id: '6',
    schoolName: 'Washington Elementary',
    eventName: 'Art Exhibition',
    eventDate: '2024-04-25',
    attendingStudents: 56,
    coordinators: ['Tori Grindle'],
  },
  {
    id: '7',
    schoolName: 'Jefferson Middle School',
    eventName: 'Track & Field Day',
    eventDate: '2024-05-03',
    attendingStudents: 178,
    coordinators: ['Johnny Peak', 'Demetri Pascal'],
  },
  {
    id: '8',
    schoolName: 'Kennedy Prep',
    eventName: 'Debate Tournament',
    eventDate: '2024-05-10',
    attendingStudents: 42,
    coordinators: ['Erin Yeager'],
  },
  {
    id: '9',
    schoolName: 'Madison High School',
    eventName: 'Summer Orientation',
    eventDate: '2024-06-01',
    attendingStudents: 125,
    coordinators: [],
  },
];

function Example1() {
  return (
    <div className='min-h-screen bg-white'>
      {/* Navigation Header */}
      <nav className='bg-white border-b border-gray-200'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='flex items-center justify-between h-16'>
            <Link to='/' className='flex items-center gap-2 text-gray-600 hover:text-indigo-600 transition-colors'>
              <Home className='w-5 h-5' />
              <span className='font-medium'>Back to Home</span>
            </Link>
            <h1 className='text-lg font-semibold text-gray-900'>Example 1</h1>
          </div>
        </div>
      </nav>

      {/* Main Content Area - Start building here! */}
      <main className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
        <EventControls />
        <EventList events={mockEvents} />
      </main>
    </div>
  );
}

function EventControls() {
  return (
    <div className='mb-6'>
      <div className='flex flex-row gap-2'>
        <Select>
          <SelectTrigger className='w-[180px]'>
            <SelectValue placeholder='Event Coordinator' />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Admins Group</SelectLabel>
              <SelectItem value='apple'>Erin Yeager</SelectItem>
              <SelectItem value='banana'>Tori Grindle</SelectItem>
              <SelectItem value='blueberry'>Demetri Pascal</SelectItem>
              <SelectItem value='grapes'>Johnny Peak</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
        <Input type='email' placeholder='Search...' />
        <Button variant='outline' className='bg-zinc-300'>
          Show Past Events
        </Button>
        <Button variant='outline' className='bg-green-300'>
          Create Event
        </Button>
      </div>
    </div>
  );
}

function EventList({ events }: { events: SchoolEvent[] }) {
  return (
    <div className='space-y-1'>
      {/* Header Row */}
      <div className='grid grid-cols-12 gap-4 px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider border-b border-gray-200'>
        <div className='col-span-3'>School</div>
        <div className='col-span-4'>Event Name</div>
        <div className='col-span-2'>Date</div>
        <div className='col-span-3 text-right'>Actions</div>
      </div>

      {/* Event Rows */}
      {events.map((event) => (
        <EventRow key={event.id} event={event} />
      ))}
    </div>
  );
}

function EventRow({ event }: { event: SchoolEvent }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isArchiveConfirm, setIsArchiveConfirm] = useState(false);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const handleArchiveClick = () => {
    if (isArchiveConfirm) {
      // Confirmed - actually archive the event
      console.log('Archiving event:', event.id, event.eventName);
      // TODO: Add actual archive logic here
      setIsArchiveConfirm(false);
    } else {
      // First click - show confirm button
      setIsArchiveConfirm(true);
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    // Reset archive confirm state when mouse leaves the row
    setIsArchiveConfirm(false);
  };

  return (
    <div
      className='border border-gray-200 rounded-lg bg-white hover:shadow-md hover:border-indigo-300 transition-all duration-200 ease-in-out'
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      {/* Main Row Content */}
      <div className='grid grid-cols-12 gap-4 px-4 py-4 items-center'>
        <div className='col-span-3'>
          <p className='font-medium text-gray-900 text-sm'>{event.schoolName}</p>
        </div>
        <div className='col-span-4'>
          <p className='text-gray-900 text-sm'>{event.eventName}</p>
        </div>
        <div className='col-span-2'>
          <p className='text-gray-600 text-sm'>{formatDate(event.eventDate)}</p>
        </div>
        <div className='col-span-3 flex justify-end gap-2'>
          <Button
            variant='outline'
            size='sm'
            className='h-8 px-3 text-xs hover:bg-indigo-50 hover:text-indigo-700 hover:border-indigo-300'
          >
            <Pencil className='w-3.5 h-3.5 mr-1' />
            Edit
          </Button>
          <Button
            variant={isArchiveConfirm ? 'default' : 'outline'}
            size='sm'
            onClick={handleArchiveClick}
            className={`h-8 px-3 text-xs transition-all ${
              isArchiveConfirm
                ? 'bg-blue-500 text-white border-blue-500 hover:bg-blue-600 hover:border-blue-600 hover:text-white'
                : 'hover:bg-gray-100 hover:text-gray-700'
            }`}
          >
            <Archive className='w-3.5 h-3.5 mr-1' />
            {isArchiveConfirm ? 'Confirm' : 'Archive'}
          </Button>
        </div>
      </div>

      {/* Expanded Details - Shows on Hover */}
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isHovered ? 'max-h-24 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className='px-4 pb-4 pt-2 border-t border-gray-100 bg-gray-50'>
          <div className='flex gap-8 text-sm'>
            <div className='flex items-center gap-2 text-gray-700'>
              <Users className='w-4 h-4 text-indigo-600' />
              <span className='font-medium'>{event.attendingStudents}</span>
              <span className='text-gray-500'>attending students</span>
            </div>
            <div className='flex items-center gap-2 text-gray-700'>
              <UserCog className={`w-4 h-4 ${event.coordinators.length === 0 ? 'text-red-500' : 'text-indigo-600'}`} />
              <span className='font-medium'>{event.coordinators.length}</span>
              <span className='text-gray-500'>coordinators</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
