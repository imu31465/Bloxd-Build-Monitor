export const id = 725;
export const ids = [725];
export const modules = {
  68535: (tt, pt, ht) => {
    function Lt(tt, pt, ht, Lt, Rt, At, bt) {
      const Ut = pt,
        Gt = Lt,
        et = ht;
      tt[et + 0] = Ut[Gt + 0], tt[et + 1] = Ut[Gt + 1], tt[et + 2] = Ut[Gt + 2], tt[et + 3] = Ut[Gt + 3], tt[et + 4] = Ut[Gt + 4], tt[et + 5] = Ut[Gt + 5], tt[et + 6] = Ut[Gt + 6], tt[et + 7] = Ut[Gt + 7], tt[et + 8] = Ut[Gt + 8], tt[et + 9] = Ut[Gt + 9], tt[et + 10] = Ut[Gt + 10], tt[et + 11] = Ut[Gt + 11], tt[et + 12] = Ut[Gt + 12] - Rt, tt[et + 13] = Ut[Gt + 13] - At, tt[et + 14] = Ut[Gt + 14] - bt, tt[et + 15] = Ut[Gt + 15]
    }

    function Rt(tt) {
      return (pt, ht, Rt, At) => {
        const bt = tt.camera;
        if (!bt) return void Lt(pt, ht, Rt, At, 0, 0, 0);
        const Ut = bt.worldMatrix;
        Lt(pt, ht, Rt, At, Ut[12], Ut[13], Ut[14])
      }
    }
    ht.r(pt), ht.d(pt, {
      makePackMeshWorld: () => Rt,
      packMat4IntoF32WithOffset: () => Lt
    })
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);