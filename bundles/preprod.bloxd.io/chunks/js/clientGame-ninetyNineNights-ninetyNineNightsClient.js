export const id = 25;
export const ids = [25];
export const modules = {
  42571: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      default: () => pV
    });
    var tV = PV(32);
    const pV = function(VV, XV, PV) {
      let pV;
      return {
        onCreate: VV => {
          pV = VV
        },
        onPlayerClick: (VV, XV, PV, fV, IV, SV) => {
          XV || "Workbench" !== pV.getMetaInfo(SV).rootName || tV.j.mZ("toggleMenu", "inventory|Workbench")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);