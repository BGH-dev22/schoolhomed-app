import React, { useState, useEffect } from 'react';
import { Home, BookOpen, Trophy, Settings, User, Clock, BarChart3, Play, Pause, Star, Award, TrendingUp, ChevronRight, Bell, Check, Lock, Unlock, Calendar, Plus, X, Trash2, Brain, Zap } from 'lucide-react';

// Mock Firebase API
const mockAPI = {
  users: {
    parent1: {
      id: 'parent1',
      email: 'parent@example.com',
      name: 'Sarah Johnson',
      children: ['child1', 'child2']
    }
  },
  children: {
    child1: {
      id: 'child1',
      name: 'Emma',
      age: 9,
      level: 'Grade 4',
      avatar: '👧',
      points: 1250,
      badges: ['math_expert', 'reader'],
      weeklyGoal: 600,
      weeklyProgress: 345,
      schedule: [
        { day: 'Monday', time: '16:00', duration: 45, subject: 'Mathematics' },
        { day: 'Monday', time: '17:00', duration: 30, subject: 'English' },
        { day: 'Tuesday', time: '16:00', duration: 45, subject: 'Science' },
        { day: 'Wednesday', time: '16:00', duration: 45, subject: 'Mathematics' },
        { day: 'Thursday', time: '16:00', duration: 30, subject: 'English' },
        { day: 'Friday', time: '16:00', duration: 45, subject: 'Mathematics' }
      ]
    },
    child2: {
      id: 'child2',
      name: 'Lucas',
      age: 7,
      level: 'Grade 2',
      avatar: '👦',
      points: 850,
      badges: ['science_fan'],
      weeklyGoal: 400,
      weeklyProgress: 280,
      schedule: [
        { day: 'Monday', time: '15:00', duration: 30, subject: 'Mathematics' },
        { day: 'Wednesday', time: '15:00', duration: 30, subject: 'Reading' },
        { day: 'Friday', time: '15:00', duration: 30, subject: 'Mathematics' }
      ]
    }
  },
  sessions: [
    { id: 1, childId: 'child1', date: '2025-11-07', subject: 'Mathematics', duration: 30, score: 85, completed: true },
    { id: 2, childId: 'child1', date: '2025-11-07', subject: 'English', duration: 25, score: 92, completed: true },
    { id: 3, childId: 'child1', date: '2025-11-06', subject: 'Science', duration: 20, score: 78, completed: true },
    { id: 4, childId: 'child2', date: '2025-11-07', subject: 'Mathematics', duration: 20, score: 88, completed: true }
  ],
  courses: {
    math: {
      id: 'math',
      title: 'Multiplication Tables',
      subject: 'Mathematics',
      level: 'Grade 4',
      chapters: [
        {
          id: 1,
          title: 'The 7 Times Table',
          content: 'The 7 times table might seem tricky at first, but with practice it becomes easy! Here\'s a helpful tip: 7 × 8 = 56 (notice 5,6,7,8 in sequence!)',
          quiz: [
            { question: '7 × 6 = ?', options: ['42', '48', '36', '54'], correct: 0 },
            { question: '7 × 9 = ?', options: ['56', '63', '72', '49'], correct: 1 },
            { question: '7 × 4 = ?', options: ['21', '28', '35', '24'], correct: 1 }
          ]
        }
      ]
    },
    english: {
      id: 'english',
      title: 'Homophones',
      subject: 'English',
      level: 'Grade 4',
      chapters: [
        {
          id: 1,
          title: 'They\'re, Their, and There',
          content: 'Homophones are words that sound the same but have different meanings and spellings. "They\'re" means "they are", "their" shows possession, and "there" refers to a place.',
          quiz: [
            { question: '___ going to the park', options: ['They\'re', 'Their', 'There'], correct: 0 },
            { question: 'I left my bag over ___', options: ['they\'re', 'their', 'there'], correct: 2 },
            { question: 'That is ___ house', options: ['they\'re', 'their', 'there'], correct: 1 }
          ]
        }
      ]
    }
  },
  blockedApps: ['YouTube', 'TikTok', 'Instagram', 'Netflix', 'Games', 'WhatsApp']
};

const App = () => {
  const [userType, setUserType] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [selectedChild, setSelectedChild] = useState(null);
  const [activeScreen, setActiveScreen] = useState('home');
  
  const [studySession, setStudySession] = useState(null);
  const [currentChapter, setCurrentChapter] = useState(null);
  const [quizActive, setQuizActive] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(1800);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [studyModeActive, setStudyModeActive] = useState(false);
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [aiPlannerActive, setAiPlannerActive] = useState(false);
  const [childSchedules, setChildSchedules] = useState({
    child1: mockAPI.children.child1.schedule,
    child2: mockAPI.children.child2.schedule
  });

  useEffect(() => {
    let interval;
    if (studySession && !isPaused && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [studySession, isPaused, timeLeft]);

  const LoginScreen = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full">
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">🏠📚</div>
          <h1 className="text-4xl font-bold text-gray-800 mb-2">SchoolHomed</h1>
          <p className="text-gray-600">Smart learning at home</p>
          <p className="text-sm text-gray-500 mt-2 italic">The reverse of homeschooled - bringing school home!</p>
        </div>
        
        <div className="space-y-4">
          <button
            onClick={() => {
              setUserType('parent');
              setCurrentUser(mockAPI.users.parent1);
              setActiveScreen('parent-dashboard');
            }}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-4 rounded-xl flex items-center justify-center gap-3 transition"
          >
            <User size={24} />
            Parent Portal
          </button>
          
          <button
            onClick={() => {
              setUserType('child');
              setCurrentUser(mockAPI.children.child1);
              setActiveScreen('child-home');
            }}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-4 rounded-xl flex items-center justify-center gap-3 transition"
          >
            <Star size={24} />
            Student Portal
          </button>
        </div>
        
        <div className="mt-8 text-center text-sm text-gray-500">
          <p>Demo Version - Hackathon 2025</p>
        </div>
      </div>
    </div>
  );

  const ScheduleModal = ({ child, onClose }) => {
    const [schedules, setSchedules] = useState(childSchedules[child.id] || []);
    const [newSchedule, setNewSchedule] = useState({
      day: 'Monday',
      time: '16:00',
      duration: 30,
      subject: 'Mathematics'
    });

    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const subjects = ['Mathematics', 'English', 'Science', 'History', 'Reading', 'Art'];

    const addSchedule = () => {
      setSchedules([...schedules, { ...newSchedule }]);
    };

    const removeSchedule = (index) => {
      setSchedules(schedules.filter((_, i) => i !== index));
    };

    const saveSchedules = () => {
      setChildSchedules({ ...childSchedules, [child.id]: schedules });
      onClose();
    };

    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Schedule for {child.name}</h2>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
              <X size={24} />
            </button>
          </div>

          <div className="bg-blue-50 rounded-xl p-4 mb-6">
            <h3 className="font-bold text-gray-800 mb-3">Add New Session</h3>
            <div className="grid grid-cols-2 gap-3">
              <select
                value={newSchedule.day}
                onChange={(e) => setNewSchedule({ ...newSchedule, day: e.target.value })}
                className="px-3 py-2 border rounded-lg"
              >
                {days.map(day => (
                  <option key={day} value={day}>{day}</option>
                ))}
              </select>
              
              <input
                type="time"
                value={newSchedule.time}
                onChange={(e) => setNewSchedule({ ...newSchedule, time: e.target.value })}
                className="px-3 py-2 border rounded-lg"
              />
              
              <select
                value={newSchedule.subject}
                onChange={(e) => setNewSchedule({ ...newSchedule, subject: e.target.value })}
                className="px-3 py-2 border rounded-lg"
              >
                {subjects.map(subject => (
                  <option key={subject} value={subject}>{subject}</option>
                ))}
              </select>
              
              <select
                value={newSchedule.duration}
                onChange={(e) => setNewSchedule({ ...newSchedule, duration: parseInt(e.target.value) })}
                className="px-3 py-2 border rounded-lg"
              >
                <option value={15}>15 min</option>
                <option value={30}>30 min</option>
                <option value={45}>45 min</option>
                <option value={60}>60 min</option>
              </select>
            </div>
            <button
              onClick={addSchedule}
              className="mt-3 w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded-lg flex items-center justify-center gap-2"
            >
              <Plus size={20} />
              Add Session
            </button>
          </div>

          <div className="space-y-2 mb-6">
            <h3 className="font-bold text-gray-800 mb-3">Current Schedule</h3>
            {schedules.length === 0 ? (
              <p className="text-gray-500 text-center py-4">No sessions scheduled yet</p>
            ) : (
              schedules.map((sched, index) => (
                <div key={index} className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Calendar className="text-blue-500" size={20} />
                    <div>
                      <p className="font-medium text-gray-800">{sched.day} at {sched.time}</p>
                      <p className="text-sm text-gray-600">{sched.subject} - {sched.duration} min</p>
                    </div>
                  </div>
                  <button
                    onClick={() => removeSchedule(index)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              ))
            )}
          </div>

          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 rounded-xl"
            >
              Cancel
            </button>
            <button
              onClick={saveSchedules}
              className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded-xl"
            >
              Save Schedule
            </button>
          </div>
        </div>
      </div>
    );
  };

  const AIPlannerModal = ({ child, onClose }) => {
    const [isGenerating, setIsGenerating] = useState(false);
    const [suggestedPlan, setSuggestedPlan] = useState(null);

    const generateAIPlan = () => {
      setIsGenerating(true);
      setTimeout(() => {
        setSuggestedPlan([
          { day: 'Monday', time: '16:00', duration: 45, subject: 'Mathematics', reason: 'Focus time - best for problem solving' },
          { day: 'Tuesday', time: '16:00', duration: 30, subject: 'English', reason: 'Creative afternoon session' },
          { day: 'Wednesday', time: '16:00', duration: 45, subject: 'Mathematics', reason: 'Reinforce Monday concepts' },
          { day: 'Thursday', time: '16:00', duration: 30, subject: 'Science', reason: 'Mid-week hands-on learning' },
          { day: 'Friday', time: '16:00', duration: 30, subject: 'English', reason: 'Light end-of-week review' }
        ]);
        setIsGenerating(false);
      }, 2000);
    };

    const applyPlan = () => {
      setChildSchedules({ ...childSchedules, [child.id]: suggestedPlan.map(s => ({ day: s.day, time: s.time, duration: s.duration, subject: s.subject })) });
      onClose();
    };

    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                <Brain className="text-white" size={24} />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-800">AI Study Planner</h2>
                <p className="text-sm text-gray-600">for {child.name}</p>
              </div>
            </div>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
              <X size={24} />
            </button>
          </div>

          {!suggestedPlan ? (
            <div className="text-center py-8">
              <div className="text-6xl mb-4">🤖</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Let AI create the perfect schedule</h3>
              <p className="text-gray-600 mb-6">Our AI analyzes {child.name}'s performance, learning style, and optimal study times to create a personalized weekly schedule.</p>
              
              <div className="bg-blue-50 rounded-xl p-4 mb-6 text-left">
                <h4 className="font-bold text-gray-800 mb-2">AI will consider:</h4>
                <ul className="space-y-1 text-sm text-gray-600">
                  <li>✓ Current performance levels</li>
                  <li>✓ Subject difficulty balance</li>
                  <li>✓ Optimal learning times</li>
                  <li>✓ Rest and variety</li>
                  <li>✓ Age-appropriate duration</li>
                </ul>
              </div>

              <button
                onClick={generateAIPlan}
                disabled={isGenerating}
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-4 px-8 rounded-xl flex items-center justify-center gap-3 mx-auto disabled:opacity-50"
              >
                {isGenerating ? (
                  <>
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                    Generating...
                  </>
                ) : (
                  <>
                    <Zap size={24} />
                    Generate AI Schedule
                  </>
                )}
              </button>
            </div>
          ) : (
            <div>
              <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-4">
                <p className="text-green-800 font-medium">✓ AI Schedule Generated Successfully!</p>
              </div>

              <div className="space-y-2 mb-6">
                {suggestedPlan.map((plan, index) => (
                  <div key={index} className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-xl border border-purple-200">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <Calendar className="text-purple-500" size={20} />
                        <div>
                          <p className="font-bold text-gray-800">{plan.day} at {plan.time}</p>
                          <p className="text-sm text-gray-600">{plan.subject} - {plan.duration} min</p>
                        </div>
                      </div>
                      <Brain className="text-purple-500" size={20} />
                    </div>
                    <p className="text-sm text-purple-700 italic">AI Insight: {plan.reason}</p>
                  </div>
                ))}
              </div>

              <div className="flex gap-3">
                <button
                  onClick={onClose}
                  className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  onClick={applyPlan}
                  className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold py-3 rounded-xl"
                >
                  Apply This Schedule
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  const ParentDashboard = () => {
    const child = selectedChild || mockAPI.children.child1;
    const childSessions = mockAPI.sessions.filter(s => s.childId === child.id);
    const totalTime = childSessions.reduce((acc, s) => acc + s.duration, 0);
    const avgScore = Math.round(childSessions.reduce((acc, s) => acc + s.score, 0) / childSessions.length);

    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white shadow-sm border-b">
          <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="text-3xl">🏠📚</div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">SchoolHomed</h1>
                <p className="text-sm text-gray-600">Parent Portal</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button className="relative">
                <Bell className="text-gray-600" size={24} />
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">3</span>
              </button>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                  {currentUser.name.charAt(0)}
                </div>
                <span className="font-medium">{currentUser.name}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="mb-6 flex gap-3">
            {Object.values(mockAPI.children).map(c => (
              <button
                key={c.id}
                onClick={() => setSelectedChild(c)}
                className={`px-6 py-3 rounded-xl font-medium transition ${
                  child.id === c.id
                    ? 'bg-blue-500 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                <span className="mr-2">{c.avatar}</span>
                {c.name}
              </button>
            ))}
          </div>

          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-8 text-white mb-6 shadow-xl">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-3xl font-bold mb-2">{child.name} studied {totalTime} mins this week 🎉</h2>
                <p className="text-blue-100 mb-4">Weekly goal: {child.weeklyGoal} minutes</p>
                <div className="bg-white/20 rounded-full h-4 w-64 overflow-hidden">
                  <div 
                    className="bg-white h-full rounded-full transition-all duration-500"
                    style={{ width: `${(child.weeklyProgress / child.weeklyGoal) * 100}%` }}
                  />
                </div>
                <p className="text-sm mt-2 text-blue-100">{child.weeklyProgress} / {child.weeklyGoal} min ({Math.round((child.weeklyProgress / child.weeklyGoal) * 100)}%)</p>
              </div>
              <div className="text-8xl">{child.avatar}</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <button
              onClick={() => setShowScheduleModal(true)}
              className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition flex items-center gap-4 border-2 border-transparent hover:border-blue-300"
            >
              <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center">
                <Calendar className="text-blue-500" size={32} />
              </div>
              <div className="text-left">
                <h3 className="font-bold text-gray-800 text-lg">Manage Schedule</h3>
                <p className="text-sm text-gray-600">{childSchedules[child.id]?.length || 0} sessions planned</p>
              </div>
            </button>

            <button
              onClick={() => setAiPlannerActive(true)}
              className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl p-6 shadow-sm hover:shadow-md transition flex items-center gap-4 text-white"
            >
              <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center">
                <Brain className="text-white" size={32} />
              </div>
              <div className="text-left">
                <h3 className="font-bold text-lg">AI Study Planner</h3>
                <p className="text-sm text-white/90">Let AI create optimal schedule</p>
              </div>
            </button>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <BarChart3 className="text-blue-500" size={32} />
                <span className="text-green-500 text-sm font-medium">+12%</span>
              </div>
              <p className="text-gray-600 text-sm mb-1">Average Score</p>
              <p className="text-3xl font-bold text-gray-800">{avgScore}%</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <Clock className="text-orange-500" size={32} />
                <span className="text-green-500 text-sm font-medium">+8%</span>
              </div>
              <p className="text-gray-600 text-sm mb-1">Total Time</p>
              <p className="text-3xl font-bold text-gray-800">{totalTime} min</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <Trophy className="text-yellow-500" size={32} />
                <span className="text-blue-500 text-sm font-medium">+2</span>
              </div>
              <p className="text-gray-600 text-sm mb-1">Badges Earned</p>
              <p className="text-3xl font-bold text-gray-800">{child.badges.length}</p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Weekly Schedule</h3>
            {childSchedules[child.id]?.length > 0 ? (
              <div className="space-y-2">
                {childSchedules[child.id].map((sched, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Calendar className="text-blue-500" size={20} />
                      <div>
                        <p className="font-medium text-gray-800">{sched.day} at {sched.time}</p>
                        <p className="text-sm text-gray-600">{sched.subject} - {sched.duration} min</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-4">No schedule set yet. Click "Manage Schedule" to add sessions.</p>
            )}
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Performance Evolution</h3>
            <div className="h-64 flex items-end justify-between gap-2">
              {[65, 70, 68, 78, 85, 82, 92].map((val, i) => (
                <div key={i} className="flex-1 flex flex-col items-center">
                  <div className="w-full bg-gradient-to-t from-blue-500 to-blue-300 rounded-t-lg transition-all hover:from-blue-600 hover:to-blue-400" 
                       style={{ height: `${val}%` }} />
                  <p className="text-xs text-gray-500 mt-2">D{i+1}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Recent Sessions</h3>
            <div className="space-y-3">
              {childSessions.slice(0, 5).map(session => (
                <div key={session.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      session.subject === 'Mathematics' ? 'bg-blue-100' :
                      session.subject === 'English' ? 'bg-purple-100' : 'bg-green-100'
                    }`}>
                      <BookOpen className={`${
                        session.subject === 'Mathematics' ? 'text-blue-500' :
                        session.subject === 'English' ? 'text-purple-500' : 'text-green-500'
                      }`} />
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">{session.subject}</p>
                      <p className="text-sm text-gray-600">{session.date} • {session.duration} min</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`px-4 py-2 rounded-lg font-medium ${
                      session.score >= 80 ? 'bg-green-100 text-green-700' :
                      session.score >= 60 ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {session.score}%
                    </span>
                    <Check className="text-green-500" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {showScheduleModal && (
          <ScheduleModal
            child={child}
            onClose={() => setShowScheduleModal(false)}
          />
        )}

        {aiPlannerActive && (
          <AIPlannerModal
            child={child}
            onClose={() => setAiPlannerActive(false)}
          />
        )}
      </div>
    );
  };

  const StudyModeScreen = () => {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-8 max-w-2xl w-full shadow-2xl">
          <div className="text-center mb-8">
            <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
              <Lock className="text-red-500" size={48} />
            </div>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">Study Mode Active</h1>
            <p className="text-gray-600">Focus time - Other apps are blocked</p>
          </div>

          <div className="bg-red-50 rounded-2xl p-6 mb-6">
            <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Lock className="text-red-500" size={20} />
              Blocked Apps
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {mockAPI.blockedApps.map(app => (
                <div key={app} className="bg-white rounded-xl p-3 text-center shadow-sm border border-red-200">
                  <div className="text-3xl mb-1">🚫</div>
                  <p className="text-sm font-medium text-gray-700">{app}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-blue-50 rounded-2xl p-6 mb-6">
            <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
              <Unlock className="text-blue-500" size={20} />
              Study Session Progress
            </h3>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">Time Remaining</span>
                  <span className="font-bold text-blue-600">25:00</span>
                </div>
                <div className="bg-gray-200 rounded-full h-3 overflow-hidden">
                  <div className="bg-blue-500 h-full rounded-full w-1/2"></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">Focus Score</span>
                  <span className="font-bold text-green-600">98%</span>
                </div>
                <div className="bg-gray-200 rounded-full h-3 overflow-hidden">
                  <div className="bg-green-500 h-full rounded-full w-[98%]"></div>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center">
            <button
              onClick={() => {
                setStudyModeActive(false);
                setActiveScreen('child-home');
              }}
              className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 px-8 rounded-xl transition"
            >
              Return to Learning
            </button>
            <p className="text-sm text-gray-500 mt-3">Apps will be unlocked after study session ends</p>
          </div>
        </div>
      </div>
    );
  };

  const ChildHome = () => {
    const child = currentUser;
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-400 to-pink-500">
        <div className="bg-white/10 backdrop-blur-sm border-b border-white/20">
          <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="text-4xl">{child.avatar}</div>
              <div>
                <h1 className="text-xl font-bold text-white">Hi {child.name}!</h1>
                <p className="text-sm text-white/80">Ready to learn?</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setStudyModeActive(true)}
                className="bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 flex items-center gap-2 hover:bg-white/30 transition"
              >
                <Lock className="text-white" size={20} />
                <span className="text-white font-medium text-sm">Study Mode</span>
              </button>
              <div className="bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 flex items-center gap-2">
                <Star className="text-yellow-300" size={20} />
                <span className="text-white font-bold">{child.points}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="bg-white rounded-3xl p-8 shadow-xl mb-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-gray-800">Your Progress Today</h2>
              <TrendingUp className="text-green-500" size={32} />
            </div>
            <div className="bg-gray-100 rounded-full h-6 overflow-hidden mb-2">
              <div className="bg-gradient-to-r from-green-400 to-green-500 h-full rounded-full transition-all" style={{ width: '65%' }} />
            </div>
            <p className="text-gray-600">55 min / 60 min - Keep it up! 🚀</p>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-xl mb-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Progress Table</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-2 text-gray-700 font-semibold">Subject</th>
                    <th className="text-center py-3 px-2 text-gray-700 font-semibold">Level</th>
                    <th className="text-center py-3 px-2 text-gray-700 font-semibold">Progress</th>
                    <th className="text-center py-3 px-2 text-gray-700 font-semibold">Score</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b hover:bg-gray-50">
                    <td className="py-3 px-2 font-medium text-gray-800">Mathematics</td>
                    <td className="text-center py-3 px-2">
                      <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">7/10</span>
                    </td>
                    <td className="py-3 px-2">
                      <div className="bg-gray-200 rounded-full h-2 overflow-hidden">
                        <div className="bg-blue-500 h-full rounded-full" style={{ width: '70%' }}></div>
                      </div>
                    </td>
                    <td className="text-center py-3 px-2 font-bold text-blue-600">85%</td>
                  </tr>
                  <tr className="border-b hover:bg-gray-50">
                    <td className="py-3 px-2 font-medium text-gray-800">English</td>
                    <td className="text-center py-3 px-2">
                      <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium">9/10</span>
                    </td>
                    <td className="py-3 px-2">
                      <div className="bg-gray-200 rounded-full h-2 overflow-hidden">
                        <div className="bg-purple-500 h-full rounded-full" style={{ width: '90%' }}></div>
                      </div>
                    </td>
                    <td className="text-center py-3 px-2 font-bold text-purple-600">92%</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="py-3 px-2 font-medium text-gray-800">Science</td>
                    <td className="text-center py-3 px-2">
                      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">5/10</span>
                    </td>
                    <td className="py-3 px-2">
                      <div className="bg-gray-200 rounded-full h-2 overflow-hidden">
                        <div className="bg-green-500 h-full rounded-full" style={{ width: '50%' }}></div>
                      </div>
                    </td>
                    <td className="text-center py-3 px-2 font-bold text-green-600">78%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <h3 className="text-2xl font-bold text-white mb-4">Choose Your Course</h3>
          <div className="grid grid-cols-2 gap-4 mb-6">
            {Object.values(mockAPI.courses).map(course => (
              <button
                key={course.id}
                onClick={() => {
                  setStudySession({ course, startTime: Date.now() });
                  setCurrentChapter(course.chapters[0]);
                  setActiveScreen('study-session');
                }}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
              >
                <div className={`w-16 h-16 rounded-2xl mb-4 flex items-center justify-center text-3xl ${
                  course.subject === 'Mathematics' ? 'bg-blue-100' : 'bg-purple-100'
                }`}>
                  {course.subject === 'Mathematics' ? '🔢' : '📝'}
                </div>
                <h4 className="font-bold text-gray-800 mb-2">{course.title}</h4>
                <p className="text-sm text-gray-600 mb-3">{course.subject}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs bg-gray-100 px-3 py-1 rounded-full text-gray-600">{course.level}</span>
                  <ChevronRight className="text-gray-400" size={20} />
                </div>
              </button>
            ))}
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-xl">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Your Badges 🏆</h3>
            <div className="flex gap-4">
              <div className="bg-gradient-to-br from-blue-400 to-blue-500 rounded-2xl p-4 text-white text-center flex-1">
                <Award size={32} className="mx-auto mb-2" />
                <p className="font-bold text-sm">Math Expert</p>
              </div>
              <div className="bg-gradient-to-br from-purple-400 to-purple-500 rounded-2xl p-4 text-white text-center flex-1">
                <BookOpen size={32} className="mx-auto mb-2" />
                <p className="font-bold text-sm">Avid Reader</p>
              </div>
              <div className="bg-gray-200 rounded-2xl p-4 text-gray-400 text-center flex-1 opacity-50">
                <Star size={32} className="mx-auto mb-2" />
                <p className="font-bold text-sm">???</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const StudySession = () => {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    const handleStartQuiz = () => {
      setQuizActive(true);
      setCurrentQuestion(0);
      setScore(0);
      setSelectedAnswer(null);
    };

    const handleAnswer = (selectedIndex) => {
      setSelectedAnswer(selectedIndex);
      const isCorrect = selectedIndex === currentChapter.quiz[currentQuestion].correct;
      
      if (isCorrect) {
        setScore(score + 1);
      }

      setTimeout(() => {
        if (currentQuestion < currentChapter.quiz.length - 1) {
          setCurrentQuestion(currentQuestion + 1);
          setSelectedAnswer(null);
        } else {
          setActiveScreen('quiz-result');
        }
      }, 1500);
    };

    if (quizActive) {
      const question = currentChapter.quiz[currentQuestion];
      return (
        <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 max-w-2xl w-full shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <div className="text-2xl">{currentUser.avatar}</div>
                <span className="font-bold text-gray-800">Question {currentQuestion + 1}/{currentChapter.quiz.length}</span>
              </div>
              <div className="flex items-center gap-2 bg-blue-100 px-4 py-2 rounded-full">
                <Clock className="text-blue-500" size={20} />
                <span className="font-mono font-bold text-blue-600">{String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}</span>
              </div>
            </div>

            <div className="mb-8">
              <div className="bg-gray-100 rounded-full h-3 overflow-hidden mb-4">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-purple-500 h-full rounded-full transition-all"
                  style={{ width: `${((currentQuestion + 1) / currentChapter.quiz.length) * 100}%` }}
                />
              </div>
            </div>

            <h3 className="text-2xl font-bold text-gray-800 mb-8 text-center">{question.question}</h3>

            <div className="space-y-3">
              {question.options.map((option, index) => {
                const isSelected = selectedAnswer === index;
                const isCorrect = index === question.correct;
                const showResult = selectedAnswer !== null;
                
                return (
                  <button
                    key={index}
                    onClick={() => !showResult && handleAnswer(index)}
                    disabled={showResult}
                    className={`w-full border-2 rounded-xl p-4 text-left font-medium transition-all ${
                      showResult
                        ? isCorrect
                          ? 'bg-green-100 border-green-400'
                          : isSelected
                          ? 'bg-red-100 border-red-400'
                          : 'bg-gray-50 border-gray-200'
                        : 'bg-gray-50 hover:bg-blue-50 border-gray-200 hover:border-blue-300'
                    }`}
                  >
                    <span className={`inline-block w-8 h-8 rounded-full text-center leading-8 mr-3 font-bold ${
                      showResult && isCorrect
                        ? 'bg-green-500 text-white'
                        : showResult && isSelected
                        ? 'bg-red-500 text-white'
                        : 'bg-blue-100 text-blue-600'
                    }`}>
                      {showResult && isCorrect ? '✓' : showResult && isSelected ? '✗' : String.fromCharCode(65 + index)}
                    </span>
                    {option}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600">
        <div className="bg-white/10 backdrop-blur-sm border-b border-white/20">
          <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
            <button
              onClick={() => {
                setStudySession(null);
                setActiveScreen('child-home');
              }}
              className="text-white hover:bg-white/20 rounded-lg px-3 py-2 transition"
            >
              ← Back
            </button>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
                <Clock className="text-white" size={20} />
                <span className="font-mono font-bold text-white">{String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}</span>
              </div>
              <button
                onClick={() => setIsPaused(!isPaused)}
                className="bg-white/20 backdrop-blur-sm rounded-full p-2 hover:bg-white/30 transition"
              >
                {isPaused ? <Play className="text-white" size={20} /> : <Pause className="text-white" size={20} />}
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="bg-white rounded-3xl p-8 shadow-2xl">
            <div className="mb-6">
              <span className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-medium">
                {studySession.course.subject}
              </span>
              <h2 className="text-3xl font-bold text-gray-800 mt-4">{currentChapter.title}</h2>
            </div>

            <div className="prose max-w-none mb-8">
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6 mb-6">
                <p className="text-lg text-gray-700 leading-relaxed">{currentChapter.content}</p>
              </div>

              <div className="flex items-center justify-center my-8">
                <div className="text-6xl">🧮✨</div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-2xl p-6 mb-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                  <Star className="text-white" size={20} />
                </div>
                <p className="font-bold text-gray-800">Did You Know?</p>
              </div>
              <p className="text-gray-600">By practicing just 10 minutes a day, you'll become a multiplication expert in only 2 weeks!</p>
            </div>

            <button
              onClick={handleStartQuiz}
              className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-3 transition-all shadow-lg"
            >
              <Play size={24} />
              Start Quiz
            </button>
          </div>
        </div>
      </div>
    );
  };

  const QuizResult = () => {
    const finalScore = Math.round((score / currentChapter.quiz.length) * 100);
    const pointsEarned = finalScore >= 80 ? 50 : finalScore >= 60 ? 30 : 20;
    const newBadge = finalScore >= 90;

    return (
      <div className="min-h-screen bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl text-center">
          <div className="text-8xl mb-6">
            {finalScore >= 80 ? '🎉' : finalScore >= 60 ? '😊' : '💪'}
          </div>
          
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            {finalScore >= 80 ? 'Excellent Work!' : finalScore >= 60 ? 'Well Done!' : 'Keep Trying!'}
          </h2>
          
          <p className="text-gray-600 mb-8">
            You scored {finalScore}% correct answers
          </p>

          <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl p-6 mb-6 text-white">
            <p className="text-lg mb-3">You earned:</p>
            <div className="space-y-2">
              <div className="flex items-center justify-center gap-2 text-2xl font-bold">
                <Star size={32} />
                +{pointsEarned} points
              </div>
              {newBadge && (
                <div className="flex items-center justify-center gap-2 text-xl font-bold">
                  <Award size={28} />
                  "Math Champion" Badge
                </div>
              )}
            </div>
          </div>

          <div className="space-y-3">
            <button
              onClick={() => {
                setStudySession(null);
                setQuizActive(false);
                setActiveScreen('child-home');
              }}
              className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded-xl transition"
            >
              Back to Home
            </button>
            
            <button
              onClick={() => {
                setQuizActive(false);
                setCurrentQuestion(0);
                setScore(0);
                setSelectedAnswer(null);
                setActiveScreen('study-session');
              }}
              className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-3 rounded-xl transition"
            >
              Retry Quiz
            </button>
          </div>
          
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-500">Next goal: 100 points to unlock a new game!</p>
          </div>
        </div>
      </div>
    );
  };

  // Main navigation
  if (studyModeActive) {
    return <StudyModeScreen />;
  }

  if (!currentUser) {
    return <LoginScreen />;
  }

  if (activeScreen === 'parent-dashboard') {
    return <ParentDashboard />;
  }

  if (activeScreen === 'child-home') {
    return <ChildHome />;
  }

  if (activeScreen === 'study-session') {
    return <StudySession />;
  }

  if (activeScreen === 'quiz-result') {
    return <QuizResult />;
  }

  return <LoginScreen />;
};

export default App;