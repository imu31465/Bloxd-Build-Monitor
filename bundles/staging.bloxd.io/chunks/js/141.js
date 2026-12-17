export const id = 141;
export const ids = [141];
export const modules = {
  10348: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => AU,
      c: () => lU,
      e: () => uU,
      i: () => JU
    });
    var nU = eU(70),
      FU = eU(8079),
      OU = eU(2020),
      pU = eU(8070),
      KU = eU(10352),
      TU = eU(1468);
    const wU = "shaderPackListingView",
      qU = "shaderPackListingFilterOpen";

    function uU() {
      var UU;
      const [jU, eU] = (0, KU.b)(wU, FU.D[0]);
      return [null !== (UU = FU.D.find((UU => UU === jU))) && void 0 !== UU ? UU : FU.D[0], eU]
    }

    function AU() {
      (0, nU.useEffect)((() => () => {
        window.location.pathname.startsWith(pU.T) || (0, pU.n)()
      }), [])
    }

    function lU() {
      return (0, KU.b)(qU, !1)
    }

    function JU() {
      const {
        userContext: UU,
        isUserContextUpdating: jU
      } = (0, TU.b)(), [eU, FU] = (0, nU.useState)(null), pU = (0, nU.useRef)(new Set);

      function KU(UU, jU) {
        FU((eU => {
          const nU = new Set(eU);
          return jU ? nU.add(UU) : nU.delete(UU), nU
        }))
      }
      return (0, nU.useEffect)((() => {
        if (jU) return;
        let eU = !1;
        return OU.e.getFavouriteShaderPacks(UU).then((UU => {
          eU || FU(new Set(UU))
        })).catch((UU => {
          console.error("Failed to get favourite shader packs", UU), eU || FU(new Set)
        })), () => {
          eU = !0
        }
      }), [UU, jU]), {
        isFavourite: UU => null === eU ? null : eU.has(UU),
        toggle: function(jU) {
          if (null === eU || pU.current.has(jU)) return;
          pU.current.add(jU);
          const nU = !eU.has(jU);
          KU(jU, nU), (nU ? OU.e.favouriteShaderPack(UU, jU) : OU.e.unfavouriteShaderPack(UU, jU)).catch((UU => {
            console.error("Failed to change a favourite shader pack", UU), KU(jU, !nU)
          })).finally((() => {
            pU.current.delete(jU)
          }))
        }
      }
    }
  },
  8070: (UU, jU, eU) => {
    eU.d(jU, {
      A: () => WU,
      C: () => fU,
      F: () => oU,
      H: () => uU,
      J: () => BU,
      N: () => aU,
      Q: () => yU,
      S: () => hU,
      T: () => pU,
      U: () => VU,
      X: () => wU,
      _: () => KU,
      ab: () => IU,
      c: () => TU,
      cb: () => GU,
      e: () => tU,
      gb: () => HU,
      h: () => NU,
      ib: () => EU,
      k: () => zU,
      n: () => lU,
      o: () => AU,
      q: () => ZU,
      r: () => JU,
      v: () => rU,
      z: () => iU
    });
    var nU = eU(8079),
      FU = eU(769),
      OU = eU(7179);
    const pU = "/shader-packs",
      KU = `${pU}/publish`,
      TU = "/docs/shaders";

    function wU(UU) {
      return `${pU}/${encodeURIComponent(UU)}`
    }
    let qU = null;

    function uU(UU) {
      qU = UU
    }

    function AU() {
      return qU
    }

    function lU() {
      qU = null
    }

    function JU(UU) {
      return UU.playerHasRank("developer") || UU.playerHasRank("admin")
    }
    const WU = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      aU = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function zU(UU, jU) {
      return UU.withFeatures.includes(jU) ? "with" : UU.withoutFeatures.includes(jU) ? "without" : null
    }

    function fU(UU) {
      return null === UU ? "with" : "with" === UU ? "without" : null
    }

    function tU(UU) {
      return "with" === UU ? "only" : null === UU ? "include" : void 0
    }

    function HU(UU, jU) {
      const eU = zU(UU, jU),
        nU = UU => UU.filter((UU => UU !== jU));
      return {
        withFeatures: null === eU ? [...UU.withFeatures, jU] : nU(UU.withFeatures),
        withoutFeatures: "with" === eU ? [...UU.withoutFeatures, jU] : nU(UU.withoutFeatures)
      }
    }
    const DU = "section",
      RU = "sort",
      LU = "filters",
      SU = "q",
      cU = "banned",
      NU = "popular",
      XU = "strict";

    function oU(UU) {
      var jU, eU, FU;
      const pU = UU.get(DU),
        KU = (null !== (jU = UU.get(LU)) && void 0 !== jU ? jU : XU).split(","),
        TU = UU.get(cU);
      return {
        section: "favourites" === pU || "mine" === pU ? pU : "explore",
        sort: null !== (eU = nU.w.find((jU => jU === UU.get(RU)))) && void 0 !== eU ? eU : NU,
        withFeatures: WU.filter((UU => KU.includes(UU) && !KU.includes(`-${UU}`))),
        withoutFeatures: WU.filter((UU => KU.includes(`-${UU}`))),
        searchQuery: (null === (FU = UU.get(SU)) || void 0 === FU ? void 0 : FU.slice(0, nU.K)) || null,
        pageNumber: (0, OU.f)(UU.get(OU.c)),
        banned: "only" === TU ? "with" : "include" === TU ? null : "without"
      }
    }

    function EU(UU, jU) {
      var eU;
      const nU = YU(jU);
      (0, OU.j)(UU, DU, "explore" === jU.section ? null : jU.section), (0, OU.j)(UU, RU, jU.sort === NU ? null : jU.sort), (0, OU.j)(UU, LU, nU === XU ? null : nU), (0, OU.j)(UU, SU, jU.searchQuery), (0, OU.j)(UU, cU, null !== (eU = tU(jU.banned)) && void 0 !== eU ? eU : null), (0, OU.n)(UU, jU.pageNumber)
    }

    function BU(UU) {
      const jU = new URLSearchParams;
      return EU(jU, {
        section: "explore",
        sort: NU,
        withFeatures: "strict" === UU ? [UU] : [UU, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${pU}?${jU.toString()}`
    }

    function ZU(UU) {
      return YU(UU) === XU
    }

    function rU(UU) {
      return null !== UU.searchQuery || "with" === UU.banned || YU(UU) !== XU
    }

    function YU(UU) {
      return WU.flatMap((jU => {
        const eU = zU(UU, jU);
        return "with" === eU ? [jU] : "without" === eU ? [`-${jU}`] : []
      })).join(",")
    }
    const IU = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      GU = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function hU(UU) {
      return Math.round(100 * Math.max(0, 1 - 1 / UU))
    }

    function VU(UU, jU, eU, FU) {
      const OU = [];
      UU.isBanned && OU.push({
        tone: "warning",
        text: FU("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: pU
      } = UU;
      if (null === UU.brokenError || pU && !pU.error || OU.push({
          tone: "warning",
          text: FU("shaderPackListing:ownerBroken"),
          detail: UU.brokenError
        }), null !== pU && void 0 !== pU && pU.error) OU.push({
        tone: "warning",
        text: FU(jU ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, nU.i)(pU.error) ? null : pU.error
      });
      else if (pU) {
        const UU = null === pU.renderNotBefore ? 0 : pU.renderNotBefore - eU,
          nU = String(Math.ceil(UU / 6e4)),
          KU = FU(jU ? UU > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : UU > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: nU
          });
        OU.push({
          tone: "info",
          text: KU,
          detail: null
        })
      }
      return UU.listed || OU.push({
        tone: "info",
        text: FU("shaderPackListing:ownerUnlisted"),
        detail: null
      }), OU
    }

    function yU(UU) {
      return Math.max(1, Math.round(UU / 1024))
    }

    function iU(UU, jU, eU) {
      return UU instanceof FU.e && UU.errorMessageForUser ? UU.errorMessageForUser : jU(eU)
    }
  },
  10352: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => OU
    });
    var nU = eU(70),
      FU = eU(32);

    function OU(UU, jU) {
      var eU;
      const [OU, pU] = (0, nU.useState)(null !== (eU = FU.g.getItem(UU)) && void 0 !== eU ? eU : jU);
      return [OU, jU => {
        FU.g.setItem(UU, jU), pU(jU)
      }]
    }
  },
  8079: (UU, jU, eU) => {
    eU.d(jU, {
      A: () => pU,
      D: () => nU,
      G: () => AU,
      K: () => qU,
      L: () => DU,
      O: () => uU,
      S: () => wU,
      b: () => WU,
      d: () => zU,
      e: () => aU,
      f: () => lU,
      i: () => HU,
      k: () => JU,
      n: () => LU,
      p: () => TU,
      s: () => FU,
      u: () => RU,
      w: () => OU,
      x: () => KU
    });
    const nU = ["forest", "desert", "water", "night", "cave"];
    const FU = {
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
      OU = ["popular", "updated", "newest"],
      pU = 3,
      KU = 32,
      TU = 300;

    function wU(UU, jU) {
      return UU.slice(0, jU).replace(/[\uD800-\uDBFF]$/, "")
    }
    const qU = 64,
      uU = 512,
      AU = 18e5;

    function lU(UU) {
      const jU = UU,
        eU = null === jU || void 0 === jU ? void 0 : jU.files;
      return "number" === typeof(null === jU || void 0 === jU ? void 0 : jU.apiVersion) && "string" === typeof jU.name && (null === jU.author || "string" === typeof jU.author) && (void 0 === jU.keepCircleShadows || "boolean" === typeof jU.keepCircleShadows) && "object" === typeof eU && null !== eU && Object.values(eU).every((UU => "string" === typeof UU))
    }

    function JU(UU, jU) {
      return {
        apiVersion: jU.apiVersion,
        name: UU.name,
        author: UU.ownerName,
        description: UU.description || null,
        keepCircleShadows: !0 === jU.keepCircleShadows
      }
    }
    const WU = "Bloxdhub",
      aU = "https://bloxdhub.com/shaders";

    function zU(UU) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(UU)}`
    }
    const fU = "Screenshot generation failed.",
      tU = "Its screenshots couldn't be generated:";

    function HU(UU) {
      var jU;
      return UU === fU || null !== (jU = null === UU || void 0 === UU ? void 0 : UU.startsWith(tU)) && void 0 !== jU && jU
    }

    function DU(UU, jU) {
      return `shaderPacks/${UU}/${jU}.json`
    }

    function RU(UU, jU, eU, nU) {
      return null === jU.renderId ? LU(UU, jU.baselineVersion, eU, nU) : `${UU}/${function(UU,jU,eU,nU){return`shaderPacks/${UU}/${jU}/${eU}-${nU}.webp`}(jU.packId,jU.renderId,eU,nU)}`
    }

    function LU(UU, jU, eU, nU) {
      return `${UU}/${function(UU,jU,eU){return`shaderPacks/baseline/${UU}/${jU}-${eU}.webp`}(jU,eU,nU)}`
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);