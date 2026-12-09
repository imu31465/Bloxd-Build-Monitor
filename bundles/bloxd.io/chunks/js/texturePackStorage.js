export const id = 76;
export const ids = [76];
export const modules = {
  37305: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      announceStoredTexturePack: () => Me.c,
      takeOneShotTexturePack: () => le.j
    });
    var le = je(37311),
      Me = je(37317)
  },
  37317: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Me,
      g: () => ae
    });
    var le = je(5394);

    function Me() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const ee = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const Qe = new BroadcastChannel(le.j);
        Qe.postMessage({
          stored: ee
        }), Qe.close()
      } catch {
        return null
      }
      return ee
    }

    function ae(ee) {
      const Qe = "object" === typeof ee && null !== ee ? ee.stored : null;
      return "string" === typeof Qe ? Qe : null
    }
  },
  37311: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Re,
      f: () => Me,
      j: () => ae
    });
    var le = je(5394);
    async function Me(ee, Qe, je) {
      let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const ae = Re(await ee.getItem(le.e, Qe));
      if (null === ae || Me()) return null;
      const ne = await ee.getItem(le.i, Qe);
      return Me() ? null : (await async function(ee) {
        await Promise.all([ee.removeItem(le.e), ee.removeItem(le.i)])
      }(ee).catch(je), {
        pack: ae,
        source: "string" === typeof ne ? ne : null
      })
    }

    function ae(ee) {
      return (0, le.p)() ? Promise.resolve(null) : Me(ee, !1, (ee => {
        console.error("Error removing temporary texture pack: ", ee)
      }), le.p)
    }

    function Re(ee) {
      if ("object" !== typeof ee || null === ee) return null;
      const Qe = ee.metaData;
      return "object" !== typeof Qe || null === Qe || "string" !== typeof Qe.id ? null : ee
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);