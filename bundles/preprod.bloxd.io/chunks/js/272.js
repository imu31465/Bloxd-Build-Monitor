export const id = 272;
export const ids = [272];
export const modules = {
  38480: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => aO
    });
    var TO = MO(1489),
      SO = MO(1844),
      HO = MO(5293),
      IO = MO(5512),
      uO = MO(5438),
      kO = MO(1386);

    function aO(OO) {
      let {
        children: DO
      } = OO;
      const {
        t: MO
      } = (0, TO.E)();
      return (0, kO.jsxs)(IO.b, {
        className: "SocialMenuBox SocialMenuParty",
        children: [(0, kO.jsx)(uO.d, {
          label: (0, kO.jsxs)(kO.Fragment, {
            children: [(0, kO.jsx)(SO.b, {
              name: "user-group"
            }), " ", MO("socialBar:party")]
          })
        }), (0, kO.jsx)(HO.d, {}), DO]
      })
    }
  },
  38469: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => aO
    });
    var TO = MO(63),
      SO = MO(13),
      HO = MO(1489),
      IO = MO(4951),
      uO = MO(4464),
      kO = MO(1386);

    function aO(OO) {
      var DO, MO;
      let {
        page: TO
      } = OO;
      const {
        t: IO
      } = (0, HO.E)(), {
        gameState: aO
      } = (0, SO.n)(["gameState"]), LO = null === (DO = (0, uO.n)()) || void 0 === DO || null === (MO = DO.pageTitles) || void 0 === MO ? void 0 : MO[TO];
      return void 0 === LO || "inGame" === aO ? null : (0, kO.jsx)(QO, {
        text: IO(LO)
      })
    }

    function QO(OO) {
      let {
        text: DO
      } = OO;
      const MO = (0, TO.useRef)(null);
      return (0, IO.b)(MO, {
        minScale: .7,
        tooLong: "hide"
      }), (0, kO.jsx)("h1", {
        ref: MO,
        className: "HomeDesignPageTitle",
        children: DO
      })
    }
  },
  38475: () => {}
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);