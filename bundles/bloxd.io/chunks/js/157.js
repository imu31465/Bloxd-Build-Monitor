export const id = 157;
export const ids = [157];
export const modules = {
  9067: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => dN,
      d: () => LN,
      g: () => rN,
      h: () => BN
    });
    var tN = eN(77),
      ON = eN(9051),
      VN = eN(1862),
      uN = eN(9043),
      KN = eN(9073),
      HN = eN(1373);
    const FN = "shaderPackListingView",
      fN = "shaderPackListingFilterOpen";

    function rN() {
      var NN;
      const [nN, eN] = (0, KN.c)(FN, ON.F[0]);
      return [null !== (NN = ON.F.find((NN => NN === nN))) && void 0 !== NN ? NN : ON.F[0], eN]
    }

    function dN() {
      (0, tN.useEffect)((() => () => {
        window.location.pathname.startsWith(uN.S) || (0, uN.i)()
      }), [])
    }

    function LN() {
      return (0, KN.c)(fN, !1)
    }

    function BN() {
      const {
        userContext: NN,
        isUserContextUpdating: nN
      } = (0, HN.b)(), [eN, ON] = (0, tN.useState)(null), uN = (0, tN.useRef)(new Set);

      function KN(NN, nN) {
        ON((eN => {
          const tN = new Set(eN);
          return nN ? tN.add(NN) : tN.delete(NN), tN
        }))
      }
      return (0, tN.useEffect)((() => {
        if (nN) return;
        let eN = !1;
        return VN.d.getFavouriteShaderPacks(NN).then((NN => {
          eN || ON(new Set(NN))
        })).catch((NN => {
          console.error("Failed to get favourite shader packs", NN), eN || ON(new Set)
        })), () => {
          eN = !0
        }
      }), [NN, nN]), {
        isFavourite: NN => null === eN ? null : eN.has(NN),
        toggle: function(nN) {
          if (null === eN || uN.current.has(nN)) return;
          uN.current.add(nN);
          const tN = !eN.has(nN);
          KN(nN, tN), (tN ? VN.d.favouriteShaderPack(NN, nN) : VN.d.unfavouriteShaderPack(NN, nN)).catch((NN => {
            console.error("Failed to change a favourite shader pack", NN), KN(nN, !tN)
          })).finally((() => {
            uN.current.delete(nN)
          }))
        }
      }
    }
  },
  9043: (NN, nN, eN) => {
    eN.d(nN, {
      B: () => hN,
      F: () => GN,
      H: () => fN,
      J: () => cN,
      L: () => jN,
      N: () => IN,
      P: () => pN,
      S: () => uN,
      W: () => vN,
      _: () => HN,
      b: () => RN,
      bb: () => KN,
      d: () => ZN,
      db: () => MN,
      eb: () => DN,
      fb: () => XN,
      g: () => TN,
      gb: () => sN,
      i: () => dN,
      j: () => rN,
      n: () => oN,
      p: () => LN,
      s: () => yN,
      u: () => SN,
      x: () => BN
    });
    var tN = eN(9051),
      ON = eN(730),
      VN = eN(6535);
    const uN = "/shader-packs",
      KN = `${uN}/publish`;

    function HN(NN) {
      return `${uN}/${encodeURIComponent(NN)}`
    }
    let FN = null;

    function fN(NN) {
      FN = NN
    }

    function rN() {
      return FN
    }

    function dN() {
      FN = null
    }

    function LN(NN) {
      return NN.playerHasRank("developer") || NN.playerHasRank("admin")
    }
    const BN = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      jN = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function TN(NN, nN) {
      return NN.withFeatures.includes(nN) ? "with" : NN.withoutFeatures.includes(nN) ? "without" : null
    }

    function hN(NN) {
      return null === NN ? "with" : "with" === NN ? "without" : null
    }

    function RN(NN) {
      return "with" === NN ? "only" : null === NN ? "include" : void 0
    }

    function XN(NN, nN) {
      const eN = TN(NN, nN),
        tN = NN => NN.filter((NN => NN !== nN));
      return {
        withFeatures: null === eN ? [...NN.withFeatures, nN] : tN(NN.withFeatures),
        withoutFeatures: "with" === eN ? [...NN.withoutFeatures, nN] : tN(NN.withoutFeatures)
      }
    }
    const YN = "section",
      gN = "sort",
      JN = "filters",
      iN = "q",
      wN = "banned",
      ZN = "popular",
      bN = "strict";

    function GN(NN) {
      var nN, eN, ON;
      const uN = NN.get(YN),
        KN = (null !== (nN = NN.get(JN)) && void 0 !== nN ? nN : bN).split(","),
        HN = NN.get(wN);
      return {
        section: "favourites" === uN || "mine" === uN ? uN : "explore",
        sort: null !== (eN = tN.z.find((nN => nN === NN.get(gN)))) && void 0 !== eN ? eN : ZN,
        withFeatures: BN.filter((NN => KN.includes(NN) && !KN.includes(`-${NN}`))),
        withoutFeatures: BN.filter((NN => KN.includes(`-${NN}`))),
        searchQuery: (null === (ON = NN.get(iN)) || void 0 === ON ? void 0 : ON.slice(0, tN.L)) || null,
        pageNumber: (0, VN.d)(NN.get(VN.b)),
        banned: "only" === HN ? "with" : "include" === HN ? null : "without"
      }
    }

    function sN(NN, nN) {
      var eN;
      const tN = CN(nN);
      (0, VN.g)(NN, YN, "explore" === nN.section ? null : nN.section), (0, VN.g)(NN, gN, nN.sort === ZN ? null : nN.sort), (0, VN.g)(NN, JN, tN === bN ? null : tN), (0, VN.g)(NN, iN, nN.searchQuery), (0, VN.g)(NN, wN, null !== (eN = RN(nN.banned)) && void 0 !== eN ? eN : null), (0, VN.h)(NN, nN.pageNumber)
    }

    function cN(NN) {
      const nN = new URLSearchParams;
      return sN(nN, {
        section: "explore",
        sort: ZN,
        withFeatures: "strict" === NN ? [NN] : [NN, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${uN}?${nN.toString()}`
    }

    function oN(NN) {
      return CN(NN) === bN
    }

    function yN(NN) {
      return null !== NN.searchQuery || "with" === NN.banned || CN(NN) !== bN
    }

    function CN(NN) {
      return BN.flatMap((nN => {
        const eN = TN(NN, nN);
        return "with" === eN ? [nN] : "without" === eN ? [`-${nN}`] : []
      })).join(",")
    }
    const MN = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      DN = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function pN(NN) {
      return Math.round(100 * Math.max(0, 1 - 1 / NN))
    }

    function vN(NN, nN, eN, ON) {
      const VN = [];
      NN.isBanned && VN.push({
        tone: "warning",
        text: ON("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: uN
      } = NN;
      if (null === NN.brokenError || uN && !uN.error || VN.push({
          tone: "warning",
          text: ON("shaderPackListing:ownerBroken"),
          detail: NN.brokenError
        }), null !== uN && void 0 !== uN && uN.error) VN.push({
        tone: "warning",
        text: ON(nN ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, tN.l)(uN.error) ? null : uN.error
      });
      else if (uN) {
        const NN = null === uN.renderNotBefore ? 0 : uN.renderNotBefore - eN,
          tN = String(Math.ceil(NN / 6e4)),
          KN = ON(nN ? NN > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : NN > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: tN
          });
        VN.push({
          tone: "info",
          text: KN,
          detail: null
        })
      }
      return NN.listed || VN.push({
        tone: "info",
        text: ON("shaderPackListing:ownerUnlisted"),
        detail: null
      }), VN
    }

    function IN(NN) {
      return Math.max(1, Math.round(NN / 1024))
    }

    function SN(NN, nN, eN) {
      return NN instanceof ON.e && NN.errorMessageForUser ? NN.errorMessageForUser : nN(eN)
    }
  },
  9073: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => VN
    });
    var tN = eN(77),
      ON = eN(40);

    function VN(NN, nN) {
      var eN;
      const [VN, uN] = (0, tN.useState)(null !== (eN = ON.h.getItem(NN)) && void 0 !== eN ? eN : nN);
      return [VN, nN => {
        ON.h.setItem(NN, nN), uN(nN)
      }]
    }
  },
  9051: (NN, nN, eN) => {
    eN.d(nN, {
      A: () => KN,
      C: () => uN,
      F: () => tN,
      H: () => dN,
      L: () => fN,
      M: () => gN,
      O: () => rN,
      P: () => FN,
      b: () => jN,
      d: () => hN,
      f: () => TN,
      j: () => LN,
      l: () => YN,
      p: () => BN,
      t: () => iN,
      v: () => HN,
      w: () => ON,
      y: () => JN,
      z: () => VN
    });
    const tN = ["forest", "desert", "water", "night", "cave"];
    const ON = {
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
      VN = ["popular", "updated", "newest"],
      uN = 3,
      KN = 32,
      HN = 300;

    function FN(NN, nN) {
      return NN.slice(0, nN).replace(/[\uD800-\uDBFF]$/, "")
    }
    const fN = 64,
      rN = 512,
      dN = 18e5;

    function LN(NN) {
      const nN = NN,
        eN = null === nN || void 0 === nN ? void 0 : nN.files;
      return "number" === typeof(null === nN || void 0 === nN ? void 0 : nN.apiVersion) && "string" === typeof nN.name && (null === nN.author || "string" === typeof nN.author) && (void 0 === nN.keepCircleShadows || "boolean" === typeof nN.keepCircleShadows) && "object" === typeof eN && null !== eN && Object.values(eN).every((NN => "string" === typeof NN))
    }

    function BN(NN, nN) {
      return {
        apiVersion: nN.apiVersion,
        name: NN.name,
        author: NN.ownerName,
        description: NN.description || null,
        keepCircleShadows: !0 === nN.keepCircleShadows
      }
    }
    const jN = "Bloxdhub",
      TN = "https://bloxdhub.com/shaders";

    function hN(NN) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(NN)}`
    }
    const RN = "Screenshot generation failed.",
      XN = "Its screenshots couldn't be generated:";

    function YN(NN) {
      var nN;
      return NN === RN || null !== (nN = null === NN || void 0 === NN ? void 0 : NN.startsWith(XN)) && void 0 !== nN && nN
    }

    function gN(NN, nN) {
      return `shaderPacks/${NN}/${nN}.json`
    }

    function JN(NN, nN, eN, tN) {
      return null === nN.renderId ? iN(NN, nN.baselineVersion, eN, tN) : `${NN}/${function(NN,nN,eN,tN){return`shaderPacks/${NN}/${nN}/${eN}-${tN}.webp`}(nN.packId,nN.renderId,eN,tN)}`
    }

    function iN(NN, nN, eN, tN) {
      return `${NN}/${function(NN,nN,eN){return`shaderPacks/baseline/${NN}/${nN}-${eN}.webp`}(nN,eN,tN)}`
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);