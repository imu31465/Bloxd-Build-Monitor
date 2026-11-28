export const id = 677;
export const ids = [677];
export const modules = {
  64743: (tt, jt, bt) => {
    function dt(tt, jt, bt, dt, qt, Kt, Wt) {
      const Dt = jt,
        Qt = dt,
        Ct = bt;
      tt[Ct + 0] = Dt[Qt + 0], tt[Ct + 1] = Dt[Qt + 1], tt[Ct + 2] = Dt[Qt + 2], tt[Ct + 3] = Dt[Qt + 3], tt[Ct + 4] = Dt[Qt + 4], tt[Ct + 5] = Dt[Qt + 5], tt[Ct + 6] = Dt[Qt + 6], tt[Ct + 7] = Dt[Qt + 7], tt[Ct + 8] = Dt[Qt + 8], tt[Ct + 9] = Dt[Qt + 9], tt[Ct + 10] = Dt[Qt + 10], tt[Ct + 11] = Dt[Qt + 11], tt[Ct + 12] = Dt[Qt + 12] - qt, tt[Ct + 13] = Dt[Qt + 13] - Kt, tt[Ct + 14] = Dt[Qt + 14] - Wt, tt[Ct + 15] = Dt[Qt + 15]
    }

    function qt(tt) {
      return (jt, bt, qt, Kt) => {
        const Wt = tt.camera;
        if (!Wt) return void dt(jt, bt, qt, Kt, 0, 0, 0);
        const Dt = Wt.worldMatrix;
        dt(jt, bt, qt, Kt, Dt[12], Dt[13], Dt[14])
      }
    }
    bt.r(jt), bt.d(jt, {
      makePackMeshWorld: () => qt,
      packMat4IntoF32WithOffset: () => dt
    })
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);