export const id = 157;
export const ids = [157];
export const modules = {
  8602: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ie,
      h: () => Ae,
      k: () => Ke,
      n: () => we
    });
    var le = je(69),
      Me = je(8588),
      ae = je(1837),
      Re = je(8583),
      ne = je(8608),
      Ye = je(1333);
    const re = "shaderPackListingView",
      oe = "shaderPackListingFilterOpen";

    function Ke() {
      var ee;
      const [Qe, je] = (0, ne.d)(re, Me.K[0]);
      return [null !== (ee = Me.K.find((ee => ee === Qe))) && void 0 !== ee ? ee : Me.K[0], je]
    }

    function ie() {
      (0, le.useEffect)((() => () => {
        window.location.pathname.startsWith(Re.W) || (0, Re.k)()
      }), [])
    }

    function Ae() {
      return (0, ne.d)(oe, !1)
    }

    function we() {
      const {
        userContext: ee,
        isUserContextUpdating: Qe
      } = (0, Ye.c)(), [je, Me] = (0, le.useState)(null), Re = (0, le.useRef)(new Set);

      function ne(ee, Qe) {
        Me((je => {
          const le = new Set(je);
          return Qe ? le.add(ee) : le.delete(ee), le
        }))
      }
      return (0, le.useEffect)((() => {
        if (Qe) return;
        let je = !1;
        return ae.b.getFavouriteShaderPacks(ee).then((ee => {
          je || Me(new Set(ee))
        })).catch((ee => {
          console.error("Failed to get favourite shader packs", ee), je || Me(new Set)
        })), () => {
          je = !0
        }
      }), [ee, Qe]), {
        isFavourite: ee => null === je ? null : je.has(ee),
        toggle: function(Qe) {
          if (null === je || Re.current.has(Qe)) return;
          Re.current.add(Qe);
          const le = !je.has(Qe);
          ne(Qe, le), (le ? ae.b.favouriteShaderPack(ee, Qe) : ae.b.unfavouriteShaderPack(ee, Qe)).catch((ee => {
            console.error("Failed to change a favourite shader pack", ee), ne(Qe, !le)
          })).finally((() => {
            Re.current.delete(Qe)
          }))
        }
      }
    }
  },
  8583: (ee, Qe, je) => {
    je.d(Qe, {
      A: () => we,
      E: () => Pe,
      H: () => te,
      J: () => oe,
      M: () => ze,
      O: () => fe,
      S: () => ye,
      T: () => We,
      W: () => Re,
      Z: () => Ce,
      ab: () => Ye,
      cb: () => ne,
      e: () => me,
      fb: () => qe,
      g: () => Fe,
      i: () => Ne,
      ib: () => Je,
      jb: () => pe,
      k: () => ie,
      kb: () => Be,
      l: () => Ke,
      m: () => Le,
      p: () => Ae,
      t: () => Te,
      x: () => Ie
    });
    var le = je(8588),
      Me = je(713),
      ae = je(6190);
    const Re = "/shader-packs",
      ne = `${Re}/publish`;

    function Ye(ee) {
      return `${Re}/${encodeURIComponent(ee)}`
    }
    let re = null;

    function oe(ee) {
      re = ee
    }

    function Ke() {
      return re
    }

    function ie() {
      re = null
    }

    function Ae(ee) {
      return ee.playerHasRank("developer") || ee.playerHasRank("admin")
    }
    const we = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      fe = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function Ne(ee, Qe) {
      return ee.withFeatures.includes(Qe) ? "with" : ee.withoutFeatures.includes(Qe) ? "without" : null
    }

    function Pe(ee) {
      return null === ee ? "with" : "with" === ee ? "without" : null
    }

    function me(ee) {
      return "with" === ee ? "only" : null === ee ? "include" : void 0
    }

    function pe(ee, Qe) {
      const je = Ne(ee, Qe),
        le = ee => ee.filter((ee => ee !== Qe));
      return {
        withFeatures: null === je ? [...ee.withFeatures, Qe] : le(ee.withFeatures),
        withoutFeatures: "with" === je ? [...ee.withoutFeatures, Qe] : le(ee.withoutFeatures)
      }
    }
    const ce = "section",
      ve = "sort",
      Se = "filters",
      he = "q",
      Ge = "banned",
      Fe = "popular",
      ge = "strict";

    function te(ee) {
      var Qe, je, Me;
      const Re = ee.get(ce),
        ne = (null !== (Qe = ee.get(Se)) && void 0 !== Qe ? Qe : ge).split(","),
        Ye = ee.get(Ge);
      return {
        section: "favourites" === Re || "mine" === Re ? Re : "explore",
        sort: null !== (je = le.B.find((Qe => Qe === ee.get(ve)))) && void 0 !== je ? je : Fe,
        withFeatures: we.filter((ee => ne.includes(ee) && !ne.includes(`-${ee}`))),
        withoutFeatures: we.filter((ee => ne.includes(`-${ee}`))),
        searchQuery: (null === (Me = ee.get(he)) || void 0 === Me ? void 0 : Me.slice(0, le.R)) || null,
        pageNumber: (0, ae.e)(ee.get(ae.c)),
        banned: "only" === Ye ? "with" : "include" === Ye ? null : "without"
      }
    }

    function Be(ee, Qe) {
      var je;
      const le = Ue(Qe);
      (0, ae.f)(ee, ce, "explore" === Qe.section ? null : Qe.section), (0, ae.f)(ee, ve, Qe.sort === Fe ? null : Qe.sort), (0, ae.f)(ee, Se, le === ge ? null : le), (0, ae.f)(ee, he, Qe.searchQuery), (0, ae.f)(ee, Ge, null !== (je = me(Qe.banned)) && void 0 !== je ? je : null), (0, ae.i)(ee, Qe.pageNumber)
    }

    function ze(ee) {
      const Qe = new URLSearchParams;
      return Be(Qe, {
        section: "explore",
        sort: Fe,
        withFeatures: "strict" === ee ? [ee] : [ee, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${Re}?${Qe.toString()}`
    }

    function Le(ee) {
      return Ue(ee) === ge
    }

    function Te(ee) {
      return null !== ee.searchQuery || "with" === ee.banned || Ue(ee) !== ge
    }

    function Ue(ee) {
      return we.flatMap((Qe => {
        const je = Ne(ee, Qe);
        return "with" === je ? [Qe] : "without" === je ? [`-${Qe}`] : []
      })).join(",")
    }
    const qe = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      Je = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function We(ee) {
      return Math.round(100 * Math.max(0, 1 - 1 / ee))
    }

    function Ce(ee, Qe, je, Me) {
      const ae = [];
      ee.isBanned && ae.push({
        tone: "warning",
        text: Me("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: Re
      } = ee;
      if (null === ee.brokenError || Re && !Re.error || ae.push({
          tone: "warning",
          text: Me("shaderPackListing:ownerBroken"),
          detail: ee.brokenError
        }), null !== Re && void 0 !== Re && Re.error) ae.push({
        tone: "warning",
        text: Me(Qe ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, le.n)(Re.error) ? null : Re.error
      });
      else if (Re) {
        const ee = null === Re.renderNotBefore ? 0 : Re.renderNotBefore - je,
          le = String(Math.ceil(ee / 6e4)),
          ne = Me(Qe ? ee > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : ee > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: le
          });
        ae.push({
          tone: "info",
          text: ne,
          detail: null
        })
      }
      return ee.listed || ae.push({
        tone: "info",
        text: Me("shaderPackListing:ownerUnlisted"),
        detail: null
      }), ae
    }

    function ye(ee) {
      return Math.max(1, Math.round(ee / 1024))
    }

    function Ie(ee, Qe, je) {
      return ee instanceof Me.c && ee.errorMessageForUser ? ee.errorMessageForUser : Qe(je)
    }
  },
  8608: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ae
    });
    var le = je(69),
      Me = je(42);

    function ae(ee, Qe) {
      var je;
      const [ae, Re] = (0, le.useState)(null !== (je = Me.i.getItem(ee)) && void 0 !== je ? je : Qe);
      return [ae, Qe => {
        Me.i.setItem(ee, Qe), Re(Qe)
      }]
    }
  },
  8588: (ee, Qe, je) => {
    je.d(Qe, {
      B: () => ae,
      F: () => ne,
      I: () => Re,
      K: () => le,
      N: () => ie,
      R: () => oe,
      U: () => ve,
      W: () => Ke,
      _: () => re,
      d: () => fe,
      f: () => Pe,
      i: () => Ne,
      l: () => Ae,
      n: () => ce,
      o: () => we,
      q: () => he,
      r: () => Ye,
      u: () => Me,
      y: () => Se
    });
    const le = ["forest", "desert", "water", "night", "cave"];
    const Me = {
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
      ae = ["popular", "updated", "newest"],
      Re = 3,
      ne = 32,
      Ye = 300;

    function re(ee, Qe) {
      return ee.slice(0, Qe).replace(/[\uD800-\uDBFF]$/, "")
    }
    const oe = 64,
      Ke = 512,
      ie = 18e5;

    function Ae(ee) {
      const Qe = ee,
        je = null === Qe || void 0 === Qe ? void 0 : Qe.files;
      return "number" === typeof(null === Qe || void 0 === Qe ? void 0 : Qe.apiVersion) && "string" === typeof Qe.name && (null === Qe.author || "string" === typeof Qe.author) && (void 0 === Qe.keepCircleShadows || "boolean" === typeof Qe.keepCircleShadows) && "object" === typeof je && null !== je && Object.values(je).every((ee => "string" === typeof ee))
    }

    function we(ee, Qe) {
      return {
        apiVersion: Qe.apiVersion,
        name: ee.name,
        author: ee.ownerName,
        description: ee.description || null,
        keepCircleShadows: !0 === Qe.keepCircleShadows
      }
    }
    const fe = "Bloxdhub",
      Ne = "https://bloxdhub.com/shaders";

    function Pe(ee) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(ee)}`
    }
    const me = "Screenshot generation failed.",
      pe = "Its screenshots couldn't be generated:";

    function ce(ee) {
      var Qe;
      return ee === me || null !== (Qe = null === ee || void 0 === ee ? void 0 : ee.startsWith(pe)) && void 0 !== Qe && Qe
    }

    function ve(ee, Qe) {
      return `shaderPacks/${ee}/${Qe}.json`
    }

    function Se(ee, Qe, je, le) {
      return null === Qe.renderId ? he(ee, Qe.baselineVersion, je, le) : `${ee}/${function(ee,Qe,je,le){return`shaderPacks/${ee}/${Qe}/${je}-${le}.webp`}(Qe.packId,Qe.renderId,je,le)}`
    }

    function he(ee, Qe, je, le) {
      return `${ee}/${function(ee,Qe,je){return`shaderPacks/baseline/${ee}/${Qe}-${je}.webp`}(Qe,je,le)}`
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);