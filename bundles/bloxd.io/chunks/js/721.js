export const id = 721;
export const ids = [721];
export const modules = {
  68339: (PP, JP, RP) => {
    function AP(PP, JP, RP, AP, fP, sP, SP) {
      const GP = JP,
        lP = AP,
        wP = RP;
      PP[wP + 0] = GP[lP + 0], PP[wP + 1] = GP[lP + 1], PP[wP + 2] = GP[lP + 2], PP[wP + 3] = GP[lP + 3], PP[wP + 4] = GP[lP + 4], PP[wP + 5] = GP[lP + 5], PP[wP + 6] = GP[lP + 6], PP[wP + 7] = GP[lP + 7], PP[wP + 8] = GP[lP + 8], PP[wP + 9] = GP[lP + 9], PP[wP + 10] = GP[lP + 10], PP[wP + 11] = GP[lP + 11], PP[wP + 12] = GP[lP + 12] - fP, PP[wP + 13] = GP[lP + 13] - sP, PP[wP + 14] = GP[lP + 14] - SP, PP[wP + 15] = GP[lP + 15]
    }

    function fP(PP) {
      return (JP, RP, fP, sP) => {
        const SP = PP.camera;
        if (!SP) return void AP(JP, RP, fP, sP, 0, 0, 0);
        const GP = SP.worldMatrix;
        AP(JP, RP, fP, sP, GP[12], GP[13], GP[14])
      }
    }
    RP.r(JP), RP.d(JP, {
      makePackMeshWorld: () => fP,
      packMat4IntoF32WithOffset: () => AP
    })
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);