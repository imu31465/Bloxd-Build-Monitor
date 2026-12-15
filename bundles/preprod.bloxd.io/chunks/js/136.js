export const id = 136;
export const ids = [136];
export const modules = {
  9436: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => tD,
      e: () => eD,
      i: () => jD,
      j: () => yD
    });
    var kD = FD(66),
      sD = FD(7637),
      UD = FD(1927),
      xD = FD(7630),
      dD = FD(9440),
      uD = FD(1385);
    const pD = "shaderPackListingView",
      zD = "shaderPackListingFilterOpen";

    function jD() {
      var DD;
      const [JD, FD] = (0, dD.c)(pD, sD.M[0]);
      return [null !== (DD = sD.M.find((DD => DD === JD))) && void 0 !== DD ? DD : sD.M[0], FD]
    }

    function tD() {
      (0, kD.useEffect)((() => () => {
        window.location.pathname.startsWith(xD.$) || (0, xD.q)()
      }), [])
    }

    function eD() {
      return (0, dD.c)(zD, !1)
    }

    function yD() {
      const {
        userContext: DD,
        isUserContextUpdating: JD
      } = (0, uD.b)(), [FD, sD] = (0, kD.useState)(null), xD = (0, kD.useRef)(new Set);

      function dD(DD, JD) {
        sD((FD => {
          const kD = new Set(FD);
          return JD ? kD.add(DD) : kD.delete(DD), kD
        }))
      }
      return (0, kD.useEffect)((() => {
        if (JD) return;
        let FD = !1;
        return UD.b.getFavouriteShaderPacks(DD).then((DD => {
          FD || sD(new Set(DD))
        })).catch((DD => {
          console.error("Failed to get favourite shader packs", DD), FD || sD(new Set)
        })), () => {
          FD = !0
        }
      }), [DD, JD]), {
        isFavourite: DD => null === FD ? null : FD.has(DD),
        toggle: function(JD) {
          if (null === FD || xD.current.has(JD)) return;
          xD.current.add(JD);
          const kD = !FD.has(JD);
          dD(JD, kD), (kD ? UD.b.favouriteShaderPack(DD, JD) : UD.b.unfavouriteShaderPack(DD, JD)).catch((DD => {
            console.error("Failed to change a favourite shader pack", DD), dD(JD, !kD)
          })).finally((() => {
            xD.current.delete(JD)
          }))
        }
      }
    }
  },
  7630: (DD, JD, FD) => {
    FD.d(JD, {
      $: () => xD,
      C: () => RD,
      E: () => hD,
      F: () => BD,
      H: () => VD,
      J: () => jD,
      N: () => TD,
      R: () => rD,
      T: () => aD,
      X: () => MD,
      db: () => ND,
      e: () => uD,
      eb: () => pD,
      hb: () => dD,
      i: () => LD,
      kb: () => ED,
      m: () => CD,
      nb: () => YD,
      o: () => GD,
      pb: () => SD,
      q: () => eD,
      sb: () => bD,
      t: () => tD,
      v: () => iD,
      y: () => yD,
      z: () => mD
    });
    var kD = FD(7637),
      sD = FD(708),
      UD = FD(6774);
    const xD = "/shader-packs",
      dD = `${xD}/publish`,
      uD = "/docs/shaders";

    function pD(DD) {
      return `${xD}/${encodeURIComponent(DD)}`
    }
    let zD = null;

    function jD(DD) {
      zD = DD
    }

    function tD() {
      return zD
    }

    function eD() {
      zD = null
    }

    function yD(DD) {
      return DD.playerHasRank("developer") || DD.playerHasRank("admin")
    }
    const hD = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      rD = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function GD(DD, JD) {
      return DD.withFeatures.includes(JD) ? "with" : DD.withoutFeatures.includes(JD) ? "without" : null
    }

    function BD(DD) {
      return null === DD ? "with" : "with" === DD ? "without" : null
    }

    function LD(DD) {
      return "with" === DD ? "only" : null === DD ? "include" : void 0
    }

    function SD(DD, JD) {
      const FD = GD(DD, JD),
        kD = DD => DD.filter((DD => DD !== JD));
      return {
        withFeatures: null === FD ? [...DD.withFeatures, JD] : kD(DD.withFeatures),
        withoutFeatures: "with" === FD ? [...DD.withoutFeatures, JD] : kD(DD.withoutFeatures)
      }
    }
    const fD = "section",
      nD = "sort",
      qD = "filters",
      ID = "q",
      cD = "banned",
      CD = "popular",
      ZD = "strict";

    function VD(DD) {
      var JD, FD, sD;
      const xD = DD.get(fD),
        dD = (null !== (JD = DD.get(qD)) && void 0 !== JD ? JD : ZD).split(","),
        uD = DD.get(cD);
      return {
        section: "favourites" === xD || "mine" === xD ? xD : "explore",
        sort: null !== (FD = kD.C.find((JD => JD === DD.get(nD)))) && void 0 !== FD ? FD : CD,
        withFeatures: hD.filter((DD => dD.includes(DD) && !dD.includes(`-${DD}`))),
        withoutFeatures: hD.filter((DD => dD.includes(`-${DD}`))),
        searchQuery: (null === (sD = DD.get(ID)) || void 0 === sD ? void 0 : sD.slice(0, kD.Q)) || null,
        pageNumber: (0, UD.g)(DD.get(UD.c)),
        banned: "only" === uD ? "with" : "include" === uD ? null : "without"
      }
    }

    function bD(DD, JD) {
      var FD;
      const kD = KD(JD);
      (0, UD.j)(DD, fD, "explore" === JD.section ? null : JD.section), (0, UD.j)(DD, nD, JD.sort === CD ? null : JD.sort), (0, UD.j)(DD, qD, kD === ZD ? null : kD), (0, UD.j)(DD, ID, JD.searchQuery), (0, UD.j)(DD, cD, null !== (FD = LD(JD.banned)) && void 0 !== FD ? FD : null), (0, UD.l)(DD, JD.pageNumber)
    }

    function TD(DD) {
      const JD = new URLSearchParams;
      return bD(JD, {
        section: "explore",
        sort: CD,
        withFeatures: "strict" === DD ? [DD] : [DD, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${xD}?${JD.toString()}`
    }

    function iD(DD) {
      return KD(DD) === ZD
    }

    function mD(DD) {
      return null !== DD.searchQuery || "with" === DD.banned || KD(DD) !== ZD
    }

    function KD(DD) {
      return hD.flatMap((JD => {
        const FD = GD(DD, JD);
        return "with" === FD ? [JD] : "without" === FD ? [`-${JD}`] : []
      })).join(",")
    }
    const ED = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      YD = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function MD(DD) {
      return Math.round(100 * Math.max(0, 1 - 1 / DD))
    }

    function ND(DD, JD, FD, sD) {
      const UD = [];
      DD.isBanned && UD.push({
        tone: "warning",
        text: sD("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: xD
      } = DD;
      if (null === DD.brokenError || xD && !xD.error || UD.push({
          tone: "warning",
          text: sD("shaderPackListing:ownerBroken"),
          detail: DD.brokenError
        }), null !== xD && void 0 !== xD && xD.error) UD.push({
        tone: "warning",
        text: sD(JD ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, kD.m)(xD.error) ? null : xD.error
      });
      else if (xD) {
        const DD = null === xD.renderNotBefore ? 0 : xD.renderNotBefore - FD,
          kD = String(Math.ceil(DD / 6e4)),
          dD = sD(JD ? DD > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : DD > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: kD
          });
        UD.push({
          tone: "info",
          text: dD,
          detail: null
        })
      }
      return DD.listed || UD.push({
        tone: "info",
        text: sD("shaderPackListing:ownerUnlisted"),
        detail: null
      }), UD
    }

    function aD(DD) {
      return Math.max(1, Math.round(DD / 1024))
    }

    function RD(DD, JD, FD) {
      return DD instanceof sD.c && DD.errorMessageForUser ? DD.errorMessageForUser : JD(FD)
    }
  },
  9440: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => UD
    });
    var kD = FD(66),
      sD = FD(27);

    function UD(DD, JD) {
      var FD;
      const [UD, xD] = (0, kD.useState)(null !== (FD = sD.h.getItem(DD)) && void 0 !== FD ? FD : JD);
      return [UD, JD => {
        sD.h.setItem(DD, JD), xD(JD)
      }]
    }
  },
  7637: (DD, JD, FD) => {
    FD.d(JD, {
      C: () => UD,
      G: () => dD,
      I: () => xD,
      M: () => kD,
      O: () => tD,
      Q: () => zD,
      S: () => fD,
      W: () => jD,
      X: () => pD,
      c: () => hD,
      f: () => GD,
      j: () => rD,
      k: () => eD,
      m: () => SD,
      n: () => yD,
      q: () => qD,
      t: () => uD,
      w: () => sD,
      z: () => nD
    });
    const kD = ["forest", "desert", "water", "night", "cave"];
    const sD = {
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
      UD = ["popular", "updated", "newest"],
      xD = 3,
      dD = 32,
      uD = 300;

    function pD(DD, JD) {
      return DD.slice(0, JD).replace(/[\uD800-\uDBFF]$/, "")
    }
    const zD = 64,
      jD = 512,
      tD = 18e5;

    function eD(DD) {
      const JD = DD,
        FD = null === JD || void 0 === JD ? void 0 : JD.files;
      return "number" === typeof(null === JD || void 0 === JD ? void 0 : JD.apiVersion) && "string" === typeof JD.name && (null === JD.author || "string" === typeof JD.author) && (void 0 === JD.keepCircleShadows || "boolean" === typeof JD.keepCircleShadows) && "object" === typeof FD && null !== FD && Object.values(FD).every((DD => "string" === typeof DD))
    }

    function yD(DD, JD) {
      return {
        apiVersion: JD.apiVersion,
        name: DD.name,
        author: DD.ownerName,
        description: DD.description || null,
        keepCircleShadows: !0 === JD.keepCircleShadows
      }
    }
    const hD = "Bloxdhub",
      rD = "https://bloxdhub.com/shaders";

    function GD(DD) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(DD)}`
    }
    const BD = "Screenshot generation failed.",
      LD = "Its screenshots couldn't be generated:";

    function SD(DD) {
      var JD;
      return DD === BD || null !== (JD = null === DD || void 0 === DD ? void 0 : DD.startsWith(LD)) && void 0 !== JD && JD
    }

    function fD(DD, JD) {
      return `shaderPacks/${DD}/${JD}.json`
    }

    function nD(DD, JD, FD, kD) {
      return null === JD.renderId ? qD(DD, JD.baselineVersion, FD, kD) : `${DD}/${function(DD,JD,FD,kD){return`shaderPacks/${DD}/${JD}/${FD}-${kD}.webp`}(JD.packId,JD.renderId,FD,kD)}`
    }

    function qD(DD, JD, FD, kD) {
      return `${DD}/${function(DD,JD,FD){return`shaderPacks/baseline/${DD}/${JD}-${FD}.webp`}(JD,FD,kD)}`
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);