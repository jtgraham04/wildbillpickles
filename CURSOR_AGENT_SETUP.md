# Cursor Agent Setup Guide

This guide explains how to use the agent context files with Claude Opus 4.5 in Cursor to build websites following your established pattern.

## 📁 Files Created

1. **AGENT_CONTEXT.md** - Comprehensive documentation of your codebase structure, patterns, and conventions
2. **AGENT_INSTRUCTIONS.md** - Step-by-step instructions for the AI agent to build new websites
3. **CURSOR_AGENT_SETUP.md** - This file (how to use the agent files)

## 🎯 How to Use These Files with Cursor

### Method 1: Reference in Chat (Recommended)

When starting a new project or asking for help, reference these files:

```
@AGENT_INSTRUCTIONS.md @AGENT_CONTEXT.md 

Create a new website following the patterns in these files. 
The site should be for [describe your project]...
```

This gives the agent full context about your preferred structure and patterns.

### Method 2: Add to Cursor Rules

1. Open Cursor Settings
2. Navigate to "Rules for AI"
3. Add a reference to these files or copy key sections

Example rule:
```
When building websites, follow the patterns in AGENT_INSTRUCTIONS.md and AGENT_CONTEXT.md.
Key requirements:
- Use Vite + React + React Router
- Deploy to Vercel
- Include PostHog analytics
- Include Resend email
- Implement proper SEO (canonical tags, sitemap, meta descriptions)
- Never commit .env files
- Include social media links in footer
```

### Method 3: Use as Project Documentation

Keep these files in your project root. When working on the project:
- Reference them when asking questions
- Update them as patterns evolve
- Share them with team members

## 🚀 Quick Start: New Website Project

### Step 1: Initialize Chat with Context
```
@AGENT_INSTRUCTIONS.md I need to build a new website for [project name]. 
Follow the instructions in AGENT_INSTRUCTIONS.md to set up the project structure.
```

### Step 2: Let the Agent Work
The agent should:
1. Create the project structure
2. Install dependencies
3. Set up core components
4. Configure build scripts
5. Set up SEO infrastructure

### Step 3: Review and Refine
After initial setup, you can refine:
```
Add a portfolio page with project details following the pattern in AGENT_CONTEXT.md
```

## 🔄 Updating the Agent Files

As your patterns evolve, update these files:

1. **AGENT_CONTEXT.md** - Document new patterns, conventions, or structures
2. **AGENT_INSTRUCTIONS.md** - Add new steps or modify existing ones
3. Keep them synchronized with your actual codebase

## 📝 Key Points to Remember

- The agent should work **autonomously** following these instructions
- Minimal user input should be needed after initial context
- Always verify `.env` files are excluded from Git
- Always ensure the `postbuild` script runs (critical for SEO)
- Always include social media links in footer
- Always match canonical URLs to sitemap URLs exactly

## 🎓 Learning from This Codebase

The current codebase (`Idyllic Properties`) serves as the reference implementation. When building new sites:

1. Follow the same structure
2. Use the same patterns
3. Maintain the same quality standards
4. Ensure SEO best practices are followed

## 💡 Tips for Best Results

1. **Be Specific**: When asking for changes, reference specific sections
   ```
   Add a location page following the pattern in AGENT_CONTEXT.md section "Location Pages"
   ```

2. **Verify Output**: After agent creates files, verify they follow patterns
   - Check SEO implementation
   - Verify API integrations
   - Confirm build scripts

3. **Iterate**: Don't expect perfection on first try
   - Review generated code
   - Request refinements
   - Update agent files as needed

4. **Document Deviations**: If you need to deviate from patterns, document why
   - Update agent files
   - Explain reasoning
   - Keep patterns consistent

## 🔍 What the Agent Knows

From these files, the agent understands:
- ✅ Your tech stack (Vite, React, React Router, Vercel)
- ✅ Your project structure and file organization
- ✅ SEO requirements (canonical tags, sitemap, meta descriptions)
- ✅ API integrations (PostHog, Resend, optional Stripe)
- ✅ Build and deployment process
- ✅ Environment variable handling
- ✅ Component patterns and conventions
- ✅ Styling approach (CSS variables, responsive design)
- ✅ Footer requirements (social media links)
- ✅ Critical security practices (never commit .env files)

## 📚 Additional Resources

- Review `AGENT_CONTEXT.md` for detailed technical information
- Review `AGENT_INSTRUCTIONS.md` for step-by-step guidance
- Reference the current codebase for examples

---

**Created**: 2025-01-20
**Purpose**: Guide for using AI agent files with Cursor IDE

