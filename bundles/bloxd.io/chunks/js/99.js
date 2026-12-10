export const id = 99;
export const ids = [99];
export const modules = {
  41235: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => HN,
      d: () => ON,
      g: () => tN,
      h: () => FN,
      i: () => fN,
      j: () => VN,
      k: () => uN
    });
    const tN = 51 == eN.j ? [0, -.55, .15] : null,
      ON = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];

    function VN(NN) {
      return `Car Dash ${NN} Silhouette`
    }

    function uN(NN) {
      return KN(VN(NN))
    }

    function KN(NN) {
      return `INTERNAL_MESH_Dash ${NN.replace(/^Car Dash /,"")}`
    }
    const HN = 5;

    function FN(NN) {
      return `Car Dash Driver ${NN}`
    }

    function fN(NN) {
      return KN(FN(NN))
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);