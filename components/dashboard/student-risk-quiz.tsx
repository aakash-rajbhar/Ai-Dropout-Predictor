"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// Form fields matching model input
const defaultForm = {
  institution_type: "school",
  age: 16,
  gender: "male",
  grade_level: "class_6",
  average_gpa: 7.5,
  attendance_rate: 90.0,
  previous_year_failures: 0,
  family_income_bracket: "middle",
  parents_education_level: "secondary",
  has_internet_at_home: "yes",
  hours_studied_per_week: 15.0,
  works_part_time: "no",
  parental_support_score: 4,
  fee_payment_delay_months: 0,
};

// StudentRiskQuiz: Predicts dropout risk using backend model
export function StudentRiskQuiz({
  onResult,
}: {
  onResult: (risk: { level: string; color: string }) => void;
}) {
  const [form, setForm] = useState({ ...defaultForm });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "number" ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Prediction failed");
      const data = await res.json();
      let color = "#888";
      if (data.risk_level?.toLowerCase() === "high") color = "#ef4444";
      else if (
        data.risk_level?.toLowerCase() === "moderate" ||
        data.risk_level?.toLowerCase() === "medium"
      )
        color = "#f59e0b";
      else if (data.risk_level?.toLowerCase() === "low") color = "#10b981";
      onResult({ level: data.risk_level, color });
    } catch (err: any) {
      setError(err.message || "Prediction failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Card className="container mx-auto mt-6">
      <CardHeader>
        <CardTitle>Student Dropout Risk Prediction</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex flex-wrap gap-4">
            <div>
              <Label>Institution Type</Label>
              <select name="institution_type" value={form.institution_type} onChange={handleChange} required>
                <option value="school">School</option>
                <option value="college">College</option>
              </select>
            </div>
            <div>
              <Label>Age</Label>
              <Input type="number" name="age" min={12} max={30} value={form.age} onChange={handleChange} required />
            </div>
            <div>
              <Label>Gender</Label>
              <select name="gender" value={form.gender} onChange={handleChange} required>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <Label>Grade/Year Level</Label>
              <select name="grade_level" value={form.grade_level} onChange={handleChange} required>
                <option value="class_6">Class 6</option>
                <option value="class_7">Class 7</option>
                <option value="class_8">Class 8</option>
                <option value="class_9">Class 9</option>
                <option value="class_10">Class 10</option>
                <option value="class_11">Class 11</option>
                <option value="class_12">Class 12</option>
                <option value="year_1">Year 1</option>
                <option value="year_2">Year 2</option>
                <option value="year_3">Year 3</option>
                <option value="year_4">Year 4</option>
                <option value="year_5">Year 5</option>
              </select>
            </div>
            <div>
              <Label>Average GPA (0-10)</Label>
              <Input type="number" name="average_gpa" min={0} max={10} step={0.1} value={form.average_gpa} onChange={handleChange} required />
            </div>
            <div>
              <Label>Attendance Rate (%)</Label>
              <Input type="number" name="attendance_rate" min={0} max={100} step={0.1} value={form.attendance_rate} onChange={handleChange} required />
            </div>
            <div>
              <Label>Previous Year Failures</Label>
              <Input type="number" name="previous_year_failures" min={0} max={5} value={form.previous_year_failures} onChange={handleChange} required />
            </div>
            <div>
              <Label>Family Income Bracket</Label>
              <select name="family_income_bracket" value={form.family_income_bracket} onChange={handleChange} required>
                <option value="low">Low</option>
                <option value="lower_middle">Lower Middle</option>
                <option value="middle">Middle</option>
                <option value="upper_middle">Upper Middle</option>
              </select>
            </div>
            <div>
              <Label>Parents' Education Level</Label>
              <select name="parents_education_level" value={form.parents_education_level} onChange={handleChange} required>
                <option value="none">None</option>
                <option value="primary">Primary</option>
                <option value="secondary">Secondary</option>
                <option value="graduate">Graduate</option>
                <option value="postgraduate">Postgraduate</option>
              </select>
            </div>
            <div>
              <Label>Has Internet at Home?</Label>
              <select name="has_internet_at_home" value={form.has_internet_at_home} onChange={handleChange} required>
                <option value="yes">Yes</option>
                <option value="no">No</option>
              </select>
            </div>
            <div>
              <Label>Hours Studied per Week</Label>
              <Input type="number" name="hours_studied_per_week" min={0} max={40} step={0.5} value={form.hours_studied_per_week} onChange={handleChange} required />
            </div>
            <div>
              <Label>Works Part-Time?</Label>
              <select name="works_part_time" value={form.works_part_time} onChange={handleChange} required>
                <option value="yes">Yes</option>
                <option value="no">No</option>
              </select>
            </div>
            <div>
              <Label>Parental Support Score (1-5)</Label>
              <Input type="number" name="parental_support_score" min={1} max={5} value={form.parental_support_score} onChange={handleChange} required />
            </div>
            <div>
              <Label>Fee Payment Delay (Months)</Label>
              <Input type="number" name="fee_payment_delay_months" min={0} max={12} value={form.fee_payment_delay_months} onChange={handleChange} required />
            </div>
          </div>
          {error && <div className="text-red-600 text-sm">{error}</div>}
          <Button type="submit" className="w-full" disabled={submitting}>
            {submitting ? "Analyzing..." : "Predict Dropout Risk"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
