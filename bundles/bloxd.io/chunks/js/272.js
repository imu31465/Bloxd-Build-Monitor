export const id = 272;
export const ids = [272];
export const modules = {
  38617: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => yk
    });
    var rk = jk(1528),
      Yk = jk(1867),
      Qk = jk(5358),
      wk = jk(5580),
      Tk = jk(5503),
      ck = jk(1413);

    function yk(kk) {
      let {
        children: Rk
      } = kk;
      const {
        t: jk
      } = (0, rk.D)();
      return (0, ck.jsxs)(wk.c, {
        className: "SocialMenuBox SocialMenuParty",
        children: [(0, ck.jsx)(Tk.f, {
          label: (0, ck.jsxs)(ck.Fragment, {
            children: [(0, ck.jsx)(Yk.e, {
              name: "user-group"
            }), " ", jk("socialBar:party")]
          })
        }), (0, ck.jsx)(Qk.c, {}), Rk]
      })
    }
  },
  38659: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => ck,
      d: () => yk,
      e: () => Uk
    });
    var rk = jk(2075),
      Yk = jk(460),
      Qk = jk(1386);
    const wk = 60;
    let Tk = !1;

    function ck(kk) {
      if (!(0, rk.m)(window.location.pathname)) return void kk();
      let Rk = 0;
      const jk = () => {
        Rk++, (0, rk.m)(window.location.pathname) && Rk < wk ? requestAnimationFrame(jk) : ((0, rk.m)(window.location.pathname) && console.warn("Store: its URL stayed after it closed"), requestAnimationFrame(kk))
      };
      requestAnimationFrame(jk)
    }

    function yk() {
      Tk = !0, Qk.g.closePage(Yk.r.COSMETIC_SHOP)
    }

    function Uk() {
      const kk = Tk;
      return Tk = !1, kk
    }
  },
  38674: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Ak
    });
    var rk = jk(76),
      Yk = jk(7294),
      Qk = jk(961),
      wk = jk(4742),
      Tk = jk(1888);
    const ck = 2e3,
      yk = 5e3,
      Uk = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];

    function Ak(kk) {
      const Rk = (0, Tk.z)(),
        Ak = kk && !Rk;
      (0, rk.useEffect)((() => {
        if (!Ak) return;
        let kk = null,
          Rk = null,
          rk = null;
        const Tk = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, wk.getBillingClient)().purchaseUnderWay,
          Ck = () => {
            var jk;
            null === (jk = rk) || void 0 === jk || jk(), rk = null, null !== kk && (clearTimeout(kk), kk = null), null !== Rk && (clearTimeout(Rk), Rk = null)
          },
          Ek = () => {
            (0, Yk.n)(!1), (0, Yk.m)(!1), Ck(), kk = setTimeout((() => {
              kk = null, rk = (0, Qk.d)((() => {
                rk = null, Tk() ? Ek() : ((0, Yk.n)(!0), Rk = setTimeout((() => {
                  Rk = null, rk = (0, Qk.d)((() => {
                    rk = null, Tk() ? Ek() : (0, Yk.m)(!0)
                  }))
                }), yk - ck), Promise.resolve().then((() => jk(7281))).then((kk => {
                  kk.startBackgroundGameSetup()
                }), (kk => {
                  console.warn("Background game setup: its chunk failed to load", kk)
                })))
              }))
            }), ck)
          };
        for (const jk of Uk) window.addEventListener(jk, Ek, {
          capture: !0,
          passive: !0
        });
        return Ek(), () => {
          for (const kk of Uk) window.removeEventListener(kk, Ek, {
            capture: !0
          });
          Ck(), (0, Yk.n)(!1), (0, Yk.m)(!1)
        }
      }), [Ak])
    }
  },
  38606: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => yk
    });
    var rk = jk(76),
      Yk = jk(21),
      Qk = jk(1528),
      wk = jk(5029),
      Tk = jk(4553),
      ck = jk(1413);

    function yk(kk) {
      var Rk, jk;
      let {
        page: rk
      } = kk;
      const {
        t: wk
      } = (0, Qk.D)(), {
        gameState: yk
      } = (0, Yk.p)(["gameState"]), Ak = null === (Rk = (0, Tk.n)()) || void 0 === Rk || null === (jk = Rk.pageTitles) || void 0 === jk ? void 0 : jk[rk];
      return void 0 === Ak || "inGame" === yk ? null : (0, ck.jsx)(Uk, {
        text: wk(Ak)
      })
    }

    function Uk(kk) {
      let {
        text: Rk
      } = kk;
      const jk = (0, rk.useRef)(null);
      return (0, wk.e)(jk, {
        minScale: .7,
        tooLong: "hide"
      }), (0, ck.jsx)("h1", {
        ref: jk,
        className: "HomeDesignPageTitle",
        children: Rk
      })
    }
  },
  38610: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);