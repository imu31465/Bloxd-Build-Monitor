export const id = 169;
export const ids = [169];
export const modules = {
  8988: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => mT,
      d: () => WT,
      h: () => hT,
      l: () => BT
    });
    var dT = NT(78),
      yT = NT(8980),
      rT = NT(1876),
      xT = NT(8975),
      YT = NT(8997),
      GT = NT(1337);
    const oT = "shaderPackListingView",
      VT = "shaderPackListingFilterOpen";

    function hT() {
      var TT;
      const [wT, NT] = (0, YT.c)(oT, yT.E[0]);
      return [null !== (TT = yT.E.find((TT => TT === wT))) && void 0 !== TT ? TT : yT.E[0], NT]
    }

    function mT() {
      (0, dT.useEffect)((() => () => {
        window.location.pathname.startsWith(xT.R) || (0, xT.n)()
      }), [])
    }

    function WT() {
      return (0, YT.c)(VT, !1)
    }

    function BT() {
      const {
        userContext: TT,
        isUserContextUpdating: wT
      } = (0, GT.b)(), [NT, yT] = (0, dT.useState)(null), xT = (0, dT.useRef)(new Set);

      function YT(TT, wT) {
        yT((NT => {
          const dT = new Set(NT);
          return wT ? dT.add(TT) : dT.delete(TT), dT
        }))
      }
      return (0, dT.useEffect)((() => {
        if (wT) return;
        let NT = !1;
        return rT.e.getFavouriteShaderPacks(TT).then((TT => {
          NT || yT(new Set(TT))
        })).catch((TT => {
          console.error("Failed to get favourite shader packs", TT), NT || yT(new Set)
        })), () => {
          NT = !0
        }
      }), [TT, wT]), {
        isFavourite: TT => null === NT ? null : NT.has(TT),
        toggle: function(wT) {
          if (null === NT || xT.current.has(wT)) return;
          xT.current.add(wT);
          const dT = !NT.has(wT);
          YT(wT, dT), (dT ? rT.e.favouriteShaderPack(TT, wT) : rT.e.unfavouriteShaderPack(TT, wT)).catch((TT => {
            console.error("Failed to change a favourite shader pack", TT), YT(wT, !dT)
          })).finally((() => {
            xT.current.delete(wT)
          }))
        }
      }
    }
  },
  8975: (TT, wT, NT) => {
    NT.d(wT, {
      $: () => YT,
      B: () => ST,
      E: () => bT,
      G: () => VT,
      J: () => eT,
      L: () => FT,
      N: () => qT,
      O: () => jT,
      R: () => xT,
      V: () => PT,
      X: () => GT,
      db: () => cT,
      e: () => AT,
      f: () => UT,
      fb: () => KT,
      ib: () => DT,
      j: () => RT,
      jb: () => gT,
      n: () => mT,
      o: () => hT,
      p: () => LT,
      r: () => WT,
      t: () => ET,
      u: () => zT,
      y: () => BT
    });
    var dT = NT(8980),
      yT = NT(714),
      rT = NT(6527);
    const xT = "/shader-packs",
      YT = `${xT}/publish`;

    function GT(TT) {
      return `${xT}/${encodeURIComponent(TT)}`
    }
    let oT = null;

    function VT(TT) {
      oT = TT
    }

    function hT() {
      return oT
    }

    function mT() {
      oT = null
    }

    function WT(TT) {
      return TT.playerHasRank("developer") || TT.playerHasRank("admin")
    }
    const BT = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      FT = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function RT(TT, wT) {
      return TT.withFeatures.includes(wT) ? "with" : TT.withoutFeatures.includes(wT) ? "without" : null
    }

    function ST(TT) {
      return null === TT ? "with" : "with" === TT ? "without" : null
    }

    function AT(TT) {
      return "with" === TT ? "only" : null === TT ? "include" : void 0
    }

    function DT(TT, wT) {
      const NT = RT(TT, wT),
        dT = TT => TT.filter((TT => TT !== wT));
      return {
        withFeatures: null === NT ? [...TT.withFeatures, wT] : dT(TT.withFeatures),
        withoutFeatures: "with" === NT ? [...TT.withoutFeatures, wT] : dT(TT.withoutFeatures)
      }
    }
    const MT = "section",
      uT = "sort",
      fT = "filters",
      kT = "q",
      XT = "banned",
      UT = "popular",
      lT = "strict";

    function bT(TT) {
      var wT, NT, yT;
      const xT = TT.get(MT),
        YT = (null !== (wT = TT.get(fT)) && void 0 !== wT ? wT : lT).split(","),
        GT = TT.get(XT);
      return {
        section: "favourites" === xT || "mine" === xT ? xT : "explore",
        sort: null !== (NT = dT.B.find((wT => wT === TT.get(uT)))) && void 0 !== NT ? NT : UT,
        withFeatures: BT.filter((TT => YT.includes(TT) && !YT.includes(`-${TT}`))),
        withoutFeatures: BT.filter((TT => YT.includes(`-${TT}`))),
        searchQuery: (null === (yT = TT.get(kT)) || void 0 === yT ? void 0 : yT.slice(0, dT.J)) || null,
        pageNumber: (0, rT.g)(TT.get(rT.d)),
        banned: "only" === GT ? "with" : "include" === GT ? null : "without"
      }
    }

    function gT(TT, wT) {
      var NT;
      const dT = iT(wT);
      (0, rT.i)(TT, MT, "explore" === wT.section ? null : wT.section), (0, rT.i)(TT, uT, wT.sort === UT ? null : wT.sort), (0, rT.i)(TT, fT, dT === lT ? null : dT), (0, rT.i)(TT, kT, wT.searchQuery), (0, rT.i)(TT, XT, null !== (NT = AT(wT.banned)) && void 0 !== NT ? NT : null), (0, rT.k)(TT, wT.pageNumber)
    }

    function eT(TT) {
      const wT = new URLSearchParams;
      return gT(wT, {
        section: "explore",
        sort: UT,
        withFeatures: "strict" === TT ? [TT] : [TT, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${xT}?${wT.toString()}`
    }

    function LT(TT) {
      return iT(TT) === lT
    }

    function ET(TT) {
      return null !== TT.searchQuery || "with" === TT.banned || iT(TT) !== lT
    }

    function iT(TT) {
      return BT.flatMap((wT => {
        const NT = RT(TT, wT);
        return "with" === NT ? [wT] : "without" === NT ? [`-${wT}`] : []
      })).join(",")
    }
    const cT = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      KT = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function jT(TT) {
      return Math.round(100 * Math.max(0, 1 - 1 / TT))
    }

    function PT(TT, wT, NT, yT) {
      const rT = [];
      TT.isBanned && rT.push({
        tone: "warning",
        text: yT("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: xT
      } = TT;
      if (null === TT.brokenError || xT && !xT.error || rT.push({
          tone: "warning",
          text: yT("shaderPackListing:ownerBroken"),
          detail: TT.brokenError
        }), null !== xT && void 0 !== xT && xT.error) rT.push({
        tone: "warning",
        text: yT(wT ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, dT.m)(xT.error) ? null : xT.error
      });
      else if (xT) {
        const TT = null === xT.renderNotBefore ? 0 : xT.renderNotBefore - NT,
          dT = String(Math.ceil(TT / 6e4)),
          YT = yT(wT ? TT > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : TT > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: dT
          });
        rT.push({
          tone: "info",
          text: YT,
          detail: null
        })
      }
      return TT.listed || rT.push({
        tone: "info",
        text: yT("shaderPackListing:ownerUnlisted"),
        detail: null
      }), rT
    }

    function qT(TT) {
      return Math.max(1, Math.round(TT / 1024))
    }

    function zT(TT, wT, NT) {
      return TT instanceof yT.e && TT.errorMessageForUser ? TT.errorMessageForUser : wT(NT)
    }
  },
  8997: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => rT
    });
    var dT = NT(78),
      yT = NT(46);

    function rT(TT, wT) {
      var NT;
      const [rT, xT] = (0, dT.useState)(null !== (NT = yT.i.getItem(TT)) && void 0 !== NT ? NT : wT);
      return [rT, wT => {
        yT.i.setItem(TT, wT), xT(wT)
      }]
    }
  },
  8980: (TT, wT, NT) => {
    NT.d(wT, {
      A: () => fT,
      B: () => rT,
      C: () => YT,
      D: () => xT,
      E: () => dT,
      I: () => mT,
      J: () => VT,
      N: () => uT,
      R: () => hT,
      S: () => oT,
      d: () => FT,
      e: () => ST,
      h: () => RT,
      j: () => WT,
      m: () => MT,
      n: () => BT,
      q: () => kT,
      u: () => GT,
      w: () => yT
    });
    const dT = ["forest", "desert", "water", "night", "cave"];
    const yT = {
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
      rT = ["popular", "updated", "newest"],
      xT = 3,
      YT = 32,
      GT = 300;

    function oT(TT, wT) {
      return TT.slice(0, wT).replace(/[\uD800-\uDBFF]$/, "")
    }
    const VT = 64,
      hT = 512,
      mT = 18e5;

    function WT(TT) {
      const wT = TT,
        NT = null === wT || void 0 === wT ? void 0 : wT.files;
      return "number" === typeof(null === wT || void 0 === wT ? void 0 : wT.apiVersion) && "string" === typeof wT.name && (null === wT.author || "string" === typeof wT.author) && (void 0 === wT.keepCircleShadows || "boolean" === typeof wT.keepCircleShadows) && "object" === typeof NT && null !== NT && Object.values(NT).every((TT => "string" === typeof TT))
    }

    function BT(TT, wT) {
      return {
        apiVersion: wT.apiVersion,
        name: TT.name,
        author: TT.ownerName,
        description: TT.description || null,
        keepCircleShadows: !0 === wT.keepCircleShadows
      }
    }
    const FT = "Bloxdhub",
      RT = "https://bloxdhub.com/shaders";

    function ST(TT) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(TT)}`
    }
    const AT = "Screenshot generation failed.",
      DT = "Its screenshots couldn't be generated:";

    function MT(TT) {
      var wT;
      return TT === AT || null !== (wT = null === TT || void 0 === TT ? void 0 : TT.startsWith(DT)) && void 0 !== wT && wT
    }

    function uT(TT, wT) {
      return `shaderPacks/${TT}/${wT}.json`
    }

    function fT(TT, wT, NT, dT) {
      return null === wT.renderId ? kT(TT, wT.baselineVersion, NT, dT) : `${TT}/${function(TT,wT,NT,dT){return`shaderPacks/${TT}/${wT}/${NT}-${dT}.webp`}(wT.packId,wT.renderId,NT,dT)}`
    }

    function kT(TT, wT, NT, dT) {
      return `${TT}/${function(TT,wT,NT){return`shaderPacks/baseline/${TT}/${wT}-${NT}.webp`}(wT,NT,dT)}`
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);