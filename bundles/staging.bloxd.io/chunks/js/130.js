export const id = 130;
export const ids = [130, 716];
export const modules = {
  5902: (tt, jt, bt) => {
    var dt = bt(5906);

    function qt() {}

    function Kt() {}
    Kt.resetWarningCache = qt, tt.exports = function() {
      function tt(tt, jt, bt, qt, Kt, Wt) {
        if (Wt !== dt) {
          var Dt = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Dt.name = "Invariant Violation", Dt
        }
      }

      function jt() {
        return tt
      }
      tt.isRequired = tt;
      var bt = {
        array: tt,
        bigint: tt,
        bool: tt,
        func: tt,
        number: tt,
        object: tt,
        string: tt,
        symbol: tt,
        any: tt,
        arrayOf: jt,
        element: tt,
        elementType: tt,
        instanceOf: jt,
        node: tt,
        objectOf: jt,
        oneOf: jt,
        oneOfType: jt,
        shape: jt,
        exact: jt,
        checkPropTypes: Kt,
        resetWarningCache: qt
      };
      return bt.PropTypes = bt, bt
    }
  },
  5896: (tt, jt, bt) => {
    tt.exports = bt(5902)()
  },
  5906: tt => {
    tt.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  7547: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      default: () => Jt
    });
    var dt = bt(1600),
      qt = bt(1545),
      Kt = bt(1204),
      Wt = bt(7556),
      Dt = bt(7532),
      Qt = bt(7522),
      Ct = bt(1317);

    function Jt() {
      const {
        t: tt
      } = (0, Kt.J)(), jt = (0, dt.useNavigatePreserveSearch)();
      return (0, Dt.b)(), (0, Ct.jsxs)("div", {
        className: "ShaderPackPublishPage AnimFadeIn",
        children: [(0, Ct.jsx)("div", {
          className: "ShaderPackPublishBack",
          children: (0, Ct.jsx)(qt.d, {
            onClick: () => {
              jt(Qt.Q)
            },
            children: tt("shaderPackListing:backToPacks")
          })
        }), (0, Ct.jsx)("h1", {
          className: "ShaderPackPublishTitle",
          children: tt("shaderPackListing:publishTitle")
        }), (0, Ct.jsx)(Wt.ShaderPackPublishForm, {
          existing: null,
          onPublished: tt => {
            jt((0, Qt.U)(tt.packId), {
              replace: !0
            })
          }
        })]
      })
    }
  },
  7532: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => pt,
      d: () => It,
      f: () => Vt,
      h: () => Tt
    });
    var dt = bt(44),
      qt = bt(7528),
      Kt = bt(1590),
      Wt = bt(7522),
      Dt = bt(7541),
      Qt = bt(1136);
    const Ct = "shaderPackListingView",
      Jt = "shaderPackListingFilterOpen";

    function Vt() {
      var tt;
      const [jt, bt] = (0, Dt.e)(Ct, qt.G[0]);
      return [null !== (tt = qt.G.find((tt => tt === jt))) && void 0 !== tt ? tt : qt.G[0], bt]
    }

    function pt() {
      (0, dt.useEffect)((() => () => {
        window.location.pathname.startsWith(Wt.Q) || (0, Wt.j)()
      }), [])
    }

    function It() {
      return (0, Dt.e)(Jt, !1)
    }

    function Tt() {
      const {
        userContext: tt,
        isUserContextUpdating: jt
      } = (0, Qt.d)(), [bt, qt] = (0, dt.useState)(null), Wt = (0, dt.useRef)(new Set);

      function Dt(tt, jt) {
        qt((bt => {
          const dt = new Set(bt);
          return jt ? dt.add(tt) : dt.delete(tt), dt
        }))
      }
      return (0, dt.useEffect)((() => {
        if (jt) return;
        let bt = !1;
        return Kt.c.getFavouriteShaderPacks(tt).then((tt => {
          bt || qt(new Set(tt))
        })).catch((tt => {
          console.error("Failed to get favourite shader packs", tt), bt || qt(new Set)
        })), () => {
          bt = !0
        }
      }), [tt, jt]), {
        isFavourite: tt => null === bt ? null : bt.has(tt),
        toggle: function(jt) {
          if (null === bt || Wt.current.has(jt)) return;
          Wt.current.add(jt);
          const dt = !bt.has(jt);
          Dt(jt, dt), (dt ? Kt.c.favouriteShaderPack(tt, jt) : Kt.c.unfavouriteShaderPack(tt, jt)).catch((tt => {
            console.error("Failed to change a favourite shader pack", tt), Dt(jt, !dt)
          })).finally((() => {
            Wt.current.delete(jt)
          }))
        }
      }
    }
  },
  7522: (tt, jt, bt) => {
    bt.d(jt, {
      B: () => rt,
      E: () => St,
      H: () => Jt,
      J: () => Ht,
      K: () => nt,
      L: () => ht,
      N: () => Gt,
      Q: () => Wt,
      R: () => xt,
      U: () => Qt,
      X: () => Dt,
      Y: () => et,
      ab: () => Ut,
      db: () => Rt,
      e: () => it,
      f: () => vt,
      fb: () => Mt,
      g: () => ot,
      j: () => pt,
      n: () => Vt,
      o: () => ct,
      r: () => It,
      v: () => st,
      w: () => Zt,
      z: () => Tt
    });
    var dt = bt(7528),
      qt = bt(142),
      Kt = bt(5303);
    const Wt = "/shader-packs",
      Dt = `${Wt}/publish`;

    function Qt(tt) {
      return `${Wt}/${encodeURIComponent(tt)}`
    }
    let Ct = null;

    function Jt(tt) {
      Ct = tt
    }

    function Vt() {
      return Ct
    }

    function pt() {
      Ct = null
    }

    function It(tt) {
      return tt.playerHasRank("developer") || tt.playerHasRank("admin")
    }
    const Tt = ["terrain", "water", "models", "sunShadows", "strict"],
      nt = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function ot(tt, jt) {
      return tt.withFeatures.includes(jt) ? "with" : tt.withoutFeatures.includes(jt) ? "without" : null
    }

    function rt(tt) {
      return null === tt ? "with" : "with" === tt ? "without" : null
    }

    function it(tt) {
      return "with" === tt ? "only" : null === tt ? "include" : void 0
    }

    function Rt(tt, jt) {
      const bt = ot(tt, jt),
        dt = tt => tt.filter((tt => tt !== jt));
      return {
        withFeatures: null === bt ? [...tt.withFeatures, jt] : dt(tt.withFeatures),
        withoutFeatures: "with" === bt ? [...tt.withoutFeatures, jt] : dt(tt.withoutFeatures)
      }
    }
    const zt = "section",
      lt = "sort",
      Bt = "filters",
      Yt = "q",
      Nt = "banned",
      vt = "popular",
      Ot = "strict";

    function St(tt) {
      var jt, bt, qt;
      const Wt = tt.get(zt),
        Dt = (null !== (jt = tt.get(Bt)) && void 0 !== jt ? jt : Ot).split(","),
        Qt = tt.get(Nt);
      return {
        section: "favourites" === Wt || "mine" === Wt ? Wt : "explore",
        sort: null !== (bt = dt.z.find((jt => jt === tt.get(lt)))) && void 0 !== bt ? bt : vt,
        withFeatures: Tt.filter((tt => Dt.includes(tt) && !Dt.includes(`-${tt}`))),
        withoutFeatures: Tt.filter((tt => Dt.includes(`-${tt}`))),
        searchQuery: (null === (qt = tt.get(Yt)) || void 0 === qt ? void 0 : qt.slice(0, dt.M)) || null,
        pageNumber: (0, Kt.c)(tt.get(Kt.b)),
        banned: "only" === Qt ? "with" : "include" === Qt ? null : "without"
      }
    }

    function Mt(tt, jt) {
      var bt;
      const dt = mt(jt);
      (0, Kt.g)(tt, zt, "explore" === jt.section ? null : jt.section), (0, Kt.g)(tt, lt, jt.sort === vt ? null : jt.sort), (0, Kt.g)(tt, Bt, dt === Ot ? null : dt), (0, Kt.g)(tt, Yt, jt.searchQuery), (0, Kt.g)(tt, Nt, null !== (bt = it(jt.banned)) && void 0 !== bt ? bt : null), (0, Kt.i)(tt, jt.pageNumber)
    }

    function Ht(tt) {
      const jt = new URLSearchParams;
      return Mt(jt, {
        section: "explore",
        sort: vt,
        withFeatures: "strict" === tt ? [tt] : [tt, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${Wt}?${jt.toString()}`
    }

    function ct(tt) {
      return mt(tt) === Ot
    }

    function st(tt) {
      return null !== tt.searchQuery || "with" === tt.banned || mt(tt) !== Ot
    }

    function mt(tt) {
      return Tt.flatMap((jt => {
        const bt = ot(tt, jt);
        return "with" === bt ? [jt] : "without" === bt ? [`-${jt}`] : []
      })).join(",")
    }
    const et = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      Ut = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function Gt(tt) {
      return Math.round(100 * Math.max(0, 1 - 1 / tt))
    }

    function xt(tt, jt, bt, qt) {
      const Kt = [];
      tt.isBanned && Kt.push({
        tone: "warning",
        text: qt("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: Wt
      } = tt;
      if (null === tt.brokenError || Wt && !Wt.error || Kt.push({
          tone: "warning",
          text: qt("shaderPackListing:ownerBroken"),
          detail: tt.brokenError
        }), null !== Wt && void 0 !== Wt && Wt.error) Kt.push({
        tone: "warning",
        text: qt(jt ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, dt.p)(Wt.error) ? null : Wt.error
      });
      else if (Wt) {
        const tt = null === Wt.renderNotBefore ? 0 : Wt.renderNotBefore - bt,
          dt = String(Math.ceil(tt / 6e4)),
          Dt = qt(jt ? tt > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : tt > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: dt
          });
        Kt.push({
          tone: "info",
          text: Dt,
          detail: null
        })
      }
      return tt.listed || Kt.push({
        tone: "info",
        text: qt("shaderPackListing:ownerUnlisted"),
        detail: null
      }), Kt
    }

    function ht(tt) {
      return Math.max(1, Math.round(tt / 1024))
    }

    function Zt(tt, jt, bt) {
      return tt instanceof qt.e && tt.errorMessageForUser ? tt.errorMessageForUser : jt(bt)
    }
  },
  7541: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Kt
    });
    var dt = bt(44),
      qt = bt(27);

    function Kt(tt, jt) {
      var bt;
      const [Kt, Wt] = (0, dt.useState)(null !== (bt = qt.f.getItem(tt)) && void 0 !== bt ? bt : jt);
      return [Kt, jt => {
        qt.f.setItem(tt, jt), Wt(jt)
      }]
    }
  },
  7629: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => qt,
      h: () => Kt
    });
    var dt = bt(27);
    const qt = "shaderPack";
    async function Kt() {
      var tt;
      let jt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (tt = await dt.e.getItem(qt, jt)) && void 0 !== tt ? tt : null
    }
  },
  7528: (tt, jt, bt) => {
    bt.d(jt, {
      A: () => Dt,
      E: () => Wt,
      G: () => dt,
      I: () => pt,
      M: () => Jt,
      P: () => zt,
      T: () => Vt,
      U: () => Ct,
      c: () => Tt,
      f: () => ot,
      h: () => nt,
      l: () => It,
      p: () => Rt,
      s: () => Bt,
      w: () => Qt,
      x: () => qt,
      y: () => lt,
      z: () => Kt
    });
    const dt = ["forest", "desert", "water", "night", "cave"];
    const qt = {
        full: {
          width: 3840,
          height: 2160
        },
        large: {
          width: 1920,
          height: 1080
        },
        thumb: {
          width: 640,
          height: 360
        }
      },
      Kt = ["popular", "updated", "newest"],
      Wt = 3,
      Dt = 32,
      Qt = 300;

    function Ct(tt, jt) {
      return tt.slice(0, jt).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Jt = 64,
      Vt = 512,
      pt = 18e5;

    function It(tt) {
      const jt = tt,
        bt = null === jt || void 0 === jt ? void 0 : jt.files;
      return "number" === typeof(null === jt || void 0 === jt ? void 0 : jt.apiVersion) && "string" === typeof jt.name && (null === jt.author || "string" === typeof jt.author) && (void 0 === jt.keepCircleShadows || "boolean" === typeof jt.keepCircleShadows) && "object" === typeof bt && null !== bt && Object.values(bt).every((tt => "string" === typeof tt))
    }
    const Tt = "Bloxdhub",
      nt = "https://bloxdhub.com/shaders";

    function ot(tt) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(tt)}`
    }
    const rt = "Screenshot generation failed.",
      it = "Its screenshots couldn't be generated:";

    function Rt(tt) {
      var jt;
      return tt === rt || null !== (jt = null === tt || void 0 === tt ? void 0 : tt.startsWith(it)) && void 0 !== jt && jt
    }

    function zt(tt, jt) {
      return `shaderPacks/${tt}/${jt}.json`
    }

    function lt(tt, jt, bt, dt) {
      return null === jt.renderId ? Bt(tt, jt.baselineVersion, bt, dt) : `${tt}/${function(tt,jt,bt,dt){return`shaderPacks/${tt}/${jt}/${bt}-${dt}.webp`}(jt.packId,jt.renderId,bt,dt)}`
    }

    function Bt(tt, jt, bt, dt) {
      return `${tt}/${function(tt,jt,bt){return`shaderPacks/baseline/${tt}/${jt}-${bt}.webp`}(jt,bt,dt)}`
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);