export const id = 717;
export const ids = [717];
export const modules = {
  68138: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      allocateF64Mat4: () => Vb
    });
    var Yb = Qb(57357);

    function Vb() {
      return new Yb.i(16)
    }
    Vb["@@MAT4_STORAGE_F64@@"] = !0
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);