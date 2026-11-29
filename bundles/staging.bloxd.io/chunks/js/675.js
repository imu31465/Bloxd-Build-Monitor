export const id = 675;
export const ids = [675];
export const modules = {
  64855: (XX, RX, CX) => {
    CX.d(RX, {
      allocateF64Mat4: () => aX
    });
    var fX = CX(54118);

    function aX() {
      return new fX.g(16)
    }
    aX["@@MAT4_STORAGE_F64@@"] = !0
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);