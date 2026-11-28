export const id = 675;
export const ids = [675];
export const modules = {
  64730: (tt, jt, bt) => {
    bt.d(jt, {
      allocateF64Mat4: () => qt
    });
    var dt = bt(54099);

    function qt() {
      return new dt.e(16)
    }
    qt["@@MAT4_STORAGE_F64@@"] = !0
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);