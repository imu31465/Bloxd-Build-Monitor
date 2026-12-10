export const id = 723;
export const ids = [723];
export const modules = {
  68635: (NN, nN, eN) => {
    eN.d(nN, {
      allocateF64Mat4: () => ON
    });
    var tN = eN(57983);

    function ON() {
      return new tN.f(16)
    }
    ON["@@MAT4_STORAGE_F64@@"] = !0
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);