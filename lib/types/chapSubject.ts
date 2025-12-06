export interface Chapter {
  id: number
  name: string
  subjectId: number
}
export interface Subject {
  id: number
  name: string
  chapters?: Chapter[]
}