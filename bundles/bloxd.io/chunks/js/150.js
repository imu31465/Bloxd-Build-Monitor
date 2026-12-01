export const id = 150;
export const ids = [150];
export const modules = {
  7770: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Qe
    });
    var Be = Pe(1251),
      fe = Pe.n(Be),
      Ee = Pe(1355),
      Ne = Pe(1456);

    function Qe(ee) {
      let {
        item: Me,
        className: Pe
      } = ee;
      const {
        t: Be
      } = (0, Ee.A)();
      return null === Me.renderId || Me.previewsOutdated ? (0, Ne.jsx)("div", {
        className: fe()("ShaderPackPreviewsNotice", Pe),
        children: (0, Ne.jsx)("span", {
          children: Be(null === Me.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  7788: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => ge
    });
    var Be = Pe(1251),
      fe = Pe.n(Be),
      Ee = Pe(7765),
      Ne = Pe(1355),
      Qe = Pe(7763),
      Fe = Pe(1456);

    function ge(ee) {
      let {
        selected: Me,
        onSelect: Pe,
        imageUrl: Be
      } = ee;
      const {
        t: ge
      } = (0, Ne.A)();
      return (0, Fe.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: Ee.K.map((ee => {
          const Ee = Be(ee);
          return (0, Fe.jsxs)("button", {
            type: "button",
            "aria-pressed": ee === Me,
            className: fe()("ShaderPackViewOption", {
              Selected: ee === Me
            }),
            onClick: () => {
              Pe(ee)
            },
            children: [null !== Ee && (0, Fe.jsx)("img", {
              src: Ee,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, Fe.jsx)("span", {
              className: "SmallTextBold",
              children: ge(Qe.eb[ee])
            })]
          }, ee)
        }))
      })
    }
  },
  7775: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => ke,
      e: () => ie,
      g: () => Ke,
      j: () => de
    });
    var Be = Pe(59),
      fe = Pe(7765),
      Ee = Pe(1754),
      Ne = Pe(7763),
      Qe = Pe(7783),
      Fe = Pe(1272);
    const ge = "shaderPackListingView",
      Ue = "shaderPackListingFilterOpen";

    function Ke() {
      var ee;
      const [Me, Pe] = (0, Qe.c)(ge, fe.K[0]);
      return [null !== (ee = fe.K.find((ee => ee === Me))) && void 0 !== ee ? ee : fe.K[0], Pe]
    }

    function ke() {
      (0, Be.useEffect)((() => () => {
        window.location.pathname.startsWith(Ne.U) || (0, Ne.m)()
      }), [])
    }

    function ie() {
      return (0, Qe.c)(Ue, !1)
    }

    function de() {
      const {
        userContext: ee,
        isUserContextUpdating: Me
      } = (0, Fe.c)(), [Pe, fe] = (0, Be.useState)(null), Ne = (0, Be.useRef)(new Set);

      function Qe(ee, Me) {
        fe((Pe => {
          const Be = new Set(Pe);
          return Me ? Be.add(ee) : Be.delete(ee), Be
        }))
      }
      return (0, Be.useEffect)((() => {
        if (Me) return;
        let Pe = !1;
        return Ee.e.getFavouriteShaderPacks(ee).then((ee => {
          Pe || fe(new Set(ee))
        })).catch((ee => {
          console.error("Failed to get favourite shader packs", ee), Pe || fe(new Set)
        })), () => {
          Pe = !0
        }
      }), [ee, Me]), {
        isFavourite: ee => null === Pe ? null : Pe.has(ee),
        toggle: function(Me) {
          if (null === Pe || Ne.current.has(Me)) return;
          Ne.current.add(Me);
          const Be = !Pe.has(Me);
          Qe(Me, Be), (Be ? Ee.e.favouriteShaderPack(ee, Me) : Ee.e.unfavouriteShaderPack(ee, Me)).catch((ee => {
            console.error("Failed to change a favourite shader pack", ee), Qe(Me, !Be)
          })).finally((() => {
            Ne.current.delete(Me)
          }))
        }
      }
    }
  },
  7763: (ee, Me, Pe) => {
    Pe.d(Me, {
      C: () => Ae,
      G: () => Ue,
      K: () => oe,
      L: () => me,
      M: () => Le,
      Q: () => Ve,
      U: () => Ne,
      V: () => ye,
      X: () => Fe,
      Z: () => Qe,
      ab: () => le,
      d: () => ue,
      eb: () => Ge,
      gb: () => Ze,
      h: () => ve,
      ib: () => ae,
      k: () => Oe,
      m: () => ke,
      n: () => Ke,
      o: () => we,
      r: () => ie,
      t: () => Je,
      u: () => Ce,
      w: () => de,
      y: () => Re
    });
    var Be = Pe(7765),
      fe = Pe(177),
      Ee = Pe(5541);
    const Ne = "/shader-packs",
      Qe = `${Ne}/publish`;

    function Fe(ee) {
      return `${Ne}/${encodeURIComponent(ee)}`
    }
    let ge = null;

    function Ue(ee) {
      ge = ee
    }

    function Ke() {
      return ge
    }

    function ke() {
      ge = null
    }

    function ie(ee) {
      return ee.playerHasRank("developer") || ee.playerHasRank("admin")
    }
    const de = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      me = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function Oe(ee, Me) {
      return ee.withFeatures.includes(Me) ? "with" : ee.withoutFeatures.includes(Me) ? "without" : null
    }

    function Re(ee) {
      return null === ee ? "with" : "with" === ee ? "without" : null
    }

    function ue(ee) {
      return "with" === ee ? "only" : null === ee ? "include" : void 0
    }

    function Ze(ee, Me) {
      const Pe = Oe(ee, Me),
        Be = ee => ee.filter((ee => ee !== Me));
      return {
        withFeatures: null === Pe ? [...ee.withFeatures, Me] : Be(ee.withFeatures),
        withoutFeatures: "with" === Pe ? [...ee.withoutFeatures, Me] : Be(ee.withoutFeatures)
      }
    }
    const Se = "section",
      re = "sort",
      Ie = "filters",
      De = "q",
      be = "banned",
      ve = "popular",
      ne = "strict";

    function Ae(ee) {
      var Me, Pe, fe;
      const Ne = ee.get(Se),
        Qe = (null !== (Me = ee.get(Ie)) && void 0 !== Me ? Me : ne).split(","),
        Fe = ee.get(be);
      return {
        section: "favourites" === Ne || "mine" === Ne ? Ne : "explore",
        sort: null !== (Pe = Be.E.find((Me => Me === ee.get(re)))) && void 0 !== Pe ? Pe : ve,
        withFeatures: de.filter((ee => Qe.includes(ee) && !Qe.includes(`-${ee}`))),
        withoutFeatures: de.filter((ee => Qe.includes(`-${ee}`))),
        searchQuery: (null === (fe = ee.get(De)) || void 0 === fe ? void 0 : fe.slice(0, Be.O)) || null,
        pageNumber: (0, Ee.h)(ee.get(Ee.d)),
        banned: "only" === Fe ? "with" : "include" === Fe ? null : "without"
      }
    }

    function ae(ee, Me) {
      var Pe;
      const Be = Xe(Me);
      (0, Ee.j)(ee, Se, "explore" === Me.section ? null : Me.section), (0, Ee.j)(ee, re, Me.sort === ve ? null : Me.sort), (0, Ee.j)(ee, Ie, Be === ne ? null : Be), (0, Ee.j)(ee, De, Me.searchQuery), (0, Ee.j)(ee, be, null !== (Pe = ue(Me.banned)) && void 0 !== Pe ? Pe : null), (0, Ee.n)(ee, Me.pageNumber)
    }

    function oe(ee) {
      const Me = new URLSearchParams;
      return ae(Me, {
        section: "explore",
        sort: ve,
        withFeatures: "strict" === ee ? [ee] : [ee, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${Ne}?${Me.toString()}`
    }

    function we(ee) {
      return Xe(ee) === ne
    }

    function Je(ee) {
      return null !== ee.searchQuery || "with" === ee.banned || Xe(ee) !== ne
    }

    function Xe(ee) {
      return de.flatMap((Me => {
        const Pe = Oe(ee, Me);
        return "with" === Pe ? [Me] : "without" === Pe ? [`-${Me}`] : []
      })).join(",")
    }
    const le = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      Ge = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function Ve(ee) {
      return Math.round(100 * Math.max(0, 1 - 1 / ee))
    }

    function ye(ee, Me, Pe, fe) {
      const Ee = [];
      ee.isBanned && Ee.push({
        tone: "warning",
        text: fe("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: Ne
      } = ee;
      if (null === ee.brokenError || Ne && !Ne.error || Ee.push({
          tone: "warning",
          text: fe("shaderPackListing:ownerBroken"),
          detail: ee.brokenError
        }), null !== Ne && void 0 !== Ne && Ne.error) Ee.push({
        tone: "warning",
        text: fe(Me ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, Be.q)(Ne.error) ? null : Ne.error
      });
      else if (Ne) {
        const ee = null === Ne.renderNotBefore ? 0 : Ne.renderNotBefore - Pe,
          Be = String(Math.ceil(ee / 6e4)),
          Qe = fe(Me ? ee > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : ee > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: Be
          });
        Ee.push({
          tone: "info",
          text: Qe,
          detail: null
        })
      }
      return ee.listed || Ee.push({
        tone: "info",
        text: fe("shaderPackListing:ownerUnlisted"),
        detail: null
      }), Ee
    }

    function Le(ee) {
      return Math.max(1, Math.round(ee / 1024))
    }

    function Ce(ee, Me, Pe) {
      return ee instanceof fe.e && ee.errorMessageForUser ? ee.errorMessageForUser : Me(Pe)
    }
  },
  7783: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ee
    });
    var Be = Pe(59),
      fe = Pe(36);

    function Ee(ee, Me) {
      var Pe;
      const [Ee, Ne] = (0, Be.useState)(null !== (Pe = fe.k.getItem(ee)) && void 0 !== Pe ? Pe : Me);
      return [Ee, Me => {
        fe.k.setItem(ee, Me), Ne(Me)
      }]
    }
  },
  7765: (ee, Me, Pe) => {
    Pe.d(Me, {
      B: () => fe,
      D: () => re,
      E: () => Ee,
      F: () => Qe,
      I: () => Ne,
      K: () => Be,
      M: () => ke,
      O: () => Ue,
      Q: () => Se,
      U: () => Ke,
      Y: () => ge,
      e: () => de,
      h: () => Oe,
      l: () => me,
      n: () => ie,
      q: () => Ze,
      u: () => Ie,
      x: () => Fe
    });
    const Be = ["forest", "desert", "water", "night", "cave"];
    const fe = {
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
      Ee = ["popular", "updated", "newest"],
      Ne = 3,
      Qe = 32,
      Fe = 300;

    function ge(ee, Me) {
      return ee.slice(0, Me).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Ue = 64,
      Ke = 512,
      ke = 18e5;

    function ie(ee) {
      const Me = ee,
        Pe = null === Me || void 0 === Me ? void 0 : Me.files;
      return "number" === typeof(null === Me || void 0 === Me ? void 0 : Me.apiVersion) && "string" === typeof Me.name && (null === Me.author || "string" === typeof Me.author) && (void 0 === Me.keepCircleShadows || "boolean" === typeof Me.keepCircleShadows) && "object" === typeof Pe && null !== Pe && Object.values(Pe).every((ee => "string" === typeof ee))
    }
    const de = "Bloxdhub",
      me = "https://bloxdhub.com/shaders";

    function Oe(ee) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(ee)}`
    }
    const Re = "Screenshot generation failed.",
      ue = "Its screenshots couldn't be generated:";

    function Ze(ee) {
      var Me;
      return ee === Re || null !== (Me = null === ee || void 0 === ee ? void 0 : ee.startsWith(ue)) && void 0 !== Me && Me
    }

    function Se(ee, Me) {
      return `shaderPacks/${ee}/${Me}.json`
    }

    function re(ee, Me, Pe, Be) {
      return null === Me.renderId ? Ie(ee, Me.baselineVersion, Pe, Be) : `${ee}/${function(ee,Me,Pe,Be){return`shaderPacks/${ee}/${Me}/${Pe}-${Be}.webp`}(Me.packId,Me.renderId,Pe,Be)}`
    }

    function Ie(ee, Me, Pe, Be) {
      return `${ee}/${function(ee,Me,Pe){return`shaderPacks/baseline/${ee}/${Me}-${Pe}.webp`}(Me,Pe,Be)}`
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);