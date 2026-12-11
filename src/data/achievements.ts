export interface Achievement {
  title: string;
  description: string;
  year?: string;
}

export const achievements: Achievement[] = [
  {
    title: 'Best Paper - SENAMIKA 2024',
    description:
      'Compared two methods for classifying rainfall to inform flood-risk assessment in Jakarta.',
    year: '2024',
  },
  {
    title: 'Best Presenter - SENAMIKA 2024',
    description:
      'Presented the Jakarta flood-risk study at a national computer science seminar.',
    year: '2024',
  },
  {
    title: 'GPA 3.87 - Informatics',
    description:
      'Graduated in Informatics from the Faculty of Computer Science at UPN “Veteran” Jakarta.',
    year: '2025',
  },
];
