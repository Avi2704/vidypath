import { useQuery } from '@tanstack/react-query'
import { supabase } from '../lib/supabaseClient'

const MOCK_CHAPTERS = {
  '1': [ // Maths
    { id: 'm1', subject_id: '1', order_index: 1, title: 'Real Numbers', estimated_minutes: 45, difficulty_level: 2, video_url: 'https://www.youtube.com/embed/3jM7hZ-mAt8', key_concepts: ['Euclids Division Lemma', 'Fundamental Theorem of Arithmetic'], ncert_solutions: [{ question: 'What are real numbers?', solution: 'Real numbers include all rational and irrational numbers.' }] },
    { id: 'm2', subject_id: '1', order_index: 2, title: 'Polynomials', estimated_minutes: 60, difficulty_level: 3, video_url: 'https://www.youtube.com/embed/z6h_9L_ZzAg', key_concepts: ['Geometrical Meaning of Zeroes', 'Relationship between Zeroes and Coefficients'], ncert_solutions: [] },
    { id: 'm3', subject_id: '1', order_index: 3, title: 'Pair of Linear Equations', estimated_minutes: 90, difficulty_level: 4, video_url: 'https://www.youtube.com/embed/7mH_mvDe8sk', key_concepts: ['Substitution Method', 'Elimination Method'], ncert_solutions: [] },
  ],
  '2': [ // Science
    { id: 's1', subject_id: '2', order_index: 1, title: 'Chemical Reactions', estimated_minutes: 50, difficulty_level: 3, video_url: 'https://www.youtube.com/embed/g-biRLTEJTo', key_concepts: ['Balanced Chemical Equations', 'Types of Chemical Reactions'], ncert_solutions: [] },
    { id: 's2', subject_id: '2', order_index: 2, title: 'Life Processes', estimated_minutes: 75, difficulty_level: 4, video_url: 'https://www.youtube.com/embed/8yid-Z-ZpxY', key_concepts: ['Nutrition', 'Respiration', 'Transportation'], ncert_solutions: [] },
  ],
  '3': [ // English
    { id: 'e1', subject_id: '3', order_index: 1, title: 'A Letter to God', estimated_minutes: 30, difficulty_level: 1, video_url: 'https://www.youtube.com/embed/gz_Z_CcAbto', key_concepts: ['Faith', 'Humanity'], ncert_solutions: [] },
  ]
}

export function useChapters(subjectId) {
  return useQuery({
    queryKey: ['chapters', subjectId],
    queryFn: async () => {
      try {
        const { data, error } = await supabase
          .from('chapters')
          .select('*')
          .eq('subject_id', subjectId)
          .order('order_index', { ascending: true })

        if (error || !data || data.length === 0) throw new Error('No data')
        return data
      } catch (err) {
        return MOCK_CHAPTERS[subjectId] || [];
      }
    },
    initialData: MOCK_CHAPTERS[subjectId] || [],
    enabled: !!subjectId,
  })
}

export function useChapter(id) {
  return useQuery({
    queryKey: ['chapter', id],
    queryFn: async () => {
      try {
        const { data, error } = await supabase
          .from('chapters')
          .select('*')
          .eq('id', id)
          .single()

        if (error || !data) throw new Error('Not found')
        return data
      } catch (err) {
        // Find in mock data
        let found = null;
        Object.values(MOCK_CHAPTERS).forEach(list => {
          const c = list.find(item => item.id === id);
          if (c) found = c;
        });
        return found || MOCK_CHAPTERS['1'][0];
      }
    },
    enabled: !!id,
  })
}
