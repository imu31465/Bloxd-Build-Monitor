export const id = 685;
export const ids = [685];
export const modules = {
  65168: (CC, DC, lC) => {
    lC.d(DC, {
      createShadowTask: () => PC
    });
    var oC = null;

    function aC(CC) {
      return oC?.get(CC)
    }

    function PC(CC, DC) {
      const lC = new Set;
      0;
      const oC = {
        name: "Bc",
        engine: CC,
        mr: DC,
        _passes: [],
        async _preload() {
          const CC = [];
          for (const lC of DC.lights) {
            const DC = lC.shadowGenerator,
              oC = DC ? aC(DC) : null;
            DC?._preloadShadowTask && oC && CC.push(AC(DC, oC))
          }
          await Promise.all(CC)
        },
        record() {
          oC._passes.length = 0;
          for (const oC of DC.lights) {
            const PC = oC.shadowGenerator,
              AC = PC ? aC(PC) : null;
            if (PC?._ensureShadowTaskState && AC && !PC._preloadPending) {
              lC.add(PC);
              const oC = PC._ensureShadowTaskState(CC, DC, AC),
                aC = DC._renderableVersion;
              oC._task.record(), oC._recordedVersion = aC
            }
          }
        },
        execute() {
          let oC = 0;
          for (const PC of DC.lights) {
            const AC = PC.shadowGenerator,
              KC = AC ? aC(AC) : null;
            if (AC?._ensureShadowTaskState && AC._renderShadowMap && KC && !AC._preloadPending) {
              lC.add(AC);
              const aC = AC._shadowTaskState ?? null,
                PC = AC._ensureShadowTaskState(CC, DC, KC);
              if (PC !== aC || PC._recordedVersion !== DC._renderableVersion) {
                const CC = DC._renderableVersion;
                PC._task.record(), PC._recordedVersion = CC
              }
              oC += AC._renderShadowMap(CC, PC)
            }
          }
          return oC
        },
        dispose() {
          oC._passes.length = 0;
          for (const CC of lC) {
            const DC = CC._shadowTaskState;
            DC && (DC._task.dispose(), CC._shadowTaskState = void 0)
          }
          lC.clear()
        }
      };
      return oC
    }
    async function AC(CC, DC) {
      CC._preloadPending = DC, await (CC._preloadShadowTask?.(DC)), CC._preloadPending === DC && (CC._preloadPending = void 0)
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);