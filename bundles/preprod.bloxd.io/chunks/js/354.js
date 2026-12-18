export const id = 354;
export const ids = [354];
export const modules = {
  43888: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Se,
      d: () => Re,
      g: () => de,
      j: () => Fe,
      k: () => Ve,
      n: () => Ze
    });
    var Me = Ne(900),
      qe = Ne(23),
      ye = Ne(29),
      Ye = Ne(5919),
      te = Ne(1668),
      le = Ne(38817),
      se = Ne(979),
      Qe = Ne(99),
      xe = Ne(898);

    function Re() {
      var ee;
      const Pe = (0, Ye.K)(),
        Ne = function(ee, Pe) {
          return {
            sampleCount: ee.antiAliasing ? 4 : 1,
            n: (0, Ye.B)(ee.pixelScale, Pe),
            pixelated: (0, Ye.y)(ee.pixelSmoothing)
          }
        }(qe.d.get("clientEscMenuOptions"), Pe);
      return Ne.sampleCount > 1 && (0, le.c)() && (Ne.sampleCount = 1), Ne.n = null !== (ee = (0, le.o)()) && void 0 !== ee ? ee : Ne.n, Me.h.includes((0, Qe.getSoftwareRenderer)()) && (Ne.sampleCount = 1, Ne.n = Math.max(Ne.n, (0, Ye.B)(xe.r.pixelScale, Pe))), Ne
    }
    let Le = null,
      me = null;
    const he = new Set;
    let ue = null;

    function He() {
      for (const ee of he) ee()
    }

    function Xe() {
      if (null === Le) {
        const ee = document.createElement("div");
        ee.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", ee.setAttribute("aria-hidden", "true"), document.body.append(ee), me = ee, Le = new Ye.e(ee, He)
      }
      return Le
    }

    function de(ee) {
      const Pe = (0, Ye.m)(),
        [Ne, Me] = Xe().size(Pe);
      return (0, Ye.j)(Ne, Me, Pe, ee.n)
    }

    function Ve(ee) {
      var Pe, Ne, Me, qe;
      const ye = (0, Ye.m)(),
        [le, se] = Xe().size(ye);
      if (le <= 0 || se <= 0) return null;
      const Qe = (0, Ye.j)(le, se, ye, Re().n);
      return (0, Ye.i)(ee, Qe), ee.style.left = `${null!==(Pe=null===(Ne=ue)||void 0===Ne?void 0:Ne.rect.left)&&void 0!==Pe?Pe:0}px`, ee.style.top = `${null!==(Me=null===(qe=ue)||void 0===qe?void 0:qe.rect.top)&&void 0!==Me?Me:0}px`, (0, te.mb)(ee.style, ue), Qe
    }

    function Fe(ee) {
      ue = ee, Xe(), (0, te.ib)(me.style, ee, ""), He()
    }

    function Se(ee, Pe) {
      ee.style.imageRendering = (0, Ye.N)(Pe.pixelated)
    }

    function Ze(ee, Pe) {
      const Ne = (0, ye.m)("appManagerUpdated|clientEscMenuOptions", (() => {
          Se(ee, Re()), Pe()
        })),
        Me = (0, le.A)(Pe),
        qe = (0, se.o)(Pe);
      return Xe(), he.add(Pe), () => {
        Ne(), Me(), qe(), he.delete(Pe)
      }
    }
  },
  43960: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => se,
      e: () => Se,
      g: () => Qe,
      h: () => De,
      k: () => Le,
      m: () => ke,
      q: () => We,
      r: () => ve,
      v: () => pe,
      z: () => ze
    });
    var Me = Ne(3402),
      qe = Ne(5858);
    const ye = 8388608,
      Ye = 65536;
    const te = 1e3,
      le = 3e4;
    class se extends Error {
      constructor(ee, Pe, Ne) {
        super(`${"fetch"===ee?"fetching":"decoding"} ${Pe} failed`, Ne), this.stage = ee, this.source = Pe, this.name = "ShellImageError"
      }
    }
    async function Qe(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Me.y,
        Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return me(await xe(ee, Pe), "string" === typeof ee ? ee : null, Ne)
    }
    async function xe(ee, Pe) {
      if ("string" !== typeof ee) return ee;
      try {
        return await Pe(ee)
      } catch (Ne) {
        throw new se("fetch", ee, {
          cause: Ne
        })
      }
    }
    let Re = null;

    function Le(ee) {
      Re = ee
    }
    async function me(ee, Pe, Ne) {
      const Me = Re,
        qe = null === Me ? 0 : performance.now();
      let ye, Ye = 0;
      try {
        const Pe = new Blob([ee.slice()], {
            type: "image/png"
          }),
          qe = createImageBitmap(Pe, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            imageOrientation: Ne
          });
        Ye = null === Me ? 0 : performance.now(), ye = await qe
      } catch (te) {
        throw new se("decode", null !== Pe && void 0 !== Pe ? Pe : `${ee.byteLength} bytes`, {
          cause: te
        })
      }
      if (null !== Me) try {
        Me({
          url: Pe,
          bytes: ee.byteLength,
          width: ye.width,
          height: ye.height,
          startMs: qe,
          returnedMs: Ye,
          resolvedMs: performance.now()
        })
      } catch (le) {
        console.warn("an image decode listener threw", le)
      }
      return ye
    }
    let he = null;
    const ue = new Map;
    let He = 1;
    const Xe = new Map,
      de = new Map,
      Ve = new Map;
    let Fe = null;

    function Se(ee) {
      var Pe;
      if (he = ee, null !== ee) {
        null === (Pe = ee.I5) || void 0 === Pe || Pe.call(ee, Ke);
        for (const [Pe, Ne] of ue) Ze(ee, Pe, Ne);
        ue.clear()
      }
    }

    function Ze(ee, Pe, Ne) {
      Xe.has(Pe) && void 0 !== ee.y_ ? ee.y_(Pe, Ne) : ee.N_(Pe, Ne)
    }

    function je(ee, Pe) {
      he ? Ze(he, ee, Pe) : ue.set(ee, Pe)
    }

    function Ke(ee) {
      const Pe = Xe.get(ee);
      void 0 === Pe || Pe.decoding || (Pe.decoding = !0, me(Pe.bytes, Pe.url, Pe.orientation).then((Ne => {
        Pe.decoding = !1, Xe.get(ee) === Pe ? (Pe.failures = 0, je(ee, Ne)) : Ne.close()
      }), (Ne => {
        Pe.decoding = !1, Pe.failures++, 1 === Pe.failures && console.warn(`shellImages: decoding image ${ee} again failed; trying again until it decodes`, Ne), setTimeout((() => {
          Ke(ee)
        }), Math.min(te * 2 ** (Pe.failures - 1), le))
      })))
    }

    function ze() {
      var ee;
      return "function" === typeof(null === (ee = he) || void 0 === ee ? void 0 : ee.fPe)
    }

    function We(ee, Pe, Ne) {
      const Me = he;
      if (void 0 === (null === Me || void 0 === Me ? void 0 : Me.fPe)) return null;
      const qe = He++;
      return Me.fPe(qe, Pe, Ne, ee), qe
    }

    function ke(ee) {
      const Pe = He++;
      return je(Pe, ee), Pe
    }
    async function De(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Me.y,
        qe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        ye = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (ye && "string" === typeof Pe && function() {
          if (null === Fe) {
            if ("undefined" === typeof window) return !1;
            let ee = new URLSearchParams(window.location.search).get("labAtlasReuse");
            if (null === ee) try {
              ee = window.localStorage.getItem("labAtlasReuse")
            } catch {}
            Fe = "off" !== ee
          }
          return Fe
        }()) {
        const Me = function(ee, Pe, Ne, Me) {
          const qe = `${Ne} ${ee}`,
            ye = de.get(qe);
          if (void 0 === ye) {
            const ye = {
              key: qe,
              holders: new Set([Me]),
              loaded: Je(ee, Pe, Ne, !0)
            };
            return de.set(qe, ye), ye.loaded.then((ee => {
              Ve.set(ee.id, ye)
            }), (() => {
              de.get(qe) === ye && de.delete(qe)
            })), ye.loaded
          }
          if (ye.holders.has(Me)) return null;
          return ye.holders.add(Me), ye.loaded.catch((() => Je(ee, Pe, Ne, !0)))
        }(Pe, Ne, qe, ee);
        if (null !== Me) return Me
      }
      return Je(Pe, Ne, qe, ye)
    }
    async function Je(ee, Pe, Ne, Me) {
      const te = "string" === typeof ee ? ee : null,
        le = await xe(ee, Pe),
        se = await me(le, te, Ne),
        {
          width: Qe,
          height: Re
        } = se,
        Le = He++;
      return Me && Qe * Re * 4 >= ((0, qe.i)() ? Ye : ye) && Xe.set(Le, {
        bytes: le.slice(),
        url: te,
        orientation: Ne,
        decoding: !1,
        failures: 0
      }), je(Le, se), {
        id: Le,
        width: Qe,
        height: Re
      }
    }

    function ve(ee, Pe) {
      const Ne = Ve.get(Pe);
      void 0 !== Ne && (!Ne.holders.delete(ee) || Ne.holders.size > 0) || Ae(Pe)
    }

    function pe(ee) {
      const Pe = Ve.get(ee);
      void 0 !== Pe && Pe.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${ee} is shared: releaseHeldImage releases it once its last holder does`) : Ae(ee)
    }

    function Ae(ee) {
      var Pe;
      const Ne = Ve.get(ee);
      void 0 !== Ne && (Ve.delete(ee), de.get(Ne.key) === Ne && de.delete(Ne.key)), Xe.delete(ee);
      const Me = ue.get(ee);
      if (Me) return Me.close(), void ue.delete(ee);
      null === (Pe = he) || void 0 === Pe || Pe.Y_(ee)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);