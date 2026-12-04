export const id = 709;
export const ids = [709];
export const modules = {
  67132: (FF, cF, IF) => {
    IF.d(cF, {
      allocateF64Mat4: () => sF
    });
    var KF = IF(56562);

    function sF() {
      return new KF.h(16)
    }
    sF["@@MAT4_STORAGE_F64@@"] = !0
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);