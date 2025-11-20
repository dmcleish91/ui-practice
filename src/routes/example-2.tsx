import { createFileRoute, Link } from '@tanstack/react-router';
import { Home, MapPin, Calendar, Clock, FileText, Users, Pencil, Trash2, Plus, ChevronDown } from 'lucide-react';
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useState } from 'react';

export const Route = createFileRoute('/example-2')({
  component: Example2,
});

// TypeScript Types
type School = {
  id: string;
  name: string;
  isPrimary: boolean;
};

type Session = {
  id: string;
  name: string;
  date: string;
  timeStart: string;
  timeEnd: string;
  studentCount: number;
};

type SurveyForm = {
  title: string;
  date: string;
  coordinatorVersion: string;
  schools: School[];
  accessCode: string;
  accessCodeLetters: string;
  mode: string;
  status: string;
  allowVolunteers: boolean;
  showOnPublicPortal: boolean;
  volunteerConfirmationEmail: string;
  getNotifications: boolean;
  forceStandinPairing: boolean;
  allowPreferNotToAnswer: boolean;
  matchPreferNotToAnswer: boolean;
  days: number;
  address: string;
  county: string;
  sessions: Session[];
  notes: string;
};

// Mock Data
const mockSurveyData: SurveyForm = {
  title: 'North High School USD 259, End of Year Survey',
  date: '12/12/2025',
  coordinatorVersion: '2023 Version',
  schools: [
    { id: '1', name: 'North High School USD 259', isPrimary: false },
    { id: '2', name: 'End of Year Survey', isPrimary: true },
  ],
  accessCode: 'EYS9188',
  accessCodeLetters: 'EYS',
  mode: 'Normal',
  status: 'Ready',
  allowVolunteers: false,
  showOnPublicPortal: false,
  volunteerConfirmationEmail: 'Default',
  getNotifications: false,
  forceStandinPairing: false,
  allowPreferNotToAnswer: true,
  matchPreferNotToAnswer: true,
  days: 1,
  address: '412 S Main St, Wichita, Ks, 67211',
  county: 'Sedgwick',
  sessions: [
    {
      id: '1',
      name: '1st Hour Seymore',
      date: '12/12/2025',
      timeStart: '9:15 AM',
      timeEnd: '10:45 AM',
      studentCount: 30,
    },
  ],
  notes: '',
};

function Example2() {
  const [surveyData, setSurveyData] = useState<SurveyForm>(mockSurveyData);
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation Header */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link
              to="/"
              className="flex items-center gap-2 text-gray-600 hover:text-indigo-600 transition-colors"
            >
              <Home className="w-5 h-5" />
              <span className="font-medium">Back to Home</span>
            </Link>
            <h1 className="text-lg font-semibold text-gray-900">Survey Management</h1>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-12 gap-6">
          {/* Left Column: Form Fields */}
          <div className="col-span-12 lg:col-span-7 space-y-4">
            {/* Header Card */}
            <div className="border border-gray-200 rounded-lg bg-white p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-2">
                {surveyData.title}
              </h2>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Calendar className="w-4 h-4" />
                <span>{surveyData.date}</span>
              </div>
            </div>

            {/* Glanceable Info Card */}
            <div className="border border-indigo-200 rounded-lg bg-indigo-50 p-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-indigo-600" />
                  <div>
                    <span className="text-gray-600">Access Code:</span>
                    <span className="ml-2 font-semibold text-gray-900">{surveyData.accessCode}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${surveyData.status === 'Ready' ? 'bg-green-500' : 'bg-gray-400'}`} />
                  <div>
                    <span className="text-gray-600">Status:</span>
                    <span className={`ml-2 font-semibold ${surveyData.status === 'Ready' ? 'text-green-700' : 'text-gray-900'}`}>
                      {surveyData.status}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-indigo-600" />
                  <div>
                    <span className="text-gray-600">Date:</span>
                    <span className="ml-2 font-semibold text-gray-900">{surveyData.date}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-indigo-600" />
                  <div>
                    <span className="text-gray-600">Days:</span>
                    <span className="ml-2 font-semibold text-gray-900">{surveyData.days}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Form Fields Card */}
            <div className="border border-gray-200 rounded-lg bg-white p-6 space-y-4">
              <div>
                <Label htmlFor="coordinator-version" className="text-sm font-medium text-gray-700 mb-2 block">
                  Coordinator Experience
                </Label>
                <Select defaultValue={surveyData.coordinatorVersion}>
                  <SelectTrigger id="coordinator-version">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>Version</SelectLabel>
                      <SelectItem value="2023 Version">2023 Version</SelectItem>
                      <SelectItem value="2024 Version">2024 Version</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700 mb-2 block">
                  Schools <span className="text-gray-500 text-xs">(Select primary location)</span>
                </Label>
                <div className="space-y-2">
                  {surveyData.schools.map((school) => (
                    <div
                      key={school.id}
                      className={`flex items-center justify-between p-3 rounded-md border ${
                        school.isPrimary ? 'border-indigo-300 bg-indigo-50' : 'border-gray-200 bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="primary-school"
                          checked={school.isPrimary}
                          onChange={() => {}}
                          className="w-4 h-4 text-indigo-600 focus:ring-indigo-500"
                        />
                        <span className="text-sm font-medium text-gray-900">{school.name}</span>
                      </div>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-gray-400 hover:text-red-600">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                  <Button variant="outline" className="w-full bg-white hover:bg-indigo-50 hover:border-indigo-300">
                    <Plus className="w-4 h-4 mr-2" />
                    Add School
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="access-code" className="text-sm font-medium text-gray-700 mb-2 block">
                    Access Code
                  </Label>
                  <Input id="access-code" value={surveyData.accessCode} readOnly className="bg-gray-50" />
                </div>
                <div>
                  <Label htmlFor="access-code-letters" className="text-sm font-medium text-gray-700 mb-2 block">
                    Change Access Code Letters
                  </Label>
                  <Input id="access-code-letters" value={surveyData.accessCodeLetters} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="mode" className="text-sm font-medium text-gray-700 mb-2 block">
                    Mode
                  </Label>
                  <Select defaultValue={surveyData.mode}>
                    <SelectTrigger id="mode">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Normal">Normal</SelectItem>
                      <SelectItem value="Test">Test</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="status" className="text-sm font-medium text-gray-700 mb-2 block">
                    Status
                  </Label>
                  <Select defaultValue={surveyData.status}>
                    <SelectTrigger id="status">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Ready">Ready</SelectItem>
                      <SelectItem value="Draft">Draft</SelectItem>
                      <SelectItem value="Completed">Completed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="address" className="text-sm font-medium text-gray-700 mb-2 block">
                    Address
                  </Label>
                  <div className="relative">
                    <Input id="address" value={surveyData.address} />
                    <MapPin className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="county" className="text-sm font-medium text-gray-700 mb-2 block">
                    County
                  </Label>
                  <Input id="county" value={surveyData.county} />
                </div>
              </div>
            </div>

            {/* Advanced Settings - Collapsible */}
            <details
              className="border border-gray-200 rounded-lg bg-white overflow-hidden"
              open={isAdvancedOpen}
              onToggle={(e) => setIsAdvancedOpen((e.target as HTMLDetailsElement).open)}
            >
              <summary className="px-6 py-4 cursor-pointer hover:bg-gray-50 transition-colors flex items-center justify-between">
                <span className="font-medium text-gray-900">Advanced Settings</span>
                <ChevronDown className={`w-5 h-5 text-gray-500 transition-transform ${isAdvancedOpen ? 'rotate-180' : ''}`} />
              </summary>
              <div className="px-6 pb-6 space-y-4 border-t border-gray-100">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="allow-volunteers" className="text-sm font-medium text-gray-700 mb-2 block">
                      Allow Volunteers
                    </Label>
                    <Select defaultValue={surveyData.allowVolunteers ? 'Yes' : 'No'}>
                      <SelectTrigger id="allow-volunteers">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Yes">Yes</SelectItem>
                        <SelectItem value="No">No</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="public-portal" className="text-sm font-medium text-gray-700 mb-2 block">
                      Show on Public Volunteers Portal
                    </Label>
                    <Select defaultValue={surveyData.showOnPublicPortal ? 'Yes' : 'No'}>
                      <SelectTrigger id="public-portal">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Yes">Yes</SelectItem>
                        <SelectItem value="No">No</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="confirmation-email" className="text-sm font-medium text-gray-700 mb-2 block">
                    Volunteer Confirmation Email
                  </Label>
                  <Select defaultValue={surveyData.volunteerConfirmationEmail}>
                    <SelectTrigger id="confirmation-email">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Default">Default</SelectItem>
                      <SelectItem value="Custom">Custom</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="notifications" className="text-sm font-medium text-gray-700 mb-2 block">
                      Get notifications about volunteers
                    </Label>
                    <Select defaultValue={surveyData.getNotifications ? 'Yes' : 'No'}>
                      <SelectTrigger id="notifications">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Yes">Yes</SelectItem>
                        <SelectItem value="No">No</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="standin-pairing" className="text-sm font-medium text-gray-700 mb-2 block">
                      Force Standin Pairing
                    </Label>
                    <Select defaultValue={surveyData.forceStandinPairing ? 'Yes' : 'No'}>
                      <SelectTrigger id="standin-pairing">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Yes">Yes</SelectItem>
                        <SelectItem value="No">No</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="prefer-not-answer" className="text-sm font-medium text-gray-700 mb-2 block">
                      Allow "Prefer Not To Answer" Gender
                    </Label>
                    <Select defaultValue={surveyData.allowPreferNotToAnswer ? 'Yes' : 'No'}>
                      <SelectTrigger id="prefer-not-answer">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Yes">Yes</SelectItem>
                        <SelectItem value="No">No</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="match-prefer" className="text-sm font-medium text-gray-700 mb-2 block">
                      Match Students who "prefer not to answer"
                    </Label>
                    <Select defaultValue={surveyData.matchPreferNotToAnswer ? 'Yes' : 'No'}>
                      <SelectTrigger id="match-prefer">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Yes">Yes</SelectItem>
                        <SelectItem value="No">No</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </details>

            {/* Sessions Section */}
            <div className="border border-gray-200 rounded-lg bg-white p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Sessions</h3>
                <Button variant="outline" size="sm" className="h-8 px-3 hover:bg-indigo-50 hover:border-indigo-300">
                  <Plus className="w-4 h-4 mr-1" />
                  Add Session
                </Button>
              </div>

              <div className="space-y-2">
                {surveyData.sessions.map((session) => (
                  <div
                    key={session.id}
                    className="border border-gray-200 rounded-lg p-4 hover:shadow-md hover:border-indigo-300 transition-all"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <p className="font-medium text-gray-900 text-sm mb-1">{session.name}</p>
                        <p className="text-sm text-gray-600">
                          {session.date} @ {session.timeStart} - {session.timeEnd}
                        </p>
                        <div className="flex items-center gap-2 mt-2 text-sm text-gray-700">
                          <Users className="w-4 h-4 text-indigo-600" />
                          <span className="font-medium">{session.studentCount}</span>
                          <span className="text-gray-500">Students</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-8 px-3 text-xs hover:bg-indigo-50 hover:text-indigo-700 hover:border-indigo-300"
                        >
                          <Pencil className="w-3.5 h-3.5 mr-1" />
                          Edit
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-8 px-3 text-xs hover:bg-red-50 hover:text-red-700 hover:border-red-300"
                        >
                          <Trash2 className="w-3.5 h-3.5 mr-1" />
                          Remove
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-2 mt-4 pt-4 border-t border-gray-200">
                <Button variant="outline" className="flex-1 hover:bg-gray-50">
                  Volunteer Report
                </Button>
                <Button variant="outline" className="flex-1 hover:bg-gray-50">
                  Print Schedule
                </Button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-4">
              <Button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white h-12 text-base font-medium">
                Post Survey
              </Button>

              <div className="border-2 border-red-200 rounded-lg bg-red-50 p-6">
                <p className="text-sm text-red-900 font-medium mb-3">
                  Actions within this box absolutely cannot be undone
                </p>
                <Button variant="destructive" className="w-full bg-red-700 hover:bg-red-800">
                  Wipe RealU
                </Button>
              </div>
            </div>
          </div>

          {/* Right Column: Notes Panel */}
          <div className="col-span-12 lg:col-span-5">
            <div className="sticky top-8 border border-indigo-300 rounded-lg bg-white p-6">
              <Label htmlFor="notes" className="text-sm font-semibold text-gray-900 mb-2 block">
                Notes
              </Label>
              <Textarea
                id="notes"
                className="min-h-[600px] focus:border-indigo-500 focus:ring-indigo-500 resize-none"
                placeholder="Add important notes about this survey...

These notes are visible to all coordinators and will be preserved throughout the survey lifecycle."
                value={surveyData.notes}
                onChange={(e) => setSurveyData({ ...surveyData, notes: e.target.value })}
              />
              <div className="mt-2 text-xs text-gray-500">
                Notes are automatically saved
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
