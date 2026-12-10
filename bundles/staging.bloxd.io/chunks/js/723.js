export const id = 723;
export const ids = [723];
export const modules = {
  68323: (ss, ws, Gs) => {
    Gs.d(ws, {
      allocateF64Mat4: () => ns
    });
    var us = Gs(57625);

    function ns() {
      return new us.e(16)
    }
    ns["@@MAT4_STORAGE_F64@@"] = !0
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);