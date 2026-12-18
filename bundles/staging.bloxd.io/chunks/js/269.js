export const id = 269;
export const ids = [269];
export const modules = {
  38380: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      deviceLogFields: () => Ye
    });
    var Me = Ne(3149),
      qe = Ne(961);

    function ye(ee) {
      return "number" === typeof ee && Number.isFinite(ee) && ee > 0 ? String(ee) : "unknown"
    }

    function Ye() {
      var ee;
      return {
        gpu: null !== (ee = (0, qe.A)()) && void 0 !== ee ? ee : "unknown",
        deviceMemory: ye((0, Me.u)()),
        cores: ye(navigator.hardwareConcurrency)
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);