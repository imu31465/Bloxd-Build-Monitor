export const id = 272;
export const ids = [272];
export const modules = {
  38416: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => se
    });
    var Me = Ne(1535),
      qe = Ne(1874),
      ye = Ne(5379),
      Ye = Ne(5643),
      te = Ne(5531),
      le = Ne(1411);

    function se(ee) {
      let {
        children: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Me.D)();
      return (0, le.jsxs)(Ye.b, {
        className: "SocialMenuBox SocialMenuParty",
        children: [(0, le.jsx)(te.f, {
          label: (0, le.jsxs)(le.Fragment, {
            children: [(0, le.jsx)(qe.b, {
              name: "user-group"
            }), " ", Ne("socialBar:party")]
          })
        }), (0, le.jsx)(ye.c, {}), Pe]
      })
    }
  },
  38462: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => le,
      h: () => se,
      l: () => Qe
    });
    var Me = Ne(2072),
      qe = Ne(449),
      ye = Ne(1381);
    const Ye = 60;
    let te = !1;

    function le(ee) {
      if (!(0, Me.g)(window.location.pathname)) return void ee();
      let Pe = 0;
      const Ne = () => {
        Pe++, (0, Me.g)(window.location.pathname) && Pe < Ye ? requestAnimationFrame(Ne) : ((0, Me.g)(window.location.pathname) && console.warn("Store: its URL stayed after it closed"), requestAnimationFrame(ee))
      };
      requestAnimationFrame(Ne)
    }

    function se() {
      te = !0, ye.h.closePage(qe.k.COSMETIC_SHOP)
    }

    function Qe() {
      const ee = te;
      return te = !1, ee
    }
  },
  38471: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => xe
    });
    var Me = Ne(64),
      qe = Ne(7312),
      ye = Ne(948),
      Ye = Ne(4724),
      te = Ne(1889);
    const le = 2e3,
      se = 5e3,
      Qe = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];

    function xe(ee) {
      const Pe = (0, te.v)(),
        xe = ee && !Pe;
      (0, Me.useEffect)((() => {
        if (!xe) return;
        let ee = null,
          Pe = null,
          Me = null;
        const te = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, Ye.getBillingClient)().purchaseUnderWay,
          Re = () => {
            var Ne;
            null === (Ne = Me) || void 0 === Ne || Ne(), Me = null, null !== ee && (clearTimeout(ee), ee = null), null !== Pe && (clearTimeout(Pe), Pe = null)
          },
          Le = () => {
            (0, qe.k)(!1), (0, qe.j)(!1), Re(), ee = setTimeout((() => {
              ee = null, Me = (0, ye.d)((() => {
                Me = null, te() ? Le() : ((0, qe.k)(!0), Pe = setTimeout((() => {
                  Pe = null, Me = (0, ye.d)((() => {
                    Me = null, te() ? Le() : (0, qe.j)(!0)
                  }))
                }), se - le), Promise.resolve().then((() => Ne(7308))).then((ee => {
                  ee.startBackgroundGameSetup()
                }), (ee => {
                  console.warn("Background game setup: its chunk failed to load", ee)
                })))
              }))
            }), le)
          };
        for (const Ne of Qe) window.addEventListener(Ne, Le, {
          capture: !0,
          passive: !0
        });
        return Le(), () => {
          for (const ee of Qe) window.removeEventListener(ee, Le, {
            capture: !0
          });
          Re(), (0, qe.k)(!1), (0, qe.j)(!1)
        }
      }), [xe])
    }
  },
  38399: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => se
    });
    var Me = Ne(64),
      qe = Ne(23),
      ye = Ne(1535),
      Ye = Ne(5023),
      te = Ne(4525),
      le = Ne(1411);

    function se(ee) {
      var Pe, Ne;
      let {
        page: Me
      } = ee;
      const {
        t: Ye
      } = (0, ye.D)(), {
        gameState: se
      } = (0, qe.m)(["gameState"]), xe = null === (Pe = (0, te.p)()) || void 0 === Pe || null === (Ne = Pe.pageTitles) || void 0 === Ne ? void 0 : Ne[Me];
      return void 0 === xe || "inGame" === se ? null : (0, le.jsx)(Qe, {
        text: Ye(xe)
      })
    }

    function Qe(ee) {
      let {
        text: Pe
      } = ee;
      const Ne = (0, Me.useRef)(null);
      return (0, Ye.b)(Ne, {
        minScale: .7,
        tooLong: "hide"
      }), (0, le.jsx)("h1", {
        ref: Ne,
        className: "HomeDesignPageTitle",
        children: Pe
      })
    }
  },
  38408: () => {}
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);