export const id = 680;
export const ids = [680];
export const modules = {
  65568: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      allocateF64Mat4: () => Kx
    });
    var rx = Ox(55090);

    function Kx() {
      return new rx.d(16)
    }
    Kx["@@MAT4_STORAGE_F64@@"] = !0
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);