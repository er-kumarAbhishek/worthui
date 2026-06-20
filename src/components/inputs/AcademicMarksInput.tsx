import type { AcademicMarks } from '../../types'
import ScrollWheel from './ScrollWheel'

interface AcademicMarksInputProps {
  value: AcademicMarks
  education: string
  onChange: (v: AcademicMarks) => void
}

export default function AcademicMarksInput({ value, education, onChange }: AcademicMarksInputProps) {
  const isHighSchool = education === 'high-school'
  
  const options = Array.from({ length: 100 - 35 + 1 }, (_, i) => ({
    label: `${i + 35}%`,
    value: i + 35
  }))

  const handleChange = (field: keyof AcademicMarks, val: number) => {
    onChange({ ...value, [field]: val })
  }

  return (
    <div className="space-y-4">
      <p className="text-xs text-slate-400 dark:text-slate-500 bg-slate-50 dark:bg-white/5 rounded-xl px-4 py-2.5 border border-slate-100 dark:border-white/8">
        💡 Scroll to select your marks. Default is 75%.
      </p>

      <div className="flex gap-2">
        <div className="flex-1 flex flex-col gap-2">
          <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase text-center">10th</label>
          <ScrollWheel 
            options={options} 
            value={value.tenth ?? 75} 
            onChange={(v) => handleChange('tenth', Number(v))} 
            width="w-full"
          />
        </div>
        
        <div className="flex-1 flex flex-col gap-2">
          <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase text-center">12th</label>
          <ScrollWheel 
            options={options} 
            value={value.twelfth ?? 75} 
            onChange={(v) => handleChange('twelfth', Number(v))} 
            width="w-full"
          />
        </div>

        {!isHighSchool && (
          <div className="flex-1 flex flex-col gap-2">
            <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase text-center">Degree</label>
            <ScrollWheel 
              options={options} 
              value={value.highest ?? 75} 
              onChange={(v) => handleChange('highest', Number(v))} 
              width="w-full"
            />
          </div>
        )}
      </div>
    </div>
  )
}