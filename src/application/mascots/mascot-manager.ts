import type { MascotId } from "../../domain/models/visual/mascot";

export type { MascotId } from "../../domain/models/visual/mascot";

export interface MascotProfile {
  id: MascotId;
  name: string;
}

const mascotProfiles: Record<MascotId, MascotProfile> = {
  capybara: { id: "capybara", name: "Capybara" },
  cat: { id: "cat", name: "Cat" },
  dog: { id: "dog", name: "Dog" },
  dinosaur: { id: "dinosaur", name: "Dinosaur" },
  robot: { id: "robot", name: "Robot" }
};

export class MascotManager {
  constructor(private readonly selectedMascot: MascotId = "capybara") {}

  getCurrentMascot(): MascotProfile {
    return mascotProfiles[this.selectedMascot];
  }

  listMascots(): MascotProfile[] {
    return Object.values(mascotProfiles);
  }
}
