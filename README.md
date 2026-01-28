# Portfolio - Three.js Architecture

A production-ready portfolio website demonstrating calm, deliberate, and technically competent use of 3D graphics. Built with Next.js, Three.js, and GSAP.

## Philosophy

> "I am calm, deliberate, and technically competent. I use 3D only where it adds meaning."

This portfolio follows a strict design philosophy:
- **Restraint over flash**: 3D serves the narrative, not the other way around
- **Performance first**: Automatic detection and optimization for low-end devices
- **State-driven architecture**: Clean separation of concerns, scalable structure
- **Intentional motion**: Every animation has purpose

## Architecture

### Core Structure

```
src/three/
├── core/           # Singleton Experience, Renderer, Camera, Time, Sizes
├── world/          # 3D objects (Hero, Projects, Skills)
├── utils/          # EventEmitter, Config
└── effects/        # Post-processing (optional)
```

### Key Principles

1. **One canvas, one renderer, one camera**
2. **DOM controls narrative, 3D reacts**
3. **State-based scene management**
4. **Performance budget: < 100k vertices**

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

## Features

### Scene Flow

1. **Preload (0-1.5s)**: Black screen → subtle noise → glowing form fades in
2. **Hero**: Central 3D object with mouse parallax, scroll camera push
3. **About**: Camera shifts laterally, object stabilizes
4. **Projects**: Object splits into segments, hover interactions
5. **Skills**: Abstract representation with orbiting nodes
6. **Contact**: Camera pulls back, object reforms

### Performance

- Automatic low-end device detection
- Pixel ratio capping (max 2)
- Geometry simplification on demand
- Post-processing disabled on low-end devices

### Interactions

- **Mouse move**: Subtle parallax rotation (hero only)
- **Scroll**: Camera transitions between sections
- **Hover projects**: Matching 3D segment highlights
- **Hover skills**: Node glow pulse

## Customization

### Update Your Information

Edit `src/components/Sections.tsx`:
- Replace "Your Name" and role
- Update project data
- Modify skills list
- Update contact email

### Adjust 3D Object

Modify `src/three/world/HeroObject.ts`:
- Change geometry parameters
- Adjust material properties
- Tweak animation speeds

### Camera States

Edit `src/three/utils/Config.ts` to adjust camera positions for each section.

## Technical Stack

- **Next.js 14**: React framework
- **Three.js**: 3D graphics
- **GSAP**: Animations and scroll triggers
- **TypeScript**: Type safety

## Performance Notes

The portfolio automatically detects low-end devices and:
- Disables post-processing
- Simplifies geometry
- Logs "Performance mode enabled" to console

This is a quiet flex for engineers who check the console.

## License

MIT
