export const id = 141;
export const ids = [141];
export const modules = {
  10015: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => gO,
      e: () => zO,
      h: () => LO,
      j: () => EO
    });
    var TO = MO(63),
      SO = MO(7822),
      HO = MO(1989),
      IO = MO(7815),
      uO = MO(10020),
      kO = MO(1410);
    const aO = "shaderPackListingView",
      QO = "shaderPackListingFilterOpen";

    function LO() {
      var OO;
      const [DO, MO] = (0, uO.c)(aO, SO.G[0]);
      return [null !== (OO = SO.G.find((OO => OO === DO))) && void 0 !== OO ? OO : SO.G[0], MO]
    }

    function gO() {
      (0, TO.useEffect)((() => () => {
        window.location.pathname.startsWith(IO.V) || (0, IO.m)()
      }), [])
    }

    function zO() {
      return (0, uO.c)(QO, !1)
    }

    function EO() {
      const {
        userContext: OO,
        isUserContextUpdating: DO
      } = (0, kO.d)(), [MO, SO] = (0, TO.useState)(null), IO = (0, TO.useRef)(new Set);

      function uO(OO, DO) {
        SO((MO => {
          const TO = new Set(MO);
          return DO ? TO.add(OO) : TO.delete(OO), TO
        }))
      }
      return (0, TO.useEffect)((() => {
        if (DO) return;
        let MO = !1;
        return HO.d.getFavouriteShaderPacks(OO).then((OO => {
          MO || SO(new Set(OO))
        })).catch((OO => {
          console.error("Failed to get favourite shader packs", OO), MO || SO(new Set)
        })), () => {
          MO = !0
        }
      }), [OO, DO]), {
        isFavourite: OO => null === MO ? null : MO.has(OO),
        toggle: function(DO) {
          if (null === MO || IO.current.has(DO)) return;
          IO.current.add(DO);
          const TO = !MO.has(DO);
          uO(DO, TO), (TO ? HO.d.favouriteShaderPack(OO, DO) : HO.d.unfavouriteShaderPack(OO, DO)).catch((OO => {
            console.error("Failed to change a favourite shader pack", OO), uO(DO, !TO)
          })).finally((() => {
            IO.current.delete(DO)
          }))
        }
      }
    }
  },
  7815: (OO, DO, MO) => {
    MO.d(DO, {
      $: () => aO,
      C: () => PO,
      G: () => pO,
      H: () => eO,
      L: () => LO,
      O: () => iO,
      P: () => xO,
      R: () => hO,
      U: () => dO,
      V: () => IO,
      Y: () => qO,
      ab: () => uO,
      b: () => kO,
      d: () => wO,
      db: () => NO,
      gb: () => lO,
      h: () => RO,
      kb: () => CO,
      l: () => XO,
      lb: () => yO,
      m: () => zO,
      n: () => gO,
      p: () => YO,
      t: () => EO,
      v: () => WO,
      y: () => rO
    });
    var TO = MO(7822),
      SO = MO(662),
      HO = MO(7012);
    const IO = "/shader-packs",
      uO = `${IO}/publish`,
      kO = "/docs/shaders";

    function aO(OO) {
      return `${IO}/${encodeURIComponent(OO)}`
    }
    let QO = null;

    function LO(OO) {
      QO = OO
    }

    function gO() {
      return QO
    }

    function zO() {
      QO = null
    }

    function EO(OO) {
      return OO.playerHasRank("developer") || OO.playerHasRank("admin")
    }
    const PO = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      xO = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function XO(OO, DO) {
      return OO.withFeatures.includes(DO) ? "with" : OO.withoutFeatures.includes(DO) ? "without" : null
    }

    function pO(OO) {
      return null === OO ? "with" : "with" === OO ? "without" : null
    }

    function wO(OO) {
      return "with" === OO ? "only" : null === OO ? "include" : void 0
    }

    function CO(OO, DO) {
      const MO = XO(OO, DO),
        TO = OO => OO.filter((OO => OO !== DO));
      return {
        withFeatures: null === MO ? [...OO.withFeatures, DO] : TO(OO.withFeatures),
        withoutFeatures: "with" === MO ? [...OO.withoutFeatures, DO] : TO(OO.withoutFeatures)
      }
    }
    const ZO = "section",
      KO = "sort",
      UO = "filters",
      sO = "q",
      AO = "banned",
      RO = "popular",
      jO = "strict";

    function eO(OO) {
      var DO, MO, SO;
      const IO = OO.get(ZO),
        uO = (null !== (DO = OO.get(UO)) && void 0 !== DO ? DO : jO).split(","),
        kO = OO.get(AO);
      return {
        section: "favourites" === IO || "mine" === IO ? IO : "explore",
        sort: null !== (MO = TO.B.find((DO => DO === OO.get(KO)))) && void 0 !== MO ? MO : RO,
        withFeatures: PO.filter((OO => uO.includes(OO) && !uO.includes(`-${OO}`))),
        withoutFeatures: PO.filter((OO => uO.includes(`-${OO}`))),
        searchQuery: (null === (SO = OO.get(sO)) || void 0 === SO ? void 0 : SO.slice(0, TO.L)) || null,
        pageNumber: (0, HO.d)(OO.get(HO.b)),
        banned: "only" === kO ? "with" : "include" === kO ? null : "without"
      }
    }

    function yO(OO, DO) {
      var MO;
      const TO = fO(DO);
      (0, HO.g)(OO, ZO, "explore" === DO.section ? null : DO.section), (0, HO.g)(OO, KO, DO.sort === RO ? null : DO.sort), (0, HO.g)(OO, UO, TO === jO ? null : TO), (0, HO.g)(OO, sO, DO.searchQuery), (0, HO.g)(OO, AO, null !== (MO = wO(DO.banned)) && void 0 !== MO ? MO : null), (0, HO.i)(OO, DO.pageNumber)
    }

    function iO(OO) {
      const DO = new URLSearchParams;
      return yO(DO, {
        section: "explore",
        sort: RO,
        withFeatures: "strict" === OO ? [OO] : [OO, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${IO}?${DO.toString()}`
    }

    function YO(OO) {
      return fO(OO) === jO
    }

    function WO(OO) {
      return null !== OO.searchQuery || "with" === OO.banned || fO(OO) !== jO
    }

    function fO(OO) {
      return PO.flatMap((DO => {
        const MO = XO(OO, DO);
        return "with" === MO ? [DO] : "without" === MO ? [`-${DO}`] : []
      })).join(",")
    }
    const NO = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      lO = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function dO(OO) {
      return Math.round(100 * Math.max(0, 1 - 1 / OO))
    }

    function qO(OO, DO, MO, SO) {
      const HO = [];
      OO.isBanned && HO.push({
        tone: "warning",
        text: SO("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: IO
      } = OO;
      if (null === OO.brokenError || IO && !IO.error || HO.push({
          tone: "warning",
          text: SO("shaderPackListing:ownerBroken"),
          detail: OO.brokenError
        }), null !== IO && void 0 !== IO && IO.error) HO.push({
        tone: "warning",
        text: SO(DO ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, TO.n)(IO.error) ? null : IO.error
      });
      else if (IO) {
        const OO = null === IO.renderNotBefore ? 0 : IO.renderNotBefore - MO,
          TO = String(Math.ceil(OO / 6e4)),
          uO = SO(DO ? OO > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : OO > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: TO
          });
        HO.push({
          tone: "info",
          text: uO,
          detail: null
        })
      }
      return OO.listed || HO.push({
        tone: "info",
        text: SO("shaderPackListing:ownerUnlisted"),
        detail: null
      }), HO
    }

    function hO(OO) {
      return Math.max(1, Math.round(OO / 1024))
    }

    function rO(OO, DO, MO) {
      return OO instanceof SO.b && OO.errorMessageForUser ? OO.errorMessageForUser : DO(MO)
    }
  },
  10020: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => HO
    });
    var TO = MO(63),
      SO = MO(27);

    function HO(OO, DO) {
      var MO;
      const [HO, IO] = (0, TO.useState)(null !== (MO = SO.g.getItem(OO)) && void 0 !== MO ? MO : DO);
      return [HO, DO => {
        SO.g.setItem(OO, DO), IO(DO)
      }]
    }
  },
  7822: (OO, DO, MO) => {
    MO.d(DO, {
      A: () => KO,
      B: () => HO,
      D: () => uO,
      F: () => IO,
      G: () => TO,
      K: () => gO,
      L: () => QO,
      M: () => ZO,
      N: () => LO,
      O: () => aO,
      e: () => PO,
      i: () => XO,
      j: () => xO,
      l: () => zO,
      n: () => CO,
      p: () => EO,
      s: () => UO,
      w: () => kO,
      y: () => SO
    });
    const TO = ["forest", "desert", "water", "night", "cave"];
    const SO = {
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
      HO = ["popular", "updated", "newest"],
      IO = 3,
      uO = 32,
      kO = 300;

    function aO(OO, DO) {
      return OO.slice(0, DO).replace(/[\uD800-\uDBFF]$/, "")
    }
    const QO = 64,
      LO = 512,
      gO = 18e5;

    function zO(OO) {
      const DO = OO,
        MO = null === DO || void 0 === DO ? void 0 : DO.files;
      return "number" === typeof(null === DO || void 0 === DO ? void 0 : DO.apiVersion) && "string" === typeof DO.name && (null === DO.author || "string" === typeof DO.author) && (void 0 === DO.keepCircleShadows || "boolean" === typeof DO.keepCircleShadows) && "object" === typeof MO && null !== MO && Object.values(MO).every((OO => "string" === typeof OO))
    }

    function EO(OO, DO) {
      return {
        apiVersion: DO.apiVersion,
        name: OO.name,
        author: OO.ownerName,
        description: OO.description || null,
        keepCircleShadows: !0 === DO.keepCircleShadows
      }
    }
    const PO = "Bloxdhub",
      xO = "https://bloxdhub.com/shaders";

    function XO(OO) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(OO)}`
    }
    const pO = "Screenshot generation failed.",
      wO = "Its screenshots couldn't be generated:";

    function CO(OO) {
      var DO;
      return OO === pO || null !== (DO = null === OO || void 0 === OO ? void 0 : OO.startsWith(wO)) && void 0 !== DO && DO
    }

    function ZO(OO, DO) {
      return `shaderPacks/${OO}/${DO}.json`
    }

    function KO(OO, DO, MO, TO) {
      return null === DO.renderId ? UO(OO, DO.baselineVersion, MO, TO) : `${OO}/${function(OO,DO,MO,TO){return`shaderPacks/${OO}/${DO}/${MO}-${TO}.webp`}(DO.packId,DO.renderId,MO,TO)}`
    }

    function UO(OO, DO, MO, TO) {
      return `${OO}/${function(OO,DO,MO){return`shaderPacks/baseline/${OO}/${DO}-${MO}.webp`}(DO,MO,TO)}`
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);