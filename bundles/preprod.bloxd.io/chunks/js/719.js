export const id = 719;
export const ids = [719];
export const modules = {
  68152: (bb, Lb, Qb) => {
    function Yb(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
      const rb = Lb,
        fb = Yb,
        mb = Qb;
      bb[mb + 0] = rb[fb + 0], bb[mb + 1] = rb[fb + 1], bb[mb + 2] = rb[fb + 2], bb[mb + 3] = rb[fb + 3], bb[mb + 4] = rb[fb + 4], bb[mb + 5] = rb[fb + 5], bb[mb + 6] = rb[fb + 6], bb[mb + 7] = rb[fb + 7], bb[mb + 8] = rb[fb + 8], bb[mb + 9] = rb[fb + 9], bb[mb + 10] = rb[fb + 10], bb[mb + 11] = rb[fb + 11], bb[mb + 12] = rb[fb + 12] - Vb, bb[mb + 13] = rb[fb + 13] - Hb, bb[mb + 14] = rb[fb + 14] - Sb, bb[mb + 15] = rb[fb + 15]
    }

    function Vb(bb) {
      return (Lb, Qb, Vb, Hb) => {
        const Sb = bb.camera;
        if (!Sb) return void Yb(Lb, Qb, Vb, Hb, 0, 0, 0);
        const rb = Sb.worldMatrix;
        Yb(Lb, Qb, Vb, Hb, rb[12], rb[13], rb[14])
      }
    }
    Qb.r(Lb), Qb.d(Lb, {
      makePackMeshWorld: () => Vb,
      packMat4IntoF32WithOffset: () => Yb
    })
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);