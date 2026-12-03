export const id = 712;
export const ids = [712];
export const modules = {
  67424: (UU, uU, FU) => {
    function tU(UU, uU, FU, tU, aU, gU, pU) {
      const nU = uU,
        NU = tU,
        dU = FU;
      UU[dU + 0] = nU[NU + 0], UU[dU + 1] = nU[NU + 1], UU[dU + 2] = nU[NU + 2], UU[dU + 3] = nU[NU + 3], UU[dU + 4] = nU[NU + 4], UU[dU + 5] = nU[NU + 5], UU[dU + 6] = nU[NU + 6], UU[dU + 7] = nU[NU + 7], UU[dU + 8] = nU[NU + 8], UU[dU + 9] = nU[NU + 9], UU[dU + 10] = nU[NU + 10], UU[dU + 11] = nU[NU + 11], UU[dU + 12] = nU[NU + 12] - aU, UU[dU + 13] = nU[NU + 13] - gU, UU[dU + 14] = nU[NU + 14] - pU, UU[dU + 15] = nU[NU + 15]
    }

    function aU(UU) {
      return (uU, FU, aU, gU) => {
        const pU = UU.camera;
        if (!pU) return void tU(uU, FU, aU, gU, 0, 0, 0);
        const nU = pU.worldMatrix;
        tU(uU, FU, aU, gU, nU[12], nU[13], nU[14])
      }
    }
    FU.r(uU), FU.d(uU, {
      makePackMeshWorld: () => aU,
      packMat4IntoF32WithOffset: () => tU
    })
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);