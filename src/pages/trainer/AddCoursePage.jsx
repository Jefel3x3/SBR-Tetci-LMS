import { useState, useRef, useCallback } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  PlusCircle, Trash2, ChevronUp, ChevronDown, Upload, X,
  FileText, Image, Archive, Table, Monitor, File, Link2,
  Save, Globe, GripVertical, AlertCircle,
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { mockCourses, formatFileSize, getYouTubeEmbedUrl } from '../../data/mockData'
import toast from 'react-hot-toast'

// ─── File type helpers ───────────────────────────────────────────────────────
const FILE_TYPE_CONFIG = {
  pdf:  { icon: FileText, color: 'text-red-500',    bg: 'bg-red-50 dark:bg-red-900/20'    },
  doc:  { icon: FileText, color: 'text-blue-500',   bg: 'bg-blue-50 dark:bg-blue-900/20'  },
  docx: { icon: FileText, color: 'text-blue-500',   bg: 'bg-blue-50 dark:bg-blue-900/20'  },
  ppt:  { icon: Monitor,  color: 'text-orange-500', bg: 'bg-orange-50 dark:bg-orange-900/20' },
  pptx: { icon: Monitor,  color: 'text-orange-500', bg: 'bg-orange-50 dark:bg-orange-900/20' },
  xls:  { icon: Table,    color: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
  xlsx: { icon: Table,    color: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
  zip:  { icon: Archive,  color: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-900/20' },
  jpg:  { icon: Image,    color: 'text-pink-500',   bg: 'bg-pink-50 dark:bg-pink-900/20'  },
  jpeg: { icon: Image,    color: 'text-pink-500',   bg: 'bg-pink-50 dark:bg-pink-900/20'  },
  png:  { icon: Image,    color: 'text-pink-500',   bg: 'bg-pink-50 dark:bg-pink-900/20'  },
}

function getFileConfig(name = '') {
  const ext = name.split('.').pop()?.toLowerCase() ?? ''
  return FILE_TYPE_CONFIG[ext] ?? { icon: File, color: 'text-gray-500', bg: 'bg-gray-50 dark:bg-slate-700' }
}

const ALLOWED_TYPES = '.pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.zip,.jpg,.jpeg,.png'

// ─── Attachment item ─────────────────────────────────────────────────────────
function AttachmentItem({ file, onRename, onRemove }) {
  const [editing, setEditing] = useState(false)
  const [name, setName]       = useState(file.displayName)
  const cfg = getFileConfig(file.name)
  const Icon = cfg.icon

  function commitRename() {
    onRename(name.trim() || file.displayName)
    setEditing(false)
  }

  return (
    <div className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 dark:border-slate-600 bg-gray-50 dark:bg-slate-700/50 group">
      <div className={`w-8 h-8 rounded-lg ${cfg.bg} flex items-center justify-center flex-shrink-0`}>
        <Icon className={`w-4 h-4 ${cfg.color}`} />
      </div>

      <div className="flex-1 min-w-0">
        {editing ? (
          <input
            autoFocus
            className="input-field py-1 text-sm"
            value={name}
            onChange={e => setName(e.target.value)}
            onBlur={commitRename}
            onKeyDown={e => { if (e.key === 'Enter') commitRename() ; if (e.key === 'Escape') setEditing(false) }}
          />
        ) : (
          <button
            onClick={() => setEditing(true)}
            className="text-sm font-medium text-gray-900 dark:text-slate-100 truncate block w-full text-left hover:text-primary-700 dark:hover:text-primary-400"
            title="Click to rename"
          >
            {file.displayName}
          </button>
        )}
        <p className="text-[10px] text-gray-400 dark:text-slate-500 mt-0.5">
          {formatFileSize(file.size)} · {file.uploadedAt}
        </p>
      </div>

      <button
        onClick={onRemove}
        className="p-1 rounded text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors opacity-0 group-hover:opacity-100 flex-shrink-0"
        title="Remove"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  )
}

// ─── Drop zone ───────────────────────────────────────────────────────────────
function DropZone({ onFiles }) {
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef(null)

  const handleDrop = useCallback(e => {
    e.preventDefault()
    setDragging(false)
    const files = Array.from(e.dataTransfer.files)
    onFiles(files)
  }, [onFiles])

  const handleChange = e => {
    onFiles(Array.from(e.target.files))
    e.target.value = ''
  }

  return (
    <div
      onDragOver={e => { e.preventDefault(); setDragging(true) }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      className={[
        'border-2 border-dashed rounded-xl p-5 text-center transition-colors cursor-pointer',
        dragging
          ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
          : 'border-gray-300 dark:border-slate-600 hover:border-primary-400 dark:hover:border-primary-600 bg-gray-50 dark:bg-slate-700/30',
      ].join(' ')}
      onClick={() => inputRef.current?.click()}
    >
      <Upload className={`w-8 h-8 mx-auto mb-2 ${dragging ? 'text-primary-600' : 'text-gray-400 dark:text-slate-500'}`} />
      <p className={`text-sm font-medium ${dragging ? 'text-primary-700 dark:text-primary-400' : 'text-gray-600 dark:text-slate-400'}`}>
        {dragging ? 'Drop files here' : 'Drag & drop files, or click to browse'}
      </p>
      <p className="text-[10px] text-gray-400 dark:text-slate-500 mt-1">
        PDF, DOCX, PPTX, XLSX, ZIP, JPG, PNG
      </p>
      <input
        ref={inputRef}
        type="file"
        multiple
        accept={ALLOWED_TYPES}
        onChange={handleChange}
        className="hidden"
      />
    </div>
  )
}

// ─── Lesson card ─────────────────────────────────────────────────────────────
function LessonCard({ lesson, index, total, onChange, onRemove, onMoveUp, onMoveDown }) {
  function field(key, val) {
    onChange({ ...lesson, [key]: val })
  }

  function addFiles(files) {
    const today = new Date().toISOString().split('T')[0]
    const newAttachments = files.map(f => ({
      id:          Date.now() + Math.random(),
      name:        f.name,
      displayName: f.name,
      size:        f.size,
      uploadedAt:  today,
    }))
    field('attachments', [...(lesson.attachments ?? []), ...newAttachments])
  }

  function renameFile(fileId, newName) {
    field('attachments', lesson.attachments.map(a =>
      a.id === fileId ? { ...a, displayName: newName } : a
    ))
  }

  function removeFile(fileId) {
    field('attachments', lesson.attachments.filter(a => a.id !== fileId))
  }

  return (
    <div className="card border border-gray-200 dark:border-slate-700 overflow-hidden">
      {/* Lesson header */}
      <div className="flex items-center justify-between px-4 py-3 bg-gray-50 dark:bg-slate-700/50 border-b border-gray-200 dark:border-slate-700">
        <div className="flex items-center gap-2">
          <GripVertical className="w-4 h-4 text-gray-400" />
          <span className="text-sm font-semibold text-gray-700 dark:text-slate-300">
            Lesson {index + 1}
          </span>
          {lesson.title && (
            <span className="text-sm text-gray-500 dark:text-slate-400">— {lesson.title}</span>
          )}
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={onMoveUp} disabled={index === 0}
            className="p-1.5 rounded text-gray-400 hover:text-gray-600 dark:hover:text-slate-300 disabled:opacity-30 transition-colors"
            title="Move up"
          >
            <ChevronUp className="w-4 h-4" />
          </button>
          <button
            onClick={onMoveDown} disabled={index === total - 1}
            className="p-1.5 rounded text-gray-400 hover:text-gray-600 dark:hover:text-slate-300 disabled:opacity-30 transition-colors"
            title="Move down"
          >
            <ChevronDown className="w-4 h-4" />
          </button>
          <button
            onClick={onRemove}
            className="p-1.5 rounded text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
            title="Remove lesson"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="p-4 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="label">Lesson Title <span className="text-red-400">*</span></label>
            <input
              type="text"
              className="input-field"
              placeholder="e.g. Introduction to Topic"
              value={lesson.title}
              onChange={e => field('title', e.target.value)}
              required
            />
          </div>
          <div>
            <label className="label">Duration</label>
            <input
              type="text"
              className="input-field"
              placeholder="e.g. 15 min"
              value={lesson.duration}
              onChange={e => field('duration', e.target.value)}
            />
          </div>
        </div>

        <div>
          <label className="label">Lesson Description</label>
          <textarea
            rows={2}
            className="input-field resize-none"
            placeholder="What will students learn in this lesson?"
            value={lesson.description}
            onChange={e => field('description', e.target.value)}
          />
        </div>

        <div>
          <label className="label">
            <span className="flex items-center gap-1.5">
              <Link2 className="w-3.5 h-3.5" />
              YouTube Video URL
            </span>
          </label>
          <input
            type="url"
            className="input-field"
            placeholder="https://www.youtube.com/watch?v=..."
            value={lesson.rawVideoUrl ?? lesson.videoUrl ?? ''}
            onChange={e => field('rawVideoUrl', e.target.value)}
          />
          {lesson.rawVideoUrl && (
            <p className="text-[10px] text-gray-400 dark:text-slate-500 mt-1">
              Embed: {getYouTubeEmbedUrl(lesson.rawVideoUrl)}
            </p>
          )}
        </div>

        {/* Attachments */}
        <div>
          <label className="label">Attachments / Learning Materials</label>
          <DropZone onFiles={addFiles} />

          {lesson.attachments?.length > 0 && (
            <div className="mt-3 space-y-2">
              {lesson.attachments.map(f => (
                <AttachmentItem
                  key={f.id}
                  file={f}
                  onRename={name => renameFile(f.id, name)}
                  onRemove={() => removeFile(f.id)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// ─── Blank lesson factory ─────────────────────────────────────────────────────
function blankLesson() {
  return {
    id:          Date.now() + Math.random(),
    title:       '',
    description: '',
    rawVideoUrl: '',
    videoUrl:    '',
    duration:    '',
    attachments: [],
    order:       0,
  }
}

const CATEGORIES   = ['Tourism', 'Agriculture', 'Hospitality', 'Marine Science', 'Culinary Arts', 'Technology', 'Business', 'Health', 'Other']
const DIFFICULTIES = ['Beginner', 'Intermediate', 'Advanced']
const GRADIENTS    = [
  ['#2D6A4F', '#10B981'],
  ['#78350F', '#F59E0B'],
  ['#1E40AF', '#3B82F6'],
  ['#0E7490', '#06B6D4'],
  ['#9D174D', '#EC4899'],
  ['#5B21B6', '#8B5CF6'],
]

// ─── Main page ────────────────────────────────────────────────────────────────
export default function AddCoursePage() {
  const { user }    = useAuth()
  const navigate    = useNavigate()
  const { courseId } = useParams()

  // Try to load existing course for edit mode
  const existingCourse = courseId
    ? (() => {
        try {
          const stored = JSON.parse(localStorage.getItem('lms_trainer_courses') ?? '[]')
          return stored.find(c => c.id === Number(courseId)) ?? null
        } catch { return null }
      })()
    : null

  const isEdit = !!existingCourse

  // ── Form state ──
  const [title,       setTitle]       = useState(existingCourse?.title ?? '')
  const [description, setDescription] = useState(existingCourse?.description ?? '')
  const [category,    setCategory]    = useState(existingCourse?.category ?? '')
  const [difficulty,  setDifficulty]  = useState(existingCourse?.difficulty ?? 'Beginner')
  const [gradient,    setGradient]    = useState(existingCourse?.thumbnailGradient ?? GRADIENTS[0])
  const [lessons,     setLessons]     = useState(
    existingCourse?.lessons?.length
      ? existingCourse.lessons.map(l => ({ ...l, rawVideoUrl: l.videoUrl }))
      : [blankLesson()]
  )
  const [saving, setSaving] = useState(false)

  // ── Lesson CRUD ──
  function addLesson()         { setLessons(prev => [...prev, blankLesson()]) }
  function removeLesson(idx)   { setLessons(prev => prev.filter((_, i) => i !== idx)) }
  function updateLesson(idx, l){ setLessons(prev => prev.map((x, i) => i === idx ? l : x)) }
  function moveLesson(idx, dir){
    setLessons(prev => {
      const next  = [...prev]
      const swap  = idx + dir
      if (swap < 0 || swap >= next.length) return prev;
      [next[idx], next[swap]] = [next[swap], next[idx]]
      return next
    })
  }

  function buildCourse(status) {
    return {
      id:              isEdit ? existingCourse.id : Date.now(),
      title:           title.trim(),
      description:     description.trim(),
      category,
      thumbnailGradient: gradient,
      difficulty,
      trainerName:     user?.name ?? 'Trainer',
      trainerId:       user?.id,
      status,
      enrolledCount:   isEdit ? (existingCourse.enrolledCount ?? 0) : 0,
      createdAt:       isEdit ? existingCourse.createdAt : new Date().toISOString().split('T')[0],
      lessons: lessons.map((l, i) => ({
        ...l,
        videoUrl: getYouTubeEmbedUrl(l.rawVideoUrl ?? ''),
        order:    i + 1,
      })),
    }
  }

  function validate() {
    if (!title.trim())    { toast.error('Course title is required.'); return false }
    if (!category)        { toast.error('Please select a category.'); return false }
    for (const [i, l] of lessons.entries()) {
      if (!l.title.trim()) {
        toast.error(`Lesson ${i + 1} title is required.`)
        return false
      }
    }
    return true
  }

  async function saveToDisk(course) {
    try {
      const stored = JSON.parse(localStorage.getItem('lms_trainer_courses') ?? '[]')
      const updated = isEdit
        ? stored.map(c => c.id === course.id ? course : c)
        : [...stored, course]
      localStorage.setItem('lms_trainer_courses', JSON.stringify(updated))
    } catch (e) {
      console.error(e)
    }
  }

  async function handleSave(status) {
    if (!validate()) return
    setSaving(true)
    await new Promise(r => setTimeout(r, 500))
    const course = buildCourse(status)
    await saveToDisk(course)
    setSaving(false)
    toast.success(
      status === 'published'
        ? '🎉 Course published successfully!'
        : '✅ Course saved as draft!'
    )
    navigate('/trainer')
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-slate-100">
            {isEdit ? 'Edit Course' : 'Create New Course'}
          </h1>
          <p className="text-sm text-gray-500 dark:text-slate-400 mt-0.5">
            Fill in the details below to {isEdit ? 'update your' : 'create a new'} course.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleSave('draft')}
            disabled={saving}
            className="btn-outline flex items-center gap-2 text-sm"
          >
            <Save className="w-4 h-4" />
            Save Draft
          </button>
          <button
            onClick={() => handleSave('published')}
            disabled={saving}
            className="btn-primary flex items-center gap-2 text-sm"
          >
            {saving
              ? <span className="flex items-center gap-2"><svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/></svg>Saving…</span>
              : <><Globe className="w-4 h-4" />Publish Course</>
            }
          </button>
        </div>
      </div>

      {/* Course Details */}
      <div className="card p-6 space-y-5">
        <h2 className="font-bold text-gray-900 dark:text-slate-100 flex items-center gap-2">
          <span className="w-6 h-6 rounded-full bg-primary-700 text-white text-xs flex items-center justify-center font-bold">1</span>
          Course Details
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="label">Course Title <span className="text-red-400">*</span></label>
            <input
              type="text"
              className="input-field"
              placeholder="e.g. Introduction to Bohol Tourism"
              value={title}
              onChange={e => setTitle(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="label">Category <span className="text-red-400">*</span></label>
            <select
              className="input-field"
              value={category}
              onChange={e => setCategory(e.target.value)}
              required
            >
              <option value="">Select category…</option>
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div>
            <label className="label">Difficulty Level</label>
            <div className="flex gap-2">
              {DIFFICULTIES.map(d => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDifficulty(d)}
                  className={[
                    'flex-1 py-2 px-3 rounded-lg text-sm font-medium border transition-all',
                    difficulty === d
                      ? 'bg-primary-700 border-primary-700 text-white'
                      : 'border-gray-300 dark:border-slate-600 text-gray-600 dark:text-slate-400 hover:border-primary-400',
                  ].join(' ')}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div className="sm:col-span-2">
            <label className="label">Course Description</label>
            <textarea
              rows={3}
              className="input-field resize-none"
              placeholder="Describe what students will learn in this course…"
              value={description}
              onChange={e => setDescription(e.target.value)}
            />
          </div>

          {/* Thumbnail color picker */}
          <div className="sm:col-span-2">
            <label className="label">Thumbnail Color Theme</label>
            <div className="flex gap-2 flex-wrap">
              {GRADIENTS.map(([g1, g2]) => (
                <button
                  key={g1}
                  type="button"
                  onClick={() => setGradient([g1, g2])}
                  className={`w-10 h-10 rounded-lg transition-all ${
                    gradient[0] === g1 ? 'ring-2 ring-offset-2 ring-primary-600 scale-110' : 'hover:scale-105'
                  }`}
                  style={{ background: `linear-gradient(135deg, ${g1}, ${g2})` }}
                  title={`${g1} → ${g2}`}
                />
              ))}
            </div>
            {/* Preview */}
            <div
              className="mt-3 h-20 rounded-xl flex items-center justify-center"
              style={{ background: `linear-gradient(135deg, ${gradient[0]}, ${gradient[1]})` }}
            >
              <p className="text-white font-bold text-sm opacity-80">
                {title || 'Course Title Preview'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Lessons */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-bold text-gray-900 dark:text-slate-100 flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-primary-700 text-white text-xs flex items-center justify-center font-bold">2</span>
            Lessons / Modules
            <span className="text-sm font-normal text-gray-500 dark:text-slate-400">({lessons.length})</span>
          </h2>
          <button
            type="button"
            onClick={addLesson}
            className="btn-outline flex items-center gap-2 text-sm"
          >
            <PlusCircle className="w-4 h-4 text-primary-700 dark:text-primary-400" />
            Add Lesson
          </button>
        </div>

        {lessons.length === 0 && (
          <div className="card p-10 text-center border-2 border-dashed border-gray-200 dark:border-slate-700">
            <AlertCircle className="w-10 h-10 text-gray-300 dark:text-slate-600 mx-auto mb-3" />
            <p className="text-gray-500 dark:text-slate-400 font-medium">No lessons yet</p>
            <p className="text-sm text-gray-400 dark:text-slate-500 mt-1 mb-4">
              Click "Add Lesson" to start building your course content.
            </p>
            <button onClick={addLesson} className="btn-primary text-sm">
              Add First Lesson
            </button>
          </div>
        )}

        {lessons.map((lesson, idx) => (
          <LessonCard
            key={lesson.id}
            lesson={lesson}
            index={idx}
            total={lessons.length}
            onChange={l => updateLesson(idx, l)}
            onRemove={() => removeLesson(idx)}
            onMoveUp={() => moveLesson(idx, -1)}
            onMoveDown={() => moveLesson(idx, 1)}
          />
        ))}

        {lessons.length > 0 && (
          <button
            type="button"
            onClick={addLesson}
            className="w-full py-3 border-2 border-dashed border-gray-300 dark:border-slate-600 rounded-xl text-gray-500 dark:text-slate-400 hover:border-primary-400 hover:text-primary-700 dark:hover:text-primary-400 transition-colors text-sm font-medium flex items-center justify-center gap-2"
          >
            <PlusCircle className="w-4 h-4" />
            Add Another Lesson
          </button>
        )}
      </div>

      {/* Bottom action bar */}
      <div className="sticky bottom-0 bg-white dark:bg-slate-900 border-t border-gray-200 dark:border-slate-700 -mx-4 sm:-mx-6 px-4 sm:px-6 py-4 flex items-center justify-between gap-3">
        <button
          onClick={() => navigate('/trainer')}
          className="btn-outline text-sm"
        >
          Cancel
        </button>
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleSave('draft')}
            disabled={saving}
            className="btn-outline flex items-center gap-2 text-sm"
          >
            <Save className="w-4 h-4" />
            Save Draft
          </button>
          <button
            onClick={() => handleSave('published')}
            disabled={saving}
            className="btn-primary flex items-center gap-2 text-sm"
          >
            <Globe className="w-4 h-4" />
            {isEdit ? 'Update & Publish' : 'Publish Course'}
          </button>
        </div>
      </div>
    </div>
  )
}
