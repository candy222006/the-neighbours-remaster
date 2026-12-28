export type LearningQuestion = {
  id: string;
  prompt: string;
  options: string[];
  answerIndex: number;
  explanation: string;
};

export type LearningLesson = {
  id: string;
  title: string;
  duration: string;
  content: string[];
  questions: LearningQuestion[];
};

export type LearningCourse = {
  id: string;
  title: string;
  category: string;
  level: string;
  description: string;
  lessons: LearningLesson[];
};

const DIGITAL_CONFIDENCE: LearningCourse = {
  id: 'digital-confidence',
  title: 'Everyday Digital Confidence',
  category: 'DIGITAL LITERACY',
  level: 'BEGINNER',
  description: 'Practical habits for safer accounts, messages and everyday browsing.',
  lessons: [
    {
      id: 'strong-passphrases',
      title: 'Build a stronger passphrase',
      duration: '8 MIN',
      content: [
        'A passphrase is a longer way to protect an account. A sequence of unrelated words can be easier to remember and harder to guess than a short, predictable password.',
        'Use a different password for every important account. A password manager can help create and store unique passwords. Turn on multi-factor authentication when it is available, and never share a one-time code with someone who contacts you unexpectedly.'
      ],
      questions: [
        { id: 'unique-passwords', prompt: 'What is the safest habit for passwords?', options: ['Reuse one memorable password everywhere', 'Use a unique password for each account', 'Add the current year to every password'], answerIndex: 1, explanation: 'Unique passwords help stop one exposed account from unlocking your other accounts.' },
        { id: 'verification-code', prompt: 'Someone calls and asks you to read out a login code. What should you do?', options: ['Share it if they know your name', 'Share only half of it', 'Do not share it; end the call and contact the service yourself'], answerIndex: 2, explanation: 'One-time codes are meant for you. A genuine service should not ask you to disclose them to a caller.' }
      ]
    },
    {
      id: 'spot-suspicious-messages',
      title: 'Spot suspicious messages',
      duration: '9 MIN',
      content: [
        'A message can look convincing and still be fraudulent. Unexpected urgency, threats, prizes you did not enter for, unusual payment requests and links to unfamiliar domains are reasons to pause.',
        'Do not use the link or phone number in a suspicious message. Open the official app or type the known website address yourself, then check whether the request is real. You can also contact the organisation using details from a trusted source.'
      ],
      questions: [
        { id: 'urgent-link', prompt: 'A delivery message says your parcel will be destroyed unless you pay through an unfamiliar link in ten minutes. What is the best next step?', options: ['Pause and check through the delivery company’s official app or website', 'Pay immediately to avoid losing the parcel', 'Forward the link to friends to see if it works'], answerIndex: 0, explanation: 'Urgency and unfamiliar payment links are warning signs. Verify through a channel you find independently.' },
        { id: 'unexpected-prize', prompt: 'You receive a message saying you won a prize you never entered. What should you assume?', options: ['It is genuine if it uses a company logo', 'It needs independent verification and may be a scam', 'You should send your bank details to claim it'], answerIndex: 1, explanation: 'Logos and familiar names can be copied. Never provide sensitive information to claim an unexpected prize.' }
      ]
    },
    {
      id: 'privacy-and-permissions',
      title: 'Keep control of your privacy',
      duration: '7 MIN',
      content: [
        'Apps request permissions for different reasons, but not every request is necessary. A photo editor may need access to selected pictures; it usually has no reason to use your microphone all the time.',
        'Review permissions in your device settings. Prefer granting access only when needed, choose limited photo access when available, and remove permissions from apps you no longer use. Think before posting information that reveals your address, routine or other private details.'
      ],
      questions: [
        { id: 'least-privilege', prompt: 'A simple calculator asks for microphone and contacts access. What is a sensible response?', options: ['Allow everything because the app asks', 'Deny permissions that are not needed for its function', 'Share contacts but not the microphone'], answerIndex: 1, explanation: 'Only grant permissions that make sense for the feature you are using.' },
        { id: 'public-post', prompt: 'Which detail is best kept out of a public post?', options: ['A photo of a sunset', 'A favourite book title', 'Your home address and the hours you are away'], answerIndex: 2, explanation: 'Publicly sharing your address and routine can create avoidable privacy and safety risks.' }
      ]
    }
  ]
};

const PHOTOGRAPHY_FOUNDATIONS: LearningCourse = {
  id: 'photography-foundations',
  title: 'Photography Foundations',
  category: 'CREATIVE SKILLS',
  level: 'BEGINNER',
  description: 'Learn how light, exposure and composition shape a photograph.',
  lessons: [
    {
      id: 'exposure-basics',
      title: 'Understand exposure',
      duration: '8 MIN',
      content: [
        'Exposure describes how much light reaches the camera sensor. A photograph can look too bright, too dark or balanced depending on the light and the camera settings.',
        'The exposure triangle describes three controls: aperture, shutter speed and ISO. Aperture affects the lens opening and depth of field; shutter speed affects how motion is recorded; ISO affects the sensor signal and visible image noise. Changing one setting may require adjusting another.'
      ],
      questions: [
        { id: 'shutter-motion', prompt: 'Which setting most directly controls how long motion is recorded?', options: ['Shutter speed', 'White balance', 'Image format'], answerIndex: 0, explanation: 'Shutter speed controls the time the sensor records light, so it strongly affects motion blur.' },
        { id: 'iso-noise', prompt: 'What can happen when ISO is raised substantially in low light?', options: ['The lens becomes wider', 'Image noise may become more visible', 'The subject stops moving'], answerIndex: 1, explanation: 'Higher ISO can brighten the image, but it can also make noise more visible.' }
      ]
    },
    {
      id: 'frame-composition',
      title: 'Compose with intention',
      duration: '7 MIN',
      content: [
        'Composition is the arrangement of elements inside the frame. Before taking a photograph, notice the subject, the background, the edges of the frame and where the viewer’s eye is likely to travel.',
        'The rule of thirds is a useful starting point: imagine a grid of nine equal rectangles and try placing important elements near the lines or intersections. It is a guide, not a rule. Symmetry, negative space and a simple background can be just as effective.'
      ],
      questions: [
        { id: 'background', prompt: 'Why should you check the background before taking a portrait?', options: ['It changes the camera battery', 'It can distract from or compete with the subject', 'It guarantees a brighter exposure'], answerIndex: 1, explanation: 'A clean or intentional background helps the subject read clearly.' },
        { id: 'thirds-grid', prompt: 'What does the rule of thirds suggest?', options: ['Place every subject exactly in the centre', 'Divide the frame into nine equal sections and consider the grid lines', 'Always use a wide-angle lens'], answerIndex: 1, explanation: 'The grid is a composition aid that can help balance the frame.' }
      ]
    }
  ]
};

export const LEARNING_COURSES: LearningCourse[] = [DIGITAL_CONFIDENCE, PHOTOGRAPHY_FOUNDATIONS];

export function getLearningCourse(courseId: string): LearningCourse | undefined {
  return LEARNING_COURSES.find(course => course.id === courseId);
}

export function getLearningLesson(lessonId: string): { course: LearningCourse; lesson: LearningLesson } | undefined {
  for (const course of LEARNING_COURSES) {
    const lesson = course.lessons.find(item => item.id === lessonId);
    if (lesson) return { course, lesson };
  }
  return undefined;
}

export function getLearningCourseProgress(courseId: string, completedLessonIds: string[]): { completed: number; total: number; percentage: number; finished: boolean } | undefined {
  const course = getLearningCourse(courseId);
  if (!course) return undefined;
  const completed = course.lessons.filter(lesson => completedLessonIds.includes(lesson.id)).length;
  const total = course.lessons.length;
  return { completed, total, percentage: Math.round((completed / total) * 100), finished: completed === total };
}

export function evaluateLearningQuiz(lessonId: string, answers: number[]): { correct: number; total: number; passed: boolean; feedback: { questionId: string; correct: boolean; explanation: string }[] } | undefined {
  const found = getLearningLesson(lessonId);
  if (!found) return undefined;
  const feedback = found.lesson.questions.map((question, index) => ({
    questionId: question.id,
    correct: answers[index] === question.answerIndex,
    explanation: question.explanation
  }));
  const correct = feedback.filter(item => item.correct).length;
  return { correct, total: feedback.length, passed: correct === feedback.length, feedback };
}

const LEARNING_LESSON_IDS = new Set(LEARNING_COURSES.flatMap(course => course.lessons.map(lesson => lesson.id)));
const LEARNING_COURSE_IDS = new Set(LEARNING_COURSES.map(course => course.id));

/** Preserve known course progress when older save flags are trimmed. */
export function retainLearningProgressFlags(rawFlags: readonly string[], selectedFlags: readonly string[]): string[] {
  const retained = new Set(selectedFlags);
  for (const flag of rawFlags) {
    if (flag.startsWith('learning-lesson-complete:') && LEARNING_LESSON_IDS.has(flag.slice('learning-lesson-complete:'.length))) retained.add(flag);
    if (flag.startsWith('learning-course-complete:') && LEARNING_COURSE_IDS.has(flag.slice('learning-course-complete:'.length))) retained.add(flag);
  }
  return [...retained];
}
