# Contributing to DevSync

Thank you for your interest in contributing to DevSync! This document provides guidelines for contributing to the project.

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Git
- MongoDB Atlas account
- GitHub account

### Development Setup

1. **Fork and Clone**
   ```bash
   git clone https://github.com/your-username/DevSync-Developer-Workflow-Dashboard.git
   cd DevSync-Developer-Workflow-Dashboard
   ```

2. **Install Dependencies**
   ```bash
   # Backend
   cd backend
   npm install
   
   # Frontend
   cd ../frontend
   npm install
   ```

3. **Environment Setup**
   ```bash
   # Backend
   cp backend/env-template backend/.env
   # Edit backend/.env with your credentials
   
   # Frontend
   cp frontend/env-template frontend/.env
   # Edit frontend/.env with your API URL
   ```

## 🎯 How to Contribute

### 1. Choose an Issue
- Look for issues labeled `good first issue` or `help wanted`
- Comment on the issue to let others know you're working on it
- Ask questions if you need clarification

### 2. Create a Branch
```bash
git checkout -b feature/your-feature-name
# or
git checkout -b fix/your-bug-fix
```

### 3. Make Changes
- Write clean, readable code
- Follow the existing code style
- Add comments for complex logic
- Test your changes thoroughly

### 4. Commit Changes
```bash
git add .
git commit -m "feat: add new feature description"
# or
git commit -m "fix: resolve issue with authentication"
```

### 5. Push and Create PR
```bash
git push origin feature/your-feature-name
```
Then create a Pull Request on GitHub.

## 📝 Code Style Guidelines

### JavaScript/React
- Use functional components with hooks
- Use meaningful variable and function names
- Add PropTypes or TypeScript for type safety
- Follow ESLint rules

### CSS/Styling
- Use TailwindCSS utility classes
- Follow the existing design system
- Ensure responsive design
- Test dark/light mode compatibility

### Git Commit Messages
Use conventional commit format:
- `feat:` for new features
- `fix:` for bug fixes
- `docs:` for documentation
- `style:` for formatting changes
- `refactor:` for code refactoring
- `test:` for adding tests
- `chore:` for maintenance tasks

## 🧪 Testing

### Frontend Testing
```bash
cd frontend
npm run test
```

### Backend Testing
```bash
cd backend
npm run test
```

### Manual Testing
- Test all user flows
- Verify responsive design
- Check dark/light mode
- Test error handling

## 📋 Pull Request Guidelines

### Before Submitting
- [ ] Code follows the style guidelines
- [ ] Self-review of your code
- [ ] Tests pass locally
- [ ] Documentation updated if needed
- [ ] No console errors or warnings

### PR Description
Include:
- What changes were made
- Why the changes were necessary
- How to test the changes
- Screenshots if UI changes
- Link to related issues

### Review Process
- Maintainers will review your PR
- Address feedback promptly
- Keep PRs focused and small
- Respond to review comments

## 🐛 Reporting Bugs

### Before Reporting
1. Check if the issue already exists
2. Try to reproduce the issue
3. Check browser console for errors
4. Test in different browsers

### Bug Report Template
```markdown
**Bug Description**
A clear description of what the bug is.

**Steps to Reproduce**
1. Go to '...'
2. Click on '....'
3. See error

**Expected Behavior**
What you expected to happen.

**Screenshots**
If applicable, add screenshots.

**Environment**
- OS: [e.g. Windows, macOS, Linux]
- Browser: [e.g. Chrome, Firefox, Safari]
- Version: [e.g. 1.0.0]

**Additional Context**
Any other context about the problem.
```

## 💡 Suggesting Features

### Before Suggesting
1. Check if the feature already exists
2. Consider if it fits the project's scope
3. Think about implementation complexity

### Feature Request Template
```markdown
**Feature Description**
A clear description of the feature you'd like to see.

**Problem Statement**
What problem does this feature solve?

**Proposed Solution**
How would you like this feature to work?

**Alternatives Considered**
Other solutions you've considered.

**Additional Context**
Any other context about the feature request.
```

## 🏷️ Issue Labels

- `bug`: Something isn't working
- `enhancement`: New feature or request
- `documentation`: Improvements to documentation
- `good first issue`: Good for newcomers
- `help wanted`: Extra attention is needed
- `question`: Further information is requested

## 📞 Getting Help

- **Discord**: Join our Discord server
- **GitHub Discussions**: Use GitHub Discussions for questions
- **Email**: Contact maintainers directly
- **Issues**: Create an issue for bugs or features

## 🎉 Recognition

Contributors will be:
- Listed in the README
- Mentioned in release notes
- Given credit in the project
- Invited to the contributors team

## 📜 Code of Conduct

### Our Pledge
We are committed to providing a welcoming and inspiring community for all.

### Our Standards
- Be respectful and inclusive
- Be constructive in feedback
- Be patient with newcomers
- Be collaborative

### Enforcement
Instances of abusive behavior may be reported to the project maintainers.

---

Thank you for contributing to DevSync! 🚀