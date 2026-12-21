export const id = 354;
export const ids = [354];
export const modules = {
  44068: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Sk,
      g: () => Ck,
      i: () => Ik,
      j: () => lk,
      l: () => dk,
      p: () => qk
    });
    var rk = jk(900),
      Yk = jk(21),
      Qk = jk(29),
      wk = jk(5876),
      Tk = jk(1663),
      ck = jk(39010),
      yk = jk(993),
      Uk = jk(117),
      Ak = jk(891);

    function Ck() {
      var kk;
      const Rk = (0, wk.E)(),
        jk = function(kk, Rk) {
          return {
            sampleCount: kk.antiAliasing ? 4 : 1,
            n: (0, wk.t)(kk.pixelScale, Rk),
            pixelated: (0, wk.p)(kk.pixelSmoothing)
          }
        }(Yk.c.get("clientEscMenuOptions"), Rk);
      return jk.sampleCount > 1 && (0, ck.d)() && (jk.sampleCount = 1), jk.n = null !== (kk = (0, ck.p)()) && void 0 !== kk ? kk : jk.n, rk.l.includes((0, Uk.getSoftwareRenderer)()) && (jk.sampleCount = 1, jk.n = Math.max(jk.n, (0, wk.t)(Ak.s.pixelScale, Rk))), jk
    }
    let Ek = null,
      Gk = null;
    const Lk = new Set;
    let Dk = null;

    function bk() {
      for (const kk of Lk) kk()
    }

    function Bk() {
      if (null === Ek) {
        const kk = document.createElement("div");
        kk.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", kk.setAttribute("aria-hidden", "true"), document.body.append(kk), Gk = kk, Ek = new wk.c(kk, bk)
      }
      return Ek
    }

    function Ik(kk) {
      const Rk = (0, wk.j)(),
        [jk, rk] = Bk().size(Rk);
      return (0, wk.g)(jk, rk, Rk, kk.n)
    }

    function dk(kk) {
      var Rk, jk, rk, Yk;
      const Qk = (0, wk.j)(),
        [ck, yk] = Bk().size(Qk);
      if (ck <= 0 || yk <= 0) return null;
      const Uk = (0, wk.g)(ck, yk, Qk, Ck().n);
      return (0, wk.f)(kk, Uk), kk.style.left = `${null!==(Rk=null===(jk=Dk)||void 0===jk?void 0:jk.rect.left)&&void 0!==Rk?Rk:0}px`, kk.style.top = `${null!==(rk=null===(Yk=Dk)||void 0===Yk?void 0:Yk.rect.top)&&void 0!==rk?rk:0}px`, (0, Tk.sb)(kk.style, Dk), Uk
    }

    function lk(kk) {
      Dk = kk, Bk(), (0, Tk.lb)(Gk.style, kk, ""), bk()
    }

    function Sk(kk, Rk) {
      kk.style.imageRendering = (0, wk.F)(Rk.pixelated)
    }

    function qk(kk, Rk) {
      const jk = (0, Qk.p)("appManagerUpdated|clientEscMenuOptions", (() => {
          Sk(kk, Ck()), Rk()
        })),
        rk = (0, ck.z)(Rk),
        Yk = (0, yk.o)(Rk);
      return Bk(), Lk.add(Rk), () => {
        jk(), rk(), Yk(), Lk.delete(Rk)
      }
    }
  },
  44125: (kk, Rk, jk) => {
    jk.d(Rk, {
      A: () => ak,
      b: () => yk,
      f: () => Sk,
      i: () => Uk,
      j: () => Fk,
      l: () => Ek,
      o: () => zk,
      s: () => pk,
      w: () => Zk,
      z: () => tk
    });
    var rk = jk(3373),
      Yk = jk(5832);
    const Qk = 8388608,
      wk = 65536;
    const Tk = 1e3,
      ck = 3e4;
    class yk extends Error {
      constructor(kk, Rk, jk) {
        super(`${"fetch"===kk?"fetching":"decoding"} ${Rk} failed`, jk), this.stage = kk, this.source = Rk, this.name = "ShellImageError"
      }
    }
    async function Uk(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rk.E,
        jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return Gk(await Ak(kk, Rk), "string" === typeof kk ? kk : null, jk)
    }
    async function Ak(kk, Rk) {
      if ("string" !== typeof kk) return kk;
      try {
        return await Rk(kk)
      } catch (jk) {
        throw new yk("fetch", kk, {
          cause: jk
        })
      }
    }
    let Ck = null;

    function Ek(kk) {
      Ck = kk
    }
    async function Gk(kk, Rk, jk) {
      const rk = Ck,
        Yk = null === rk ? 0 : performance.now();
      let Qk, wk = 0;
      try {
        const Rk = new Blob([kk.slice()], {
            type: "image/png"
          }),
          Yk = createImageBitmap(Rk, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            imageOrientation: jk
          });
        wk = null === rk ? 0 : performance.now(), Qk = await Yk
      } catch (Tk) {
        throw new yk("decode", null !== Rk && void 0 !== Rk ? Rk : `${kk.byteLength} bytes`, {
          cause: Tk
        })
      }
      if (null !== rk) try {
        rk({
          url: Rk,
          bytes: kk.byteLength,
          width: Qk.width,
          height: Qk.height,
          startMs: Yk,
          returnedMs: wk,
          resolvedMs: performance.now()
        })
      } catch (ck) {
        console.warn("an image decode listener threw", ck)
      }
      return Qk
    }
    let Lk = null;
    const Dk = new Map;
    let bk = 1;
    const Bk = new Map,
      Ik = new Map,
      dk = new Map;
    let lk = null;

    function Sk(kk) {
      var Rk;
      if (Lk = kk, null !== kk) {
        null === (Rk = kk.B5) || void 0 === Rk || Rk.call(kk, Kk);
        for (const [Rk, jk] of Dk) qk(kk, Rk, jk);
        Dk.clear()
      }
    }

    function qk(kk, Rk, jk) {
      Bk.has(Rk) && void 0 !== kk.J9 ? kk.J9(Rk, jk) : kk.o5(Rk, jk)
    }

    function nk(kk, Rk) {
      Lk ? qk(Lk, kk, Rk) : Dk.set(kk, Rk)
    }

    function Kk(kk) {
      const Rk = Bk.get(kk);
      void 0 === Rk || Rk.decoding || (Rk.decoding = !0, Gk(Rk.bytes, Rk.url, Rk.orientation).then((jk => {
        Rk.decoding = !1, Bk.get(kk) === Rk ? (Rk.failures = 0, nk(kk, jk)) : jk.close()
      }), (jk => {
        Rk.decoding = !1, Rk.failures++, 1 === Rk.failures && console.warn(`shellImages: decoding image ${kk} again failed; trying again until it decodes`, jk), setTimeout((() => {
          Kk(kk)
        }), Math.min(Tk * 2 ** (Rk.failures - 1), ck))
      })))
    }

    function ak() {
      var kk;
      return "function" === typeof(null === (kk = Lk) || void 0 === kk ? void 0 : kk.Tjk)
    }

    function pk(kk, Rk, jk) {
      const rk = Lk;
      if (void 0 === (null === rk || void 0 === rk ? void 0 : rk.Tjk)) return null;
      const Yk = bk++;
      return rk.Tjk(Yk, Rk, jk, kk), Yk
    }

    function zk(kk) {
      const Rk = bk++;
      return nk(Rk, kk), Rk
    }
    async function Fk(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rk.E,
        Yk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        Qk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (Qk && "string" === typeof Rk && function() {
          if (null === lk) {
            if ("undefined" === typeof window) return !1;
            let kk = new URLSearchParams(window.location.search).get("labAtlasReuse");
            if (null === kk) try {
              kk = window.localStorage.getItem("labAtlasReuse")
            } catch {}
            lk = "off" !== kk
          }
          return lk
        }()) {
        const rk = function(kk, Rk, jk, rk) {
          const Yk = `${jk} ${kk}`,
            Qk = Ik.get(Yk);
          if (void 0 === Qk) {
            const Qk = {
              key: Yk,
              holders: new Set([rk]),
              loaded: Hk(kk, Rk, jk, !0)
            };
            return Ik.set(Yk, Qk), Qk.loaded.then((kk => {
              dk.set(kk.id, Qk)
            }), (() => {
              Ik.get(Yk) === Qk && Ik.delete(Yk)
            })), Qk.loaded
          }
          if (Qk.holders.has(rk)) return null;
          return Qk.holders.add(rk), Qk.loaded.catch((() => Hk(kk, Rk, jk, !0)))
        }(Rk, jk, Yk, kk);
        if (null !== rk) return rk
      }
      return Hk(Rk, jk, Yk, Qk)
    }
    async function Hk(kk, Rk, jk, rk) {
      const Tk = "string" === typeof kk ? kk : null,
        ck = await Ak(kk, Rk),
        yk = await Gk(ck, Tk, jk),
        {
          width: Uk,
          height: Ck
        } = yk,
        Ek = bk++;
      return rk && Uk * Ck * 4 >= ((0, Yk.m)() ? wk : Qk) && Bk.set(Ek, {
        bytes: ck.slice(),
        url: Tk,
        orientation: jk,
        decoding: !1,
        failures: 0
      }), nk(Ek, yk), {
        id: Ek,
        width: Uk,
        height: Ck
      }
    }

    function Zk(kk, Rk) {
      const jk = dk.get(Rk);
      void 0 !== jk && (!jk.holders.delete(kk) || jk.holders.size > 0) || Xk(Rk)
    }

    function tk(kk) {
      const Rk = dk.get(kk);
      void 0 !== Rk && Rk.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${kk} is shared: releaseHeldImage releases it once its last holder does`) : Xk(kk)
    }

    function Xk(kk) {
      var Rk;
      const jk = dk.get(kk);
      void 0 !== jk && (dk.delete(kk), Ik.get(jk.key) === jk && Ik.delete(jk.key)), Bk.delete(kk);
      const rk = Dk.get(kk);
      if (rk) return rk.close(), void Dk.delete(kk);
      null === (Rk = Lk) || void 0 === Rk || Rk.i9(kk)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);