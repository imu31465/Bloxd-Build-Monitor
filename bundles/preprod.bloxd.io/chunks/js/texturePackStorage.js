export const id = 82;
export const ids = [82];
export const modules = {
  39152: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      announceStoredTexturePack: () => qe.e,
      takeOneShotTexturePack: () => Me.m
    });
    var Me = Ne(39154),
      qe = Ne(39163)
  },
  39163: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => qe,
      h: () => ye
    });
    var Me = Ne(6303);

    function qe() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const ee = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const Pe = new BroadcastChannel(Me.l);
        Pe.postMessage({
          stored: ee
        }), Pe.close()
      } catch {
        return null
      }
      return ee
    }

    function ye(ee) {
      const Pe = "object" === typeof ee && null !== ee ? ee.stored : null;
      return "string" === typeof Pe ? Pe : null
    }
  },
  39154: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ye,
      i: () => qe,
      m: () => ye
    });
    var Me = Ne(6303);
    async function qe(ee, Pe, Ne) {
      let qe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const ye = Ye(await ee.getItem(Me.h, Pe));
      if (null === ye || qe()) return null;
      const te = await ee.getItem(Me.i, Pe);
      return qe() ? null : (await async function(ee) {
        await Promise.all([ee.removeItem(Me.h), ee.removeItem(Me.i)])
      }(ee).catch(Ne), {
        pack: ye,
        source: "string" === typeof te ? te : null
      })
    }

    function ye(ee) {
      return (0, Me.t)() ? Promise.resolve(null) : qe(ee, !1, (ee => {
        console.error("Error removing temporary texture pack: ", ee)
      }), Me.t)
    }

    function Ye(ee) {
      if ("object" !== typeof ee || null === ee) return null;
      const Pe = ee.metaData;
      return "object" !== typeof Pe || null === Pe || "string" !== typeof Pe.id ? null : ee
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);