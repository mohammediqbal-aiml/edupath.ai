import { FormEvent, useState } from 'react';
import { Calendar, CheckCircle2, Circle, Plus, Trash2 } from 'lucide-react';
import { useEduPath } from '../../context/EduPathContext';
import { StudyTask } from '../../types/eduPath';

const DAYS: StudyTask['scheduledDay'][] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const CATEGORIES = [
  'Python',
  'Mathematics',
  'Physics',
  'Artificial Intelligence Basics',
  'Web Development',
  'Communication Skills',
  '🇯🇵 Japanese Language',
  '🇩🇪 German Language',
];

export function PlannerView() {
  const {
    plannerTasks,
    dailyGoalMinutes,
    weeklyGoalHours,
    addPlannerTask,
    togglePlannerTask,
    deletePlannerTask,
    updateStudyGoals,
  } = useEduPath();

  const [selectedDayFilter, setSelectedDayFilter] = useState<'ALL' | StudyTask['scheduledDay']>('ALL');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [scheduledDay, setScheduledDay] = useState<StudyTask['scheduledDay']>('Wed');
  const [timeSlot, setTimeSlot] = useState('06:30 PM');
  const [durationMinutes, setDurationMinutes] = useState(45);
  const [formError, setFormError] = useState<string | null>(null);

  const [goalMinutesInput, setGoalMinutesInput] = useState(dailyGoalMinutes);
  const [goalHoursInput, setGoalHoursInput] = useState(weeklyGoalHours);
  const [goalsSavedMessage, setGoalsSavedMessage] = useState(false);

  const handleAddTask = (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (title.trim().length < 3) {
      setFormError('Please enter a descriptive learning task (at least 3 characters).');
      return;
    }

    addPlannerTask({
      title: title.trim(),
      category,
      scheduledDay,
      timeSlot,
      durationMinutes,
    });
    setTitle('');
  };

  const handleGoalsSubmit = (e: FormEvent) => {
    e.preventDefault();
    updateStudyGoals(goalMinutesInput, goalHoursInput);
    setGoalsSavedMessage(true);
    setTimeout(() => setGoalsSavedMessage(false), 2500);
  };

  const filteredTasks =
    selectedDayFilter === 'ALL'
      ? plannerTasks
      : plannerTasks.filter((t) => t.scheduledDay === selectedDayFilter);

  const completedCount = plannerTasks.filter((t) => t.completed).length;
  const completedMinutes = plannerTasks
    .filter((t) => t.completed)
    .reduce((sum, t) => sum + t.durationMinutes, 0);
  const totalScheduledMinutes = plannerTasks.reduce((sum, t) => sum + t.durationMinutes, 0);

  const dailyPct = Math.min(100, Math.round((completedMinutes / Math.max(1, dailyGoalMinutes)) * 100));
  const weeklyPct = Math.min(
    100,
    Math.round((completedMinutes / 60 / Math.max(1, weeklyGoalHours)) * 100)
  );
  const upcomingActivities = plannerTasks.filter((t) => !t.completed);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold text-[#6D28D9]">Daily Study Planner</p>
        <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0B1120]">
          Organize Your Study Goals &amp; Weekly Schedule
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Add learning tasks, adjust daily and weekly targets, and mark activities completed as you study.
        </p>
      </div>

      {/* Progress & Study Goal Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Daily Progress</span>
            <span className="font-mono font-semibold text-[#5B21B6] tabular-nums">
              {completedMinutes} / {dailyGoalMinutes} min
            </span>
          </div>
          <p className="mt-2 font-display text-2xl font-bold text-[#0B1120] tabular-nums">
            {dailyPct}%
          </p>
          <div className="mt-2.5 h-2 w-full rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#5B21B6] to-[#4F46E5]"
              style={{ width: `${dailyPct}%` }}
            />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Weekly Schedule Completion</span>
            <span className="font-mono font-semibold text-[#5B21B6] tabular-nums">
              {(completedMinutes / 60).toFixed(1)} / {weeklyGoalHours} hrs
            </span>
          </div>
          <p className="mt-2 font-display text-2xl font-bold text-[#0B1120] tabular-nums">
            {weeklyPct}%
          </p>
          <div className="mt-2.5 h-2 w-full rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full rounded-full bg-[#0F172A]"
              style={{ width: `${weeklyPct}%` }}
            />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Tasks Completed</span>
            <Calendar className="h-4 w-4 text-[#6D28D9]" aria-hidden="true" />
          </div>
          <p className="mt-2 font-display text-2xl font-bold text-[#0B1120] tabular-nums">
            {completedCount} / {plannerTasks.length}
          </p>
          <p className="mt-1 text-xs text-slate-500 tabular-nums">
            {(totalScheduledMinutes / 60).toFixed(1)} hrs scheduled this week
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Add Task + Set Goals */}
        <div className="lg:col-span-5 space-y-6">
          <form
            onSubmit={handleAddTask}
            className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4"
            noValidate
          >
            <h3 className="font-display text-lg font-semibold text-[#0B1120]">
              Add Learning Task
            </h3>

            <div>
              <label htmlFor="task-title" className="block text-xs font-semibold text-slate-700">
                Task Title
              </label>
              <input
                id="task-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Practice Python Loops & Functions"
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1120] focus:border-[#6D28D9] focus:outline-none focus:ring-2 focus:ring-[#6D28D9]/20"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="task-category" className="block text-xs font-semibold text-slate-700">
                  Subject / Course
                </label>
                <select
                  id="task-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-[#0B1120] focus:border-[#6D28D9] focus:outline-none"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="task-day" className="block text-xs font-semibold text-slate-700">
                  Scheduled Day
                </label>
                <select
                  id="task-day"
                  value={scheduledDay}
                  onChange={(e) => setScheduledDay(e.target.value as StudyTask['scheduledDay'])}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-[#0B1120] focus:border-[#6D28D9] focus:outline-none"
                >
                  {DAYS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="task-time" className="block text-xs font-semibold text-slate-700">
                  Time Slot
                </label>
                <input
                  id="task-time"
                  type="text"
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1120] focus:border-[#6D28D9] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="task-duration" className="block text-xs font-semibold text-slate-700">
                  Duration (min)
                </label>
                <input
                  id="task-duration"
                  type="number"
                  min={10}
                  max={240}
                  value={durationMinutes}
                  onChange={(e) => setDurationMinutes(Number(e.target.value) || 30)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1120] tabular-nums focus:border-[#6D28D9] focus:outline-none"
                />
              </div>
            </div>

            {formError && (
              <p role="alert" className="text-xs font-medium text-rose-600">
                {formError}
              </p>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] rounded-xl bg-gradient-to-r from-[#5B21B6] via-[#6D28D9] to-[#4F46E5] px-4 py-2.5 text-sm font-semibold text-white hover:brightness-110 transition-all cursor-pointer"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Add to Study Schedule</span>
            </button>
          </form>

          {/* Study Goal Settings */}
          <form
            onSubmit={handleGoalsSubmit}
            className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4"
          >
            <h3 className="font-display text-lg font-semibold text-[#0B1120]">
              Set Study Goals
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="daily-goal" className="block text-xs font-semibold text-slate-700">
                  Daily Goal (min)
                </label>
                <input
                  id="daily-goal"
                  type="number"
                  min={15}
                  max={480}
                  value={goalMinutesInput}
                  onChange={(e) => setGoalMinutesInput(Number(e.target.value) || 60)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-[#0B1120] tabular-nums focus:border-[#6D28D9] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="weekly-goal" className="block text-xs font-semibold text-slate-700">
                  Weekly Goal (hrs)
                </label>
                <input
                  id="weekly-goal"
                  type="number"
                  min={1}
                  max={60}
                  value={goalHoursInput}
                  onChange={(e) => setGoalHoursInput(Number(e.target.value) || 10)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-[#0B1120] tabular-nums focus:border-[#6D28D9] focus:outline-none"
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full min-h-[40px] rounded-xl bg-[#0B1120] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E293B] transition-colors cursor-pointer"
            >
              Update Study Goals
            </button>
            {goalsSavedMessage && (
              <p className="text-xs font-medium text-emerald-700">
                Study targets updated.
              </p>
            )}
          </form>
        </div>

        {/* Right: Study Schedule & Upcoming Learning Activities */}
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h3 className="font-display text-lg font-semibold text-[#0B1120]">
                Weekly Study Schedule
              </h3>
              <div className="flex flex-wrap gap-1 p-1 bg-slate-100 rounded-xl">
                <button
                  type="button"
                  onClick={() => setSelectedDayFilter('ALL')}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                    selectedDayFilter === 'ALL' ? 'bg-white text-[#0B1120] shadow-xs' : 'text-slate-600'
                  }`}
                >
                  All
                </button>
                {DAYS.map((day) => (
                  <button
                    key={day}
                    type="button"
                    onClick={() => setSelectedDayFilter(day)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                      selectedDayFilter === day ? 'bg-white text-[#0B1120] shadow-xs' : 'text-slate-600'
                    }`}
                  >
                    {day}
                  </button>
                ))}
              </div>
            </div>

            {filteredTasks.length === 0 ? (
              <div className="mt-6 rounded-xl border border-dashed border-slate-200 p-8 text-center">
                <p className="text-sm font-semibold text-[#0B1120]">
                  No tasks scheduled for {selectedDayFilter}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Add a learning task on the left or switch back to All days.
                </p>
              </div>
            ) : (
              <div className="mt-5 divide-y divide-slate-100 border border-slate-200 rounded-xl">
                {filteredTasks.map((task) => (
                  <div
                    key={task.id}
                    className="p-4 flex items-start justify-between gap-4 hover:bg-slate-50/60 transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => togglePlannerTask(task.id)}
                      className="flex items-start gap-3 text-left flex-1 min-w-0 cursor-pointer"
                    >
                      {task.completed ? (
                        <CheckCircle2
                          className="h-5 w-5 text-[#6D28D9] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      ) : (
                        <Circle
                          className="h-5 w-5 text-slate-300 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      )}
                      <div className="min-w-0">
                        <p
                          className={`text-sm font-semibold ${
                            task.completed ? 'line-through text-slate-400' : 'text-[#0B1120]'
                          }`}
                        >
                          {task.title}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500">
                          {task.category} · {task.scheduledDay} at {task.timeSlot} ·{' '}
                          <span className="font-mono tabular-nums">{task.durationMinutes} min</span>
                        </p>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => deletePlannerTask(task.id)}
                      aria-label={`Remove task ${task.title}`}
                      className="p-1.5 text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Upcoming Learning Activities */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="font-display text-base font-semibold text-[#0B1120]">
              Upcoming Learning Activities ({upcomingActivities.length})
            </h3>
            {upcomingActivities.length === 0 ? (
              <p className="mt-2 text-sm text-emerald-700 font-medium">
                All scheduled learning activities are completed!
              </p>
            ) : (
              <ul className="mt-3 space-y-2.5">
                {upcomingActivities.slice(0, 4).map((act) => (
                  <li
                    key={act.id}
                    className="flex items-center justify-between gap-4 py-2 border-b border-slate-100 last:border-none text-sm"
                  >
                    <span className="text-[#0B1120] font-medium truncate">{act.title}</span>
                    <span className="font-mono text-xs text-[#5B21B6] whitespace-nowrap shrink-0 tabular-nums">
                      {act.scheduledDay} · {act.timeSlot}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
