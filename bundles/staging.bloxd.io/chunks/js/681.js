export const id = 681;
export const ids = [681];
export const modules = {
  65145: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      applyLightFoOffset: () => AC,
      getFloatingOriginOffset: () => aC,
      lightFoVersion: () => PC,
      wrapRenderableForFO: () => KC
    });
    var oC = lC(54588);

    function aC(CC) {
      const DC = CC.camera;
      if (!DC) return {
        x: 0,
        y: 0,
        z: 0
      };
      const lC = DC.worldMatrix;
      return {
        x: lC[12],
        y: lC[13],
        z: lC[14]
      }
    }

    function PC(CC) {
      return CC.camera ? CC.camera.worldMatrixVersion : 0
    }

    function AC(CC, DC) {
      const lC = DC.camera?.worldMatrix;
      if (!lC) return;
      const aC = lC[12],
        PC = lC[13],
        AC = lC[14];
      let KC = 0;
      for (const LC of DC.lights) {
        if (KC >= oC.b) break;
        if (!LC._writeLightUbo) continue;
        const DC = 4 + 16 * KC,
          lC = CC[DC + 3];
        if (0 === lC || 2 === lC) {
          const lC = LC.worldMatrix;
          CC[DC] = lC[12] - aC, CC[DC + 1] = lC[13] - PC, CC[DC + 2] = lC[14] - AC
        }
        KC++
      }
    }

    function KC(CC, DC, lC) {
      let oC = -1;
      return () => {
        const aC = DC.camera ? DC.camera.worldMatrixVersion : -1;
        aC !== oC && (lC(), oC = aC), CC()
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);