export const id = 272;
export const ids = [272];
export const modules = {
  38882: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => wU
    });
    var nU = eU(1527),
      FU = eU(1899),
      OU = eU(5462),
      pU = eU(5716),
      KU = eU(5611),
      TU = eU(1435);

    function wU(UU) {
      let {
        children: jU
      } = UU;
      const {
        t: eU
      } = (0, nU.P)();
      return (0, TU.jsxs)(pU.b, {
        className: "SocialMenuBox SocialMenuParty",
        children: [(0, TU.jsx)(KU.g, {
          label: (0, TU.jsxs)(TU.Fragment, {
            children: [(0, TU.jsx)(FU.c, {
              name: "user-group"
            }), " ", eU("socialBar:party")]
          })
        }), (0, TU.jsx)(OU.c, {}), jU]
      })
    }
  },
  38922: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => TU,
      d: () => wU,
      f: () => qU
    });
    var nU = eU(2083),
      FU = eU(460),
      OU = eU(1414);
    const pU = 60;
    let KU = !1;

    function TU(UU) {
      if (!(0, nU.g)(window.location.pathname)) return void UU();
      let jU = 0;
      const eU = () => {
        jU++, (0, nU.g)(window.location.pathname) && jU < pU ? requestAnimationFrame(eU) : ((0, nU.g)(window.location.pathname) && console.warn("Store: its URL stayed after it closed"), requestAnimationFrame(UU))
      };
      requestAnimationFrame(eU)
    }

    function wU(UU, jU) {
      let {
        forPage: eU
      } = jU;
      KU = eU, OU.d.closePage(FU.q.COSMETIC_SHOP), TU(UU)
    }

    function qU() {
      const UU = KU;
      return KU = !1, UU
    }
  },
  38871: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => wU
    });
    var nU = eU(70),
      FU = eU(15),
      OU = eU(1527),
      pU = eU(5122),
      KU = eU(4599),
      TU = eU(1435);

    function wU(UU) {
      var jU, eU;
      let {
        page: nU
      } = UU;
      const {
        t: pU
      } = (0, OU.P)(), {
        gameState: wU
      } = (0, FU.p)(["gameState"]), uU = null === (jU = (0, KU.n)()) || void 0 === jU || null === (eU = jU.pageTitles) || void 0 === eU ? void 0 : eU[nU];
      return void 0 === uU || "inGame" === wU ? null : (0, TU.jsx)(qU, {
        text: pU(uU)
      })
    }

    function qU(UU) {
      let {
        text: jU
      } = UU;
      const eU = (0, nU.useRef)(null);
      return (0, pU.d)(eU, {
        minScale: .7,
        tooLong: "hide"
      }), (0, TU.jsx)("h1", {
        ref: eU,
        className: "HomeDesignPageTitle",
        children: jU
      })
    }
  },
  38877: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);