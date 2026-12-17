export const id = 108;
export const ids = [108];
export const modules = {
  9768: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => kO,
      i: () => SO,
      k: () => TO,
      l: () => aO,
      m: () => QO,
      p: () => HO,
      q: () => IO
    });
    const TO = 57 == MO.j ? [0, -.55, .15] : null,
      SO = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];

    function HO(OO) {
      return `Car Dash ${OO} Silhouette`
    }

    function IO(OO) {
      return uO(HO(OO))
    }

    function uO(OO) {
      return `INTERNAL_MESH_Dash ${OO.replace(/^Car Dash /,"")}`
    }
    const kO = 5;

    function aO(OO) {
      return `Car Dash Driver ${OO}`
    }

    function QO(OO) {
      return uO(aO(OO))
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);