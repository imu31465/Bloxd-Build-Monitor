export const id = 72;
export const ids = [72];
export const modules = {
  36308: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      announceStoredTexturePack: () => fe.c,
      takeOneShotTexturePack: () => Be.i
    });
    var Be = Pe(36310),
      fe = Pe(36312)
  },
  36312: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => fe,
      f: () => Ee
    });
    var Be = Pe(4704);

    function fe() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const ee = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const Me = new BroadcastChannel(Be.k);
        Me.postMessage({
          stored: ee
        }), Me.close()
      } catch {
        return null
      }
      return ee
    }

    function Ee(ee) {
      const Me = "object" === typeof ee && null !== ee ? ee.stored : null;
      return "string" === typeof Me ? Me : null
    }
  },
  36310: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ne,
      g: () => fe,
      i: () => Ee
    });
    var Be = Pe(4704);
    async function fe(ee, Me, Pe) {
      let fe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const Ee = Ne(await ee.getItem(Be.f, Me));
      if (null === Ee || fe()) return null;
      const Qe = await ee.getItem(Be.g, Me);
      return fe() ? null : (await async function(ee) {
        await Promise.all([ee.removeItem(Be.f), ee.removeItem(Be.g)])
      }(ee).catch(Pe), {
        pack: Ee,
        source: "string" === typeof Qe ? Qe : null
      })
    }

    function Ee(ee) {
      return (0, Be.t)() ? Promise.resolve(null) : fe(ee, !1, (ee => {
        console.error("Error removing temporary texture pack: ", ee)
      }), Be.t)
    }

    function Ne(ee) {
      if ("object" !== typeof ee || null === ee) return null;
      const Me = ee.metaData;
      return "object" !== typeof Me || null === Me || "string" !== typeof Me.id ? null : ee
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);