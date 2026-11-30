export const id = 680;
export const ids = [680];
export const modules = {
  65143: (CC, DC, lC) => {
    lC.d(DC, {
      allocateF64Mat4: () => aC
    });
    var oC = lC(54585);

    function aC() {
      return new oC.c(16)
    }
    aC["@@MAT4_STORAGE_F64@@"] = !0
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);