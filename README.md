<div align="center">

# BGCTUB Routine Generator

**A modern, print-ready class routine & timetable builder for BGC Trust University Bangladesh students.**

[![Live Demo](https://img.shields.io/badge/LIVE_DEMO-Visit%20Site-4CAF50?style=for-the-badge&logo=vercel)](https://university-routine-generator.vercel.app/)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)

</div>

---

## Live Preview

**https://university-routine-generator.vercel.app/**

---

## Features

- **Live Preview** — Edit form fields and see the timetable update in real-time
- **High-Res Export** — Download as PNG (1x / 2x / 3x) or Landscape A4 PDF
- **Direct Print** — One-click browser print support
- **Color-Coded Subjects** — Automatic pastel color assignment for each course
- **Teacher Legend** — Auto-generated faculty legend at the bottom of the routine
- **OFF Day Toggle** — Easily mark Friday / Saturday or any day as OFF
- **Responsive Design** — Works on desktop, tablet, and mobile
- **Auto-Save** — All edits persist in `localStorage` — no data loss on refresh
- **Preset Templates** — Load a sample CSE routine for instant preview

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 19 + TypeScript |
| Build Tool | Vite 6 |
| Styling | Tailwind CSS 4 |
| Export | html-to-image + jsPDF |
| Icons | Lucide React |
| Deployment | Vercel |

---

## Project Structure

```
bgctub-routine-generator/
├── public/
├── src/
│   ├── components/
│   │   ├── DayPeriodInput.tsx      # Day & period schedule editor
│   │   ├── ExportButton.tsx        # PNG / PDF / Print export
│   │   ├── HeaderInfoEditor.tsx    # Semester, section, dept inputs
│   │   ├── RoutinePreview.tsx      # Live timetable preview card
│   │   └── TeacherLegendEditor.tsx # Teacher legend management
│   ├── utils/
│   │   ├── colors.ts               # Subject color palette
│   │   └── useLocalStorage.ts      # localStorage persistence hook
│   ├── App.tsx                     # Main application
│   ├── main.tsx                    # Entry point
│   ├── index.css                   # Tailwind imports
│   └── types.ts                    # TypeScript types & sample data
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/bgctub-routine-generator.git

# Navigate to the project
cd bgctub-routine-generator

# Install dependencies
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm run preview
```

---

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server on port 3000 |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | TypeScript type check |

---

## Usage

1. **Enter Header Info** — Fill in semester, section, department, and room/session details
2. **Set Schedule** — Click on each day and period to assign subjects, teachers, and rooms
3. **Toggle OFF Days** — Use checkboxes to mark non-working days
4. **Add Teachers** — Build the teacher legend with short forms and full names
5. **Preview** — See the live timetable update as you type
6. **Export** — Download as high-res PNG or landscape PDF, or print directly

---

## Developer

**Kazi Ahammad Ullah**

---

## License

This project is open source and available for educational use.
