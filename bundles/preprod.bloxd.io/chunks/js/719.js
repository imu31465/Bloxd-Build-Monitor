export const id = 719;
export const ids = [719];
export const modules = {
  68333: (PP, JP, RP) => {
    RP.d(JP, {
      allocateF64Mat4: () => fP
    });
    var AP = RP(57783);

    function fP() {
      return new AP.e(16)
    }
    fP["@@MAT4_STORAGE_F64@@"] = !0
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);