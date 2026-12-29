export const id = 349;
export const ids = [349];
export const modules = {
  44980: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Sk,
      e: () => ck,
      g: () => xk,
      h: () => Pk,
      j: () => Jk,
      m: () => Kk
    });
    const Xk = 4,
      Sk = 1e4;
    let Tk = 0,
      wk = 0,
      ik = 0,
      Gk = 0,
      Vk = 0,
      Yk = 0,
      dk = !1;
    const uk = [];

    function Kk(kk) {
      uk.push(kk), Qk()
    }

    function Qk() {
      if (!dk) {
        dk = !0;
        try {
          for (; Yk < Xk && uk.length > 0;) {
            const kk = uk.shift();
            Yk++;
            let ek = !1;
            const Ck = () => {
                ek || (ek = !0, clearTimeout(Xk), Yk--, Qk())
              },
              Xk = setTimeout(Ck, Sk);
            kk(Ck)
          }
        } finally {
          dk = !1
        }
      }
    }

    function Jk(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      Tk += Ck, wk += Ck * kk, ik += Ck * ek
    }

    function Pk() {
      Gk++
    }

    function xk() {
      Vk++
    }

    function ck() {
      return {
        keptImages: Tk,
        keptImageKiB: Math.round(wk / 1024),
        keptDecodedKiB: Math.round(ik / 1024),
        imageRedecodes: Gk,
        imageRedecodeFailures: Vk
      }
    }
  },
  44865: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Rk,
      e: () => uk,
      g: () => Ak,
      i: () => Uk,
      k: () => yk,
      l: () => lk
    });
    var Xk = Ck(879),
      Sk = Ck(21),
      Tk = Ck(26),
      wk = Ck(6623),
      ik = Ck(1635),
      Gk = Ck(40011),
      Vk = Ck(963),
      Yk = Ck(116),
      dk = Ck(872);

    function uk() {
      var kk;
      const ek = (0, wk.M)(),
        Ck = function(kk, ek) {
          return {
            sampleCount: kk.antiAliasing ? 4 : 1,
            n: (0, wk.E)(kk.pixelScale, ek),
            pixelated: (0, wk.C)(kk.pixelSmoothing)
          }
        }(Sk.b.get("clientEscMenuOptions"), ek);
      return Ck.sampleCount > 1 && (0, Gk.c)() && (Ck.sampleCount = 1), Ck.n = null !== (kk = (0, Gk.u)()) && void 0 !== kk ? kk : Ck.n, Xk.e.includes((0, Yk.getSoftwareRenderer)()) && (Ck.sampleCount = 1, Ck.n = Math.max(Ck.n, (0, wk.E)(dk.u.pixelScale, ek))), Ck
    }
    let Kk = null,
      Qk = null;
    const Jk = new Set;
    let Pk = null;

    function xk() {
      for (const kk of Jk) kk()
    }

    function ck() {
      if (null === Kk) {
        const kk = document.createElement("div");
        kk.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", kk.setAttribute("aria-hidden", "true"), document.body.append(kk), Qk = kk, Kk = new wk.e(kk, xk)
      }
      return Kk
    }

    function Ak(kk) {
      const ek = (0, wk.o)(),
        [Ck, Xk] = ck().size(ek);
      return (0, wk.l)(Ck, Xk, ek, kk.n)
    }

    function yk(kk) {
      var ek, Ck, Xk, Sk;
      const Tk = (0, wk.o)(),
        [Gk, Vk] = ck().size(Tk);
      if (Gk <= 0 || Vk <= 0) return null;
      const Yk = (0, wk.l)(Gk, Vk, Tk, uk().n);
      return (0, wk.h)(kk, Yk), kk.style.left = `${null!==(ek=null===(Ck=Pk)||void 0===Ck?void 0:Ck.rect.left)&&void 0!==ek?ek:0}px`, kk.style.top = `${null!==(Xk=null===(Sk=Pk)||void 0===Sk?void 0:Sk.rect.top)&&void 0!==Xk?Xk:0}px`, (0, ik.Db)(kk.style, Pk), Yk
    }

    function Uk(kk) {
      Pk = kk, ck(), (0, ik.ub)(Qk.style, kk, ""), xk()
    }

    function Rk(kk, ek) {
      kk.style.imageRendering = (0, wk.Q)(ek.pixelated)
    }

    function lk(kk, ek) {
      const Ck = (0, Tk.l)("appManagerUpdated|clientEscMenuOptions", (() => {
          Rk(kk, uk()), ek()
        })),
        Xk = (0, Gk.E)(ek),
        Sk = (0, Vk.p)(ek);
      return ck(), Jk.add(ek), () => {
        Ck(), Xk(), Sk(), Jk.delete(ek)
      }
    }
  },
  44948: (kk, ek, Ck) => {
    Ck.d(ek, {
      B: () => Ok,
      b: () => Ak,
      d: () => Uk,
      e: () => tk,
      f: () => Rk,
      g: () => Bk,
      k: () => nk,
      n: () => hk,
      r: () => Nk,
      t: () => gk,
      u: () => ke,
      y: () => ee
    });
    var Xk = Ck(3577),
      Sk = Ck(1644),
      Tk = Ck(44950),
      wk = Ck(1244),
      ik = Ck(814),
      Gk = Ck(44956),
      Vk = Ck(6506),
      Yk = Ck(6516),
      dk = Ck(44980),
      uk = Ck(40024);
    const Kk = 8388608,
      Qk = 65536;
    const Jk = 1e3,
      Pk = 3e4,
      xk = dk.c,
      ck = 2,
      Ak = 6e4,
      yk = 2;
    class Uk extends Error {
      constructor(kk, ek, Ck) {
        super(`${"fetch"===kk?"fetching":"decoding"} ${ek} failed`, Ck), this.stage = kk, this.source = ek, this.name = "ShellImageError"
      }
    }
    async function Rk(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xk.E,
        Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return fk(await lk(kk, ek), "string" === typeof kk ? kk : null, Ck)
    }
    async function lk(kk, ek) {
      if ("string" !== typeof kk) return kk;
      try {
        return await ek(kk)
      } catch (Ck) {
        throw new Uk("fetch", kk, {
          cause: Ck
        })
      }
    }
    let pk = null;

    function nk(kk) {
      pk = kk
    }
    async function fk(kk, ek, Ck) {
      const Xk = pk,
        Sk = null === Xk ? 0 : performance.now();
      let Tk, wk = 0;
      try {
        const ek = new Blob([kk.slice()], {
            type: "image/png"
          }),
          Sk = createImageBitmap(ek, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            imageOrientation: Ck
          });
        wk = null === Xk ? 0 : performance.now(), Tk = await Sk
      } catch (ik) {
        throw new Uk("decode", null !== ek && void 0 !== ek ? ek : `${kk.byteLength} bytes`, {
          cause: ik
        })
      }
      if (null !== Xk) try {
        Xk({
          url: ek,
          bytes: kk.byteLength,
          width: Tk.width,
          height: Tk.height,
          startMs: Sk,
          returnedMs: wk,
          resolvedMs: performance.now()
        })
      } catch (Gk) {
        console.warn("an image decode listener threw", Gk)
      }
      return Tk
    }
    async function Zk(kk, ek, Ck) {
      const Xk = URL.createObjectURL(new Blob([kk.slice()], {
        type: "image/png"
      }));
      try {
        const kk = new Image;
        return kk.src = Xk, await kk.decode(), await createImageBitmap(kk, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: Ck
        })
      } catch (Sk) {
        throw new Uk("decode", null !== ek && void 0 !== ek ? ek : `${kk.byteLength} bytes`, {
          cause: Sk
        })
      } finally {
        URL.revokeObjectURL(Xk)
      }
    }
    let ak = null;
    const qk = new Map;
    let bk = 1;
    const rk = new Map;

    function Mk(kk) {
      if ("undefined" === typeof window) return null;
      const ek = new URLSearchParams(window.location.search).get(kk);
      if (null !== ek) return ek;
      try {
        return window.localStorage.getItem(kk)
      } catch {
        return null
      }
    }

    function jk() {
      var kk;
      if (void 0 === (null === (kk = ak) || void 0 === kk ? void 0 : kk.aek) || (0, Yk.k)()) return !1;
      const ek = Mk("labImageLevels");
      return "on" === ek || "off" === ek ? "on" === ek : (0, uk.d)()
    }
    let Lk = !1;
    async function zk(kk, ek, Ck) {
      if (!jk()) return null;
      const Xk = Lk ? null : new Gk.d,
        Vk = await (0, Tk.n)(kk, "flipY" === ek, Ck.bleed, Xk).catch((kk => (console.warn("[shellImages] an image's levels couldn't be asked for; it loads as a bitmap", kk), "not_sent")));
      return "string" === typeof Vk ? (function(kk, ek) {
        Lk || null === ek || (Lk = !0, console.warn(`[shellImages] an image loads without its mip levels, which the GPU draws: ${kk} (said once a page)`), (0, Sk.logClientLineFromEveryPage)("image_levels_missing", {
          ...(0, wk.d)(),
          why: kk,
          site: ik.siteUsed,
          ...ek.report((0, Tk.i)())
        }))
      }(Vk, Xk), null) : (null === Xk || void 0 === Xk || Xk.end(), Dk(Vk))
    }

    function hk(kk) {
      return jk() ? Dk(kk()) : null
    }

    function Dk(kk) {
      var ek;
      let {
        width: Ck,
        height: Xk,
        texels: Sk
      } = kk;
      if (void 0 === (null === (ek = ak) || void 0 === ek ? void 0 : ek.aek)) return null;
      const Tk = bk++;
      return ak.aek(Tk, Ck, Xk, Sk), {
        id: Tk,
        width: Ck,
        height: Xk
      }
    }
    const Ek = new Map,
      sk = new Map;
    let Ik = null;

    function tk(kk) {
      var ek;
      if (ak = kk, null !== kk) {
        null === (ek = kk.YF) || void 0 === ek || ek.call(kk, vk), jk() && (0, Tk.q)();
        for (const [ek, Ck] of qk) Wk(kk, ek, Ck);
        qk.clear()
      }
    }

    function Wk(kk, ek, Ck) {
      rk.has(ek) && void 0 !== kk.u4 ? kk.u4(ek, Ck) : kk.G9(ek, Ck)
    }

    function Hk(kk, ek) {
      ak ? Wk(ak, kk, ek) : qk.set(kk, ek)
    }

    function vk(kk) {
      const ek = rk.get(kk);
      void 0 !== ek && (ek.wanted = !0, mk(kk, ek))
    }

    function mk(kk, ek) {
      if (ek.trying || !ek.wanted || rk.get(kk) !== ek) return;
      const Ck = function(kk) {
        const ek = null === kk.rederive && "function" === typeof Image && "undefined" !== typeof URL && "function" === typeof URL.createObjectURL,
          Ck = ek && kk.failures >= yk && kk.failures % 2 === 0 ? "image" : "blob";
        if (kk.unsettled[Ck] < ck) return Ck;
        const Xk = "image" === Ck ? "blob" : "image";
        return ("blob" === Xk || ek) && kk.unsettled[Xk] < ck ? Xk : null
      }(ek);
      null !== Ck ? (ek.trying = !0, (0, dk.m)((Xk => {
        rk.get(kk) === ek && ek.wanted ? function(kk, ek, Ck, Xk) {
          ek.unsettled[Ck]++;
          let Sk = !1;
          const Tk = setTimeout((() => {
              ik(new Error(`unsettled after ${xk} ms`))
            }), xk),
            wk = () => !Sk && (Sk = !0, clearTimeout(Tk), ek.trying = !1, Xk(), !0),
            ik = Ck => {
              wk() && rk.get(kk) === ek && ek.wanted && (ek.failures++, (0, dk.g)(), 1 === ek.failures && console.warn(`shellImages: decoding image ${kk} again failed; trying again until it decodes`, Ck), setTimeout((() => {
                mk(kk, ek)
              }), Math.min(Jk * 2 ** (ek.failures - 1), Pk)))
            };
          let Gk = !0;
          const Vk = () => {
              Gk && (Gk = !1, ek.unsettled[Ck]--, ek.blocked && (ek.blocked = !1, mk(kk, ek)))
            },
            Yk = setTimeout(Vk, Ak),
            uk = () => {
              clearTimeout(Yk), Vk()
            };
          (async function(kk, ek) {
            if (null !== kk.rederive) return kk.rederive();
            return ("image" === ek ? Zk : fk)(kk.bytes, kk.url, kk.orientation)
          })(ek, Ck).then((Ck => {
            wk(), rk.get(kk) === ek && ek.wanted ? (ek.wanted = !1, ek.failures = 0, (0, dk.h)(), Hk(kk, Ck)) : Ck.close(), uk()
          }), (kk => {
            ik(kk), uk()
          }))
        }(kk, ek, Ck, Xk) : (ek.trying = !1, Xk())
      }))) : ek.blocked = !0
    }

    function Ok() {
      var kk;
      return "function" === typeof(null === (kk = ak) || void 0 === kk ? void 0 : kk.qek)
    }

    function gk(kk, ek, Ck) {
      const Xk = ak;
      if (void 0 === (null === Xk || void 0 === Xk ? void 0 : Xk.qek)) return null;
      const Sk = bk++;
      return Xk.qek(Sk, ek, Ck, kk), Sk
    }

    function Nk(kk, ek, Ck, Xk) {
      const Sk = bk++;
      if ((0, Yk.k)()) {
        const Tk = kk.width * kk.height * 4;
        rk.set(Sk, {
          bytes: ek,
          rederive: Ck,
          decodedBytes: Tk,
          url: Xk,
          orientation: "none",
          wanted: !1,
          trying: !1,
          unsettled: {
            blob: 0,
            image: 0
          },
          blocked: !1,
          failures: 0
        }), (0, dk.j)(ek.byteLength, Tk)
      }
      return Hk(Sk, kk), Sk
    }
    async function Bk(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Xk.E,
        Sk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        Tk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        wk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      if (Tk && "string" === typeof ek && function() {
          if (null === Ik) {
            if ("undefined" === typeof window) return !1;
            Ik = "off" !== Mk("labAtlasReuse")
          }
          return Ik
        }()) {
        const Xk = function(kk, ek, Ck, Xk) {
          const Sk = `${Ck} ${kk}`,
            Tk = Ek.get(Sk);
          if (void 0 === Tk) {
            const Tk = {
              key: Sk,
              holders: new Set([Xk]),
              loaded: Fk(kk, ek, Ck, !0)
            };
            return Ek.set(Sk, Tk), Tk.loaded.then((kk => {
              sk.set(kk.id, Tk)
            }), (() => {
              Ek.get(Sk) === Tk && Ek.delete(Sk)
            })), Tk.loaded
          }
          if (Tk.holders.has(Xk)) return null;
          return Tk.holders.add(Xk), Tk.loaded.catch((() => Fk(kk, ek, Ck, !0)))
        }(ek, Ck, Sk, kk);
        if (null !== Xk) return Xk
      }
      return Fk(ek, Ck, Sk, Tk, wk)
    }
    async function Fk(kk, ek, Ck, Xk) {
      let Sk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const Tk = "string" === typeof kk ? kk : null,
        wk = await lk(kk, ek),
        ik = null === Sk ? null : await zk(wk, Ck, Sk);
      if (null !== ik) return ik;
      const Gk = await fk(wk, Tk, Ck),
        {
          width: uk,
          height: Jk
        } = Gk,
        Pk = bk++,
        xk = uk * Jk * 4;
      if (Xk && xk >= ((0, Vk.e)() ? Qk : Kk) || (0, Yk.k)()) {
        const kk = 0 === wk.byteOffset && wk.byteLength === wk.buffer.byteLength ? wk : wk.slice();
        rk.set(Pk, {
          bytes: kk,
          rederive: null,
          decodedBytes: xk,
          url: Tk,
          orientation: Ck,
          wanted: !1,
          trying: !1,
          unsettled: {
            blob: 0,
            image: 0
          },
          blocked: !1,
          failures: 0
        }), (0, dk.j)(kk.byteLength, xk)
      }
      return Hk(Pk, Gk), {
        id: Pk,
        width: uk,
        height: Jk
      }
    }

    function ke(kk, ek) {
      const Ck = sk.get(ek);
      void 0 !== Ck && (!Ck.holders.delete(kk) || Ck.holders.size > 0) || Ce(ek)
    }

    function ee(kk) {
      const ek = sk.get(kk);
      void 0 !== ek && ek.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${kk} is shared: releaseHeldImage releases it once its last holder does`) : Ce(kk)
    }

    function Ce(kk) {
      var ek;
      const Ck = sk.get(kk);
      void 0 !== Ck && (sk.delete(kk), Ek.get(Ck.key) === Ck && Ek.delete(Ck.key)),
        function(kk) {
          const ek = rk.get(kk);
          void 0 !== ek && (rk.delete(kk), (0, dk.j)(ek.bytes.byteLength, ek.decodedBytes, -1))
        }(kk);
      const Xk = qk.get(kk);
      if (Xk) return Xk.close(), void qk.delete(kk);
      null === (ek = ak) || void 0 === ek || ek.q4(kk)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);