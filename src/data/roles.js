export const roles = [
  {
    id: 'software-engineer',
    title: 'Software Engineer',
    description: 'Builds and maintains software applications.',
    icon: '💻',
    salary: '$80k - $150k',
    topics: [
      {
        title: 'Computer Science Fundamentals',
        content: 'Data Structures, Algorithms, Networking, OS.',
        resources: [
          { title: 'CS50 Introduction to Computer Science', url: 'https://pll.harvard.edu/course/cs50-introduction-computer-science' },
          { title: 'GeeksforGeeks', url: 'https://www.geeksforgeeks.org/' }
        ]
      },
      {
        title: 'Programming Languages',
        content: 'Proficiency in at least one: Python, Java, C++, JavaScript.',
        resources: []
      },
      {
        title: 'Tools & Version Control',
        content: 'Git, GitHub, IDEs, Debugging.',
        resources: []
      }
    ]
  },
  {
    id: 'data-scientist',
    title: 'Data Scientist',
    description: 'Analyzes complex data to help organizations make better decisions.',
    icon: '📊',
    salary: '$90k - $160k',
    topics: [
      {
        title: 'Mathematics & Statistics',
        content: 'Linear Algebra, Calculus, Probability.',
        resources: []
      },
      {
        title: 'Machine Learning',
        content: 'Supervised/Unsupervised Learning, Neural Networks.',
        resources: []
      }
    ]
  },
  {
    id: 'devops-engineer',
    title: 'DevOps Engineer',
    description: 'Bridges the gap between development and operations.',
    icon: '🚀',
    salary: '$95k - $165k',
    topics: [
      {
        title: 'CI/CD',
        content: 'Jenkins, GitHub Actions, GitLab CI.',
        resources: []
      },
      {
        title: 'Cloud Computing',
        content: 'AWS, Azure, Google Cloud Platform.',
        resources: []
      }
    ]
  },
  {
    id: 'ui-ux-designer',
    title: 'UI/UX Designer',
    description: 'Designs the look and feel of software products.',
    icon: '🎨',
    salary: '$75k - $130k',
    topics: [
      {
        title: 'Design Principles',
        content: 'Color Theory, Typography, Layout.',
        resources: []
      },
      {
        title: 'Prototyping',
        content: 'Figma, Adobe XD, Sketch.',
        resources: []
      }
    ]
  },
  {
    id: 'cyber-security',
    title: 'Cyber Security Analyst',
    description: 'Protects computer systems and networks from threats.',
    icon: '🔒',
    salary: '$85k - $145k',
    topics: [
      {
        title: 'Network Security',
        content: 'Firewalls, VPNs, IDS/IPS.',
        resources: []
      },
      {
        title: 'Ethical Hacking',
        content: 'Penetration Testing, Vulnerability Assessment.',
        resources: []
      }
    ]
  }
];
