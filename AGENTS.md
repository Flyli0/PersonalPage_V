# AGENTS.md

# Personal Portfolio & CV Website

## 1. Project Overview

This project is a personal portfolio website designed to present the owner's professional identity, skills, education, work experience, and completed projects.

The website combines a traditional CV with a modern, visually distinctive portfolio. It should provide an engaging user experience through Persona 5 - design, smooth animations, interactive elements, and responsive layouts.

## 2. Approved Website Sections

The website must contain the following eight main elements:

1. **Home Page** — Introduction, owner's name, professional title, and navigation.
2. **About Me** — Personal introduction and professional background.
3. **Skills Display** — Technical and soft skills organized into categories.
4. **Education** — Academic background, institutions, degrees, and relevant courses.
5. **Work Experience** — Employment history, internships, responsibilities, and achievements.
6. **Projects Portfolio** — Completed projects, descriptions, technologies, and external links.
7. **Contact Information** — Professional email and links to platforms such as GitHub and LinkedIn.
8. **Navigation** — Navigation between all website sections.

Do not introduce additional major website sections without explicit approval.

## 3. Functional Requirements

The implementation must satisfy these requirements:
- FR-01: The system shall display a landing page containing the website owner's name, professional title, profile introduction, and navigation menu.
- FR-02 The system shall provide an About Me section containing a personal introduction and professional background.
- FR-03: The system shall display the owner's technical and soft skills, organized into appropriate categories.
- FR-04: The system shall display educational background, including institutions, degrees, and relevant academic information.
- FR-05: The system shall display professional experience, internships, positions, responsibilities, and employment periods.
- FR-06: The system shall provide a portfolio section where visitors can view projects, descriptions, technologies used, and links to source code or live demonstrations.
- FR-08: The system shall display contact information, including email and links to professional platforms such as GitHub and LinkedIn.
- FR-09: The system shall allow visitors to navigate between website sections using an interactive navigation menu.
- FR-10: The system shall allow visitors to open external resources, including project repositories and professional profiles.
- FR-11: The system shall provide interactive visual elements, including hover effects, animated transitions, and interactive project cards.
- FR-12: The system shall allow visitors to switch between Russian, English, Kazakh, Chinese and Latin.



## 4. Non-Functional Requirements

### Responsiveness
- Support desktop, tablet, and mobile devices.
- Prevent horizontal scrolling at supported screen sizes.
- Ensure navigation and interactive elements remain usable on touch devices.

### Usability
- Keep navigation intuitive and predictable.
- Make important professional information easy to find.
- Avoid unnecessary visual complexity.
- Maintain readable typography and consistent spacing.

### Accessibility
- Use semantic HTML.
- Provide appropriate alternative text for meaningful images.
- Ensure keyboard accessibility.
- Maintain sufficient text and background contrast.
- Respect reduced-motion preferences.

### Privacy
- Publish only information necessary for professional presentation.
- Never expose private addresses, passwords, credentials, or sensitive personal documents.
- Do not collect visitor information unnecessarily.

### Security
- Use HTTPS in production.
- Never commit API keys, passwords, tokens, or other secrets.
- Validate and sanitize user input if forms are introduced.
- Keep dependencies updated.

### Performance
- Optimize images and other media assets.
- Avoid unnecessary JavaScript and oversized dependencies.
- Use efficient animations.
- Prevent layout shifts where possible.
- Optimize loading of fonts and external resources.

### Maintainability
- Use reusable components.
- Keep components focused on a single responsibility.
- Follow consistent naming conventions.
- Separate content, presentation, and application logic.
- Avoid duplicated code.

## 5. Technical Architecture and Development Guidelines

Follow the technologies and architectural conventions already established in the repository.
Technologies: 
    - Angular framework
    - Typescript
    - HTML
    - CSS
Before making changes:

1. Inspect the existing project structure.
2. Read the package configuration and existing documentation.
3. Identify the framework, libraries, and available scripts.
4. Understand existing components and styling conventions.
5. Reuse existing dependencies and patterns whenever possible.

Do not replace the existing framework or introduce a new architecture without explicit approval.

### Component Organization

Keep the implementation modular.

Recommended logical structure:

- Shared layout and navigation components.
- Individual components for the approved website sections.
- Reusable UI elements.
- Centralized styles and design tokens.
- Static portfolio content separated from presentation logic.

The exact directory structure should follow the existing project conventions.

## 6. Design Guidelines

The website should have a Persona 5 Royal style.

Design principles:

- Use a consistent color palette: Red, Black, White and Golden.
- Establish a clear typography hierarchy.
- Use deliberate spacing and alignment.
- Prefer subtle animations and transitions.
- Make interactive elements visually recognizable.
- Maintain consistency across all sections.
- Prioritize content readability over decorative effects.

Creative visual elements are encouraged, but they must not interfere with usability or accessibility.

Avoid:
- Excessive animations.
- Unnecessary decorative elements.
- Poor text contrast.
- Inconsistent button and link styles.
- Overly complicated navigation.
- Effects that make content difficult to read.

## 7. Content and Data Guidelines

All professional information must be accurate and verifiable.

- Do not invent education, qualifications, work experience, skills, or achievements.
- Do not fabricate projects or claim ownership of projects that belong to others.
- Use placeholders when actual information has not been provided.
- Keep project descriptions concise and informative.
- Include technologies actually used in each project.
- Ensure external links point to the correct destinations.
- Keep the downloadable CV consistent with the website content.

AI-generated text must be reviewed for factual accuracy, neutrality, inclusivity, and misleading claims before publication.

## 8. Security and Repository Guidelines

- Never hardcode secrets into source files.
- Do not commit `.env` files containing credentials.
- Follow the existing `.gitignore` configuration.
- Avoid unnecessary third-party scripts.
- Review new dependencies before adding them.
- Do not expose private information through source maps, logs, or public configuration.
- Do not introduce backend services or databases unless explicitly requested.

## 9. Testing Requirements

Before considering a task complete:

- Verify that the application builds successfully.
- Check that all navigation links work.
- Verify that all eight approved sections are accessible.
- Test the CV download.
- Check external links.
- Test responsive layouts on mobile, tablet, and desktop.
- Verify keyboard navigation and basic accessibility.
- Check for console errors.
- Verify that animations do not interfere with interaction.
- Test in supported modern browsers.

Run the existing linting, formatting, and test scripts when available.

Do not claim that tests passed unless they were actually executed.

## 10. Scope Limitations and Exclusions

The initial project version does not include:

- User registration or authentication.
- Administrative dashboard.
- Database integration.
- E-commerce functionality.
- Payment processing.
- Real-time messaging.
- Full blogging platform.
- Recruitment management system.
- Complex backend infrastructure.

Do not implement excluded functionality unless explicitly requested.

## 11. AI Agent Instructions

When working on this repository, follow these rules:

1. Understand the existing code before modifying it.
2. Make focused changes instead of rewriting unrelated parts.
3. Preserve existing functionality.
4. Follow the established framework and coding conventions.
5. Do not install dependencies without a clear technical reason.
6. Do not invent personal information or project details.
7. Do not introduce unapproved website sections.
8. Keep the design consistent with the established visual identity.
9. Consider responsiveness and accessibility in every UI change.
10. Explain significant architectural or implementation decisions.
11. Run relevant tests and report their actual results.
12. Ask for clarification when a requirement is ambiguous or requires missing personal information.

## 12. Definition of Done

A task is considered complete when:

- The requested functionality is implemented.
- Existing functionality remains intact.
- The implementation follows project conventions.
- The interface is responsive.
- Accessibility requirements are considered.
- No sensitive information is exposed.
- Relevant tests and build checks pass.
- No unnecessary dependencies or unrelated changes are introduced.
- The final implementation is documented when necessary.

## 13. Main Development Principle

**The portfolio is a professional presentation tool first and a creative visual experience second.**

Every implementation decision should support at least one of the following goals:

- Improve professional presentation.
- Make information easier to access.
- Improve usability and accessibility.
- Demonstrate technical and creative abilities.
- Maintain a clean, secure, and maintainable codebase.

Avoid adding complexity that does not contribute to these goals.