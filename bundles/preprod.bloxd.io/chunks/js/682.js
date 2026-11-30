export const id = 682;
export const ids = [682];
export const modules = {
  65148: (CC, DC, lC) => {
    function oC(CC, DC, lC, oC, aC, PC, AC) {
      const KC = DC,
        LC = oC,
        vC = lC;
      CC[vC + 0] = KC[LC + 0], CC[vC + 1] = KC[LC + 1], CC[vC + 2] = KC[LC + 2], CC[vC + 3] = KC[LC + 3], CC[vC + 4] = KC[LC + 4], CC[vC + 5] = KC[LC + 5], CC[vC + 6] = KC[LC + 6], CC[vC + 7] = KC[LC + 7], CC[vC + 8] = KC[LC + 8], CC[vC + 9] = KC[LC + 9], CC[vC + 10] = KC[LC + 10], CC[vC + 11] = KC[LC + 11], CC[vC + 12] = KC[LC + 12] - aC, CC[vC + 13] = KC[LC + 13] - PC, CC[vC + 14] = KC[LC + 14] - AC, CC[vC + 15] = KC[LC + 15]
    }

    function aC(CC) {
      return (DC, lC, aC, PC) => {
        const AC = CC.camera;
        if (!AC) return void oC(DC, lC, aC, PC, 0, 0, 0);
        const KC = AC.worldMatrix;
        oC(DC, lC, aC, PC, KC[12], KC[13], KC[14])
      }
    }
    lC.r(DC), lC.d(DC, {
      makePackMeshWorld: () => aC,
      packMat4IntoF32WithOffset: () => oC
    })
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);