export const id = 710;
export const ids = [710];
export const modules = {
  67169: (II, RI, sI) => {
    sI.d(RI, {
      allocateF64Mat4: () => QI
    });
    var WI = sI(56629);

    function QI() {
      return new WI.c(16)
    }
    QI["@@MAT4_STORAGE_F64@@"] = !0
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);