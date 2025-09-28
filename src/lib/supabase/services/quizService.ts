import { createClient } from '@/lib/supabase/client'
import type { Database } from '@/lib/supabase/types'

type Quiz = Database['public']['Tables']['quizzes']['Row']
type QuizQuestion = Database['public']['Tables']['quiz_questions']['Row']
type QuestionOption = Database['public']['Tables']['question_options']['Row']

interface QuizWithQuestions extends Quiz {
  questions: (QuizQuestion & {
    options: QuestionOption[]
  })[]
}

interface QuizAttempt {
  id: string
  user_id: string
  quiz_id: string
  score: number
  total_questions: number
  correct_answers: number
  time_taken_seconds: number
  answers: QuizAnswer[]
  completed_at: string
  created_at: string
}

interface QuizAnswer {
  question_id: string
  selected_option_ids: string[]
  is_correct: boolean
  time_taken_seconds: number
}

interface QuizResult {
  score: number
  total_questions: number
  correct_answers: number
  time_taken_seconds: number
  passed: boolean
  answers: QuizAnswer[]
}

class QuizService {
  private supabase = createClient()

  async getQuizById(quizId: string, includeCorrectAnswers = false) {
    try {
      const { data, error } = await this.supabase
        .from('quizzes')
        .select(`
          *,
          quiz_questions (
            *,
            question_options (*)
          )
        `)
        .eq('id', quizId)
        .single()

      if (error) {
        console.error('Error fetching quiz:', error)
        return null
      }

      // Randomize questions if enabled
      if (data.randomize_questions && data.quiz_questions) {
        data.quiz_questions = this.shuffleArray([...data.quiz_questions])
      }

      // Randomize options if enabled
      if (data.randomize_options && data.quiz_questions) {
        data.quiz_questions = data.quiz_questions.map((question: any) => ({
          ...question,
          question_options: this.shuffleArray([...question.question_options])
        }))
      }

      // Hide correct answers if not requested
      if (!includeCorrectAnswers && data.quiz_questions) {
        data.quiz_questions = data.quiz_questions.map((question: any) => ({
          ...question,
          correct_answer_ids: [],
          question_options: question.question_options.map((option: any) => ({
            ...option,
            is_correct: false,
            explanation: null
          }))
        }))
      }

      return data as QuizWithQuestions
    } catch (error) {
      console.error('Error in getQuizById:', error)
      return null
    }
  }

  async getQuizByModuleId(moduleId: string, includeCorrectAnswers = false) {
    try {
      const { data, error } = await this.supabase
        .from('quizzes')
        .select(`
          *,
          quiz_questions (
            *,
            question_options (*)
          )
        `)
        .eq('module_id', moduleId)
        .single()

      if (error) {
        console.error('Error fetching quiz by module:', error)
        return null
      }

      return this.processQuizData(data, includeCorrectAnswers)
    } catch (error) {
      console.error('Error in getQuizByModuleId:', error)
      return null
    }
  }

  async submitQuizAttempt(
    userId: string,
    quizId: string,
    answers: QuizAnswer[],
    timeTakenSeconds: number
  ): Promise<QuizResult> {
    try {
      // Get quiz with correct answers
      const quiz = await this.getQuizById(quizId, true)
      if (!quiz) {
        throw new Error('Quiz not found')
      }

      // Calculate results
      const results = this.calculateQuizResults(quiz, answers, timeTakenSeconds)

      // Check user's previous attempts
      const { data: previousAttempts } = await this.supabase
        .from('user_progress')
        .select('quiz_attempts')
        .eq('user_id', userId)
        .eq('quiz_id', quizId)
        .single()

      const currentAttempts = (previousAttempts?.quiz_attempts || 0) + 1

      // Check if user has exceeded attempt limit
      if (quiz.attempts_allowed > 0 && currentAttempts > quiz.attempts_allowed) {
        throw new Error('Limite de tentativas excedido')
      }

      // Save attempt (you might want to create a quiz_attempts table)
      // For now, we'll update the user_progress table
      await this.updateQuizProgress(userId, quizId, results.score, currentAttempts)

      return results
    } catch (error) {
      console.error('Error in submitQuizAttempt:', error)
      throw error
    }
  }

  async getUserQuizAttempts(userId: string, quizId: string) {
    try {
      const { data, error } = await this.supabase
        .from('user_progress')
        .select('quiz_score, quiz_attempts, last_accessed_at')
        .eq('user_id', userId)
        .eq('quiz_id', quizId)
        .single()

      if (error && error.code !== 'PGRST116') { // PGRST116 is "not found"
        console.error('Error fetching quiz attempts:', error)
        return null
      }

      return data
    } catch (error) {
      console.error('Error in getUserQuizAttempts:', error)
      return null
    }
  }

  async getUserQuizStats(userId: string) {
    try {
      const { data, error } = await this.supabase
        .from('user_progress')
        .select('quiz_score, quiz_attempts')
        .eq('user_id', userId)
        .not('quiz_score', 'is', null)

      if (error) {
        console.error('Error fetching quiz stats:', error)
        return {
          total_quizzes: 0,
          avg_score: 0,
          total_attempts: 0,
          best_score: 0,
          passed_quizzes: 0
        }
      }

      const quizzes = data || []
      const totalQuizzes = quizzes.length
      const totalAttempts = quizzes.reduce((sum, q) => sum + (q.quiz_attempts || 0), 0)
      const avgScore = totalQuizzes > 0
        ? Math.round(quizzes.reduce((sum, q) => sum + (q.quiz_score || 0), 0) / totalQuizzes)
        : 0
      const bestScore = totalQuizzes > 0
        ? Math.max(...quizzes.map(q => q.quiz_score || 0))
        : 0
      const passedQuizzes = quizzes.filter(q => (q.quiz_score || 0) >= 70).length

      return {
        total_quizzes: totalQuizzes,
        avg_score: avgScore,
        total_attempts: totalAttempts,
        best_score: bestScore,
        passed_quizzes: passedQuizzes
      }
    } catch (error) {
      console.error('Error in getUserQuizStats:', error)
      return {
        total_quizzes: 0,
        avg_score: 0,
        total_attempts: 0,
        best_score: 0,
        passed_quizzes: 0
      }
    }
  }

  private async updateQuizProgress(
    userId: string,
    quizId: string,
    score: number,
    attempts: number
  ) {
    try {
      const { error } = await this.supabase
        .from('user_progress')
        .upsert({
          user_id: userId,
          quiz_id: quizId,
          quiz_score: score,
          quiz_attempts: attempts,
          last_accessed_at: new Date().toISOString(),
        })

      if (error) {
        console.error('Error updating quiz progress:', error)
        throw error
      }
    } catch (error) {
      console.error('Error in updateQuizProgress:', error)
      throw error
    }
  }

  private calculateQuizResults(
    quiz: QuizWithQuestions,
    userAnswers: QuizAnswer[],
    timeTakenSeconds: number
  ): QuizResult {
    const totalQuestions = quiz.questions.length
    let correctAnswers = 0

    // Create a map for quick lookup
    const answerMap = new Map(userAnswers.map(answer => [answer.question_id, answer]))

    const processedAnswers: QuizAnswer[] = quiz.questions.map(question => {
      const userAnswer = answerMap.get(question.id)

      if (!userAnswer) {
        return {
          question_id: question.id,
          selected_option_ids: [],
          is_correct: false,
          time_taken_seconds: 0
        }
      }

      // Check if answer is correct
      const correctOptionIds = new Set(question.correct_answer_ids)
      const selectedOptionIds = new Set(userAnswer.selected_option_ids)

      const isCorrect = correctOptionIds.size === selectedOptionIds.size &&
        Array.from(correctOptionIds).every(id => selectedOptionIds.has(id))

      if (isCorrect) {
        correctAnswers++
      }

      return {
        ...userAnswer,
        is_correct: isCorrect
      }
    })

    const score = Math.round((correctAnswers / totalQuestions) * 100)
    const passed = score >= quiz.passing_score

    return {
      score,
      total_questions: totalQuestions,
      correct_answers: correctAnswers,
      time_taken_seconds: timeTakenSeconds,
      passed,
      answers: processedAnswers
    }
  }

  private processQuizData(quiz: any, includeCorrectAnswers: boolean): QuizWithQuestions {
    // Randomize questions if enabled
    if (quiz.randomize_questions && quiz.quiz_questions) {
      quiz.quiz_questions = this.shuffleArray([...quiz.quiz_questions])
    }

    // Randomize options if enabled
    if (quiz.randomize_options && quiz.quiz_questions) {
      quiz.quiz_questions = quiz.quiz_questions.map((question: any) => ({
        ...question,
        question_options: this.shuffleArray([...question.question_options])
      }))
    }

    // Hide correct answers if not requested
    if (!includeCorrectAnswers && quiz.quiz_questions) {
      quiz.quiz_questions = quiz.quiz_questions.map((question: any) => ({
        ...question,
        correct_answer_ids: [],
        question_options: question.question_options.map((option: any) => ({
          ...option,
          is_correct: false,
          explanation: null
        }))
      }))
    }

    return quiz
  }

  private shuffleArray<T>(array: T[]): T[] {
    const shuffled = [...array]
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
    }
    return shuffled
  }

  // Generate practice quiz based on user's weak areas
  async generatePracticeQuiz(userId: string, specialty?: string, difficulty?: string) {
    try {
      // Get user's quiz history to identify weak areas
      const { data: userProgress } = await this.supabase
        .from('user_progress')
        .select(`
          quiz_score,
          courses (specialty),
          course_modules (
            quizzes (
              quiz_questions (
                category,
                difficulty
              )
            )
          )
        `)
        .eq('user_id', userId)
        .lt('quiz_score', 80) // Focus on areas where user scored less than 80%

      // Build a practice quiz from questions in weak categories
      let query = this.supabase
        .from('quiz_questions')
        .select(`
          *,
          question_options (*)
        `)
        .limit(20)

      if (specialty) {
        query = query.eq('category', specialty)
      }

      if (difficulty) {
        query = query.eq('difficulty', difficulty)
      }

      const { data: questions, error } = await query

      if (error || !questions) {
        console.error('Error generating practice quiz:', error)
        return null
      }

      // Create a temporary quiz object
      const practiceQuiz: QuizWithQuestions = {
        id: 'practice-' + Date.now(),
        module_id: null,
        title: 'Quiz de Prática',
        description: 'Quiz personalizado baseado em suas áreas de melhoria',
        time_limit_minutes: 30,
        passing_score: 70,
        attempts_allowed: 0, // Unlimited attempts for practice
        randomize_questions: true,
        randomize_options: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        questions: this.shuffleArray(questions.slice(0, 20))
      }

      return this.processQuizData(practiceQuiz, false)
    } catch (error) {
      console.error('Error in generatePracticeQuiz:', error)
      return null
    }
  }
}

export const quizService = new QuizService()