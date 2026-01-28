import Experience from "../core/Experience";
import HeroObject from "./HeroObject";
import ProjectsObject from "./ProjectsObject";
import SkillsObject from "./SkillsObject";
import RainEffect from "./RainEffect";
import ThunderEffect from "./ThunderEffect";

export default class World {
  hero: HeroObject;
  projects: ProjectsObject;
  skills: SkillsObject;
  rainEffect: RainEffect;
  thunderEffect: ThunderEffect;
  currentSection: string = "HERO";
  private experience: Experience;

  constructor() {
    this.experience = Experience.getInstance();

    this.hero = new HeroObject();
    this.projects = new ProjectsObject();
    this.skills = new SkillsObject();
    this.rainEffect = new RainEffect();
    this.thunderEffect = new ThunderEffect();

    // Initialize HERO state
    this.handleSectionChange("HERO");

    // Listen for section changes
    this.experience.on("sectionChange", (section: string) => {
      this.handleSectionChange(section);
    });
  }

  private handleSectionChange(section: string) {
    this.currentSection = section;

    // Ensure camera is initialized before setting state
    if (this.experience.camera) {
      this.experience.camera.setState(section as any);
    }

    // Update object states
    this.hero.setState(section);

    switch (section) {
      case "HERO":
        this.hero.mesh.visible = true;
        this.projects.hide();
        this.skills.hide();
        this.rainEffect.setIntensity(0.3); // Light snow on hero
        this.thunderEffect.setIntensity(0); // No thunder
        break;

      case "ABOUT":
        this.hero.mesh.visible = true;
        this.projects.hide();
        this.skills.hide();
        this.rainEffect.setIntensity(0.2); // Very light snow
        this.thunderEffect.setIntensity(0); // No thunder
        break;

      case "PROJECTS":
        this.hero.mesh.visible = false;
        this.projects.reveal();
        this.skills.hide();
        this.rainEffect.setIntensity(0.5); // Medium snow on projects
        this.thunderEffect.setIntensity(0.3); // Light thunder
        break;

      case "SKILLS":
        this.hero.mesh.visible = false;
        this.projects.hide();
        this.skills.reveal();
        this.rainEffect.setIntensity(0.4); // Moderate snow on skills
        this.thunderEffect.setIntensity(0.2); // Subtle thunder
        break;

      case "CONTACT":
        // SCENE 7: Prepare for exit - hero re-forms and camera pulls back
        this.hero.mesh.visible = true;
        this.projects.hide();
        this.skills.hide();
        this.hero.setState("CONTACT");
        this.rainEffect.setIntensity(0.6); // Heavy snow on contact
        this.thunderEffect.setIntensity(0.7); // Intense thunder
        break;

      default:
        // Fallback: show hero, hide others
        this.hero.mesh.visible = true;
        this.projects.hide();
        this.skills.hide();
        this.rainEffect.setIntensity(0.3);
        this.thunderEffect.setIntensity(0);
        break;
    }
  }

  update() {
    this.hero.update();
    this.projects.update();
    this.skills.update();
    this.rainEffect.update();
    this.thunderEffect.update();
  }

  destroy() {
    this.hero.destroy();
    this.projects.destroy();
    this.skills.destroy();
    this.rainEffect.destroy();
    this.thunderEffect.destroy();
  }
}
