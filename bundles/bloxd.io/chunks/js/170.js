export const id = 170;
export const ids = [170];
export const modules = {
  9397: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => fY,
      h: () => CY,
      l: () => ZY,
      p: () => oY
    });
    var lY = bY(64),
      HY = bY(9387),
      vY = bY(1956),
      qY = bY(9379),
      BY = bY(9403),
      VY = bY(1440);
    const yY = "shaderPackListingView",
      pY = "shaderPackListingFilterOpen";

    function ZY() {
      var YY;
      const [QY, bY] = (0, BY.b)(yY, HY.I[0]);
      return [null !== (YY = HY.I.find((YY => YY === QY))) && void 0 !== YY ? YY : HY.I[0], bY]
    }

    function fY() {
      (0, lY.useEffect)((() => () => {
        window.location.pathname.startsWith(qY.O) || (0, qY.h)()
      }), [])
    }

    function CY() {
      return (0, BY.b)(pY, !1)
    }

    function oY() {
      const {
        userContext: YY,
        isUserContextUpdating: QY
      } = (0, VY.c)(), [bY, HY] = (0, lY.useState)(null), qY = (0, lY.useRef)(new Set);

      function BY(YY, QY) {
        HY((bY => {
          const lY = new Set(bY);
          return QY ? lY.add(YY) : lY.delete(YY), lY
        }))
      }
      return (0, lY.useEffect)((() => {
        if (QY) return;
        let bY = !1;
        return vY.c.getFavouriteShaderPacks(YY).then((YY => {
          bY || HY(new Set(YY))
        })).catch((YY => {
          console.error("Failed to get favourite shader packs", YY), bY || HY(new Set)
        })), () => {
          bY = !0
        }
      }), [YY, QY]), {
        isFavourite: YY => null === bY ? null : bY.has(YY),
        toggle: function(QY) {
          if (null === bY || qY.current.has(QY)) return;
          qY.current.add(QY);
          const lY = !bY.has(QY);
          BY(QY, lY), (lY ? vY.c.favouriteShaderPack(YY, QY) : vY.c.unfavouriteShaderPack(YY, QY)).catch((YY => {
            console.error("Failed to change a favourite shader pack", YY), BY(QY, !lY)
          })).finally((() => {
            qY.current.delete(QY)
          }))
        }
      }
    }
  },
  9379: (YY, QY, bY) => {
    bY.d(QY, {
      A: () => KY,
      E: () => cY,
      G: () => pY,
      I: () => wY,
      J: () => FY,
      M: () => tY,
      N: () => OY,
      O: () => qY,
      P: () => WY,
      S: () => VY,
      U: () => BY,
      W: () => iY,
      Z: () => uY,
      b: () => eY,
      bb: () => DY,
      d: () => rY,
      db: () => hY,
      f: () => xY,
      h: () => fY,
      l: () => ZY,
      n: () => dY,
      r: () => CY,
      s: () => gY,
      v: () => EY,
      z: () => oY
    });
    var lY = bY(9387),
      HY = bY(720),
      vY = bY(6724);
    const qY = "/shader-packs",
      BY = `${qY}/publish`;

    function VY(YY) {
      return `${qY}/${encodeURIComponent(YY)}`
    }
    let yY = null;

    function pY(YY) {
      yY = YY
    }

    function ZY() {
      return yY
    }

    function fY() {
      yY = null
    }

    function CY(YY) {
      return YY.playerHasRank("developer") || YY.playerHasRank("admin")
    }
    const oY = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      FY = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function xY(YY, QY) {
      return YY.withFeatures.includes(QY) ? "with" : YY.withoutFeatures.includes(QY) ? "without" : null
    }

    function KY(YY) {
      return null === YY ? "with" : "with" === YY ? "without" : null
    }

    function eY(YY) {
      return "with" === YY ? "only" : null === YY ? "include" : void 0
    }

    function DY(YY, QY) {
      const bY = xY(YY, QY),
        lY = YY => YY.filter((YY => YY !== QY));
      return {
        withFeatures: null === bY ? [...YY.withFeatures, QY] : lY(YY.withFeatures),
        withoutFeatures: "with" === bY ? [...YY.withoutFeatures, QY] : lY(YY.withoutFeatures)
      }
    }
    const GY = "section",
      AY = "sort",
      LY = "filters",
      mY = "q",
      PY = "banned",
      rY = "popular",
      jY = "strict";

    function cY(YY) {
      var QY, bY, HY;
      const qY = YY.get(GY),
        BY = (null !== (QY = YY.get(LY)) && void 0 !== QY ? QY : jY).split(","),
        VY = YY.get(PY);
      return {
        section: "favourites" === qY || "mine" === qY ? qY : "explore",
        sort: null !== (bY = lY.E.find((QY => QY === YY.get(AY)))) && void 0 !== bY ? bY : rY,
        withFeatures: oY.filter((YY => BY.includes(YY) && !BY.includes(`-${YY}`))),
        withoutFeatures: oY.filter((YY => BY.includes(`-${YY}`))),
        searchQuery: (null === (HY = YY.get(mY)) || void 0 === HY ? void 0 : HY.slice(0, lY.P)) || null,
        pageNumber: (0, vY.e)(YY.get(vY.d)),
        banned: "only" === VY ? "with" : "include" === VY ? null : "without"
      }
    }

    function hY(YY, QY) {
      var bY;
      const lY = zY(QY);
      (0, vY.i)(YY, GY, "explore" === QY.section ? null : QY.section), (0, vY.i)(YY, AY, QY.sort === rY ? null : QY.sort), (0, vY.i)(YY, LY, lY === jY ? null : lY), (0, vY.i)(YY, mY, QY.searchQuery), (0, vY.i)(YY, PY, null !== (bY = eY(QY.banned)) && void 0 !== bY ? bY : null), (0, vY.l)(YY, QY.pageNumber)
    }

    function wY(YY) {
      const QY = new URLSearchParams;
      return hY(QY, {
        section: "explore",
        sort: rY,
        withFeatures: "strict" === YY ? [YY] : [YY, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${qY}?${QY.toString()}`
    }

    function dY(YY) {
      return zY(YY) === jY
    }

    function gY(YY) {
      return null !== YY.searchQuery || "with" === YY.banned || zY(YY) !== jY
    }

    function zY(YY) {
      return oY.flatMap((QY => {
        const bY = xY(YY, QY);
        return "with" === bY ? [QY] : "without" === bY ? [`-${QY}`] : []
      })).join(",")
    }
    const iY = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      uY = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function OY(YY) {
      return Math.round(100 * Math.max(0, 1 - 1 / YY))
    }

    function WY(YY, QY, bY, HY) {
      const vY = [];
      YY.isBanned && vY.push({
        tone: "warning",
        text: HY("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: qY
      } = YY;
      if (null === YY.brokenError || qY && !qY.error || vY.push({
          tone: "warning",
          text: HY("shaderPackListing:ownerBroken"),
          detail: YY.brokenError
        }), null !== qY && void 0 !== qY && qY.error) vY.push({
        tone: "warning",
        text: HY(QY ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, lY.j)(qY.error) ? null : qY.error
      });
      else if (qY) {
        const YY = null === qY.renderNotBefore ? 0 : qY.renderNotBefore - bY,
          lY = String(Math.ceil(YY / 6e4)),
          BY = HY(QY ? YY > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : YY > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: lY
          });
        vY.push({
          tone: "info",
          text: BY,
          detail: null
        })
      }
      return YY.listed || vY.push({
        tone: "info",
        text: HY("shaderPackListing:ownerUnlisted"),
        detail: null
      }), vY
    }

    function tY(YY) {
      return Math.max(1, Math.round(YY / 1024))
    }

    function EY(YY, QY, bY) {
      return YY instanceof HY.d && YY.errorMessageForUser ? YY.errorMessageForUser : QY(bY)
    }
  },
  9403: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => vY
    });
    var lY = bY(64),
      HY = bY(29);

    function vY(YY, QY) {
      var bY;
      const [vY, qY] = (0, lY.useState)(null !== (bY = HY.k.getItem(YY)) && void 0 !== bY ? bY : QY);
      return [vY, QY => {
        HY.k.setItem(YY, QY), qY(QY)
      }]
    }
  },
  9387: (YY, QY, bY) => {
    bY.d(QY, {
      A: () => LY,
      E: () => vY,
      F: () => BY,
      H: () => qY,
      I: () => lY,
      M: () => fY,
      P: () => pY,
      T: () => AY,
      V: () => ZY,
      X: () => yY,
      b: () => FY,
      d: () => KY,
      f: () => xY,
      g: () => CY,
      j: () => GY,
      n: () => oY,
      q: () => mY,
      s: () => VY,
      w: () => HY
    });
    const lY = ["forest", "desert", "water", "night", "cave"];
    const HY = {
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
      vY = ["popular", "updated", "newest"],
      qY = 3,
      BY = 32,
      VY = 300;

    function yY(YY, QY) {
      return YY.slice(0, QY).replace(/[\uD800-\uDBFF]$/, "")
    }
    const pY = 64,
      ZY = 512,
      fY = 18e5;

    function CY(YY) {
      const QY = YY,
        bY = null === QY || void 0 === QY ? void 0 : QY.files;
      return "number" === typeof(null === QY || void 0 === QY ? void 0 : QY.apiVersion) && "string" === typeof QY.name && (null === QY.author || "string" === typeof QY.author) && (void 0 === QY.keepCircleShadows || "boolean" === typeof QY.keepCircleShadows) && "object" === typeof bY && null !== bY && Object.values(bY).every((YY => "string" === typeof YY))
    }

    function oY(YY, QY) {
      return {
        apiVersion: QY.apiVersion,
        name: YY.name,
        author: YY.ownerName,
        description: YY.description || null,
        keepCircleShadows: !0 === QY.keepCircleShadows
      }
    }
    const FY = "Bloxdhub",
      xY = "https://bloxdhub.com/shaders";

    function KY(YY) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(YY)}`
    }
    const eY = "Screenshot generation failed.",
      DY = "Its screenshots couldn't be generated:";

    function GY(YY) {
      var QY;
      return YY === eY || null !== (QY = null === YY || void 0 === YY ? void 0 : YY.startsWith(DY)) && void 0 !== QY && QY
    }

    function AY(YY, QY) {
      return `shaderPacks/${YY}/${QY}.json`
    }

    function LY(YY, QY, bY, lY) {
      return null === QY.renderId ? mY(YY, QY.baselineVersion, bY, lY) : `${YY}/${function(YY,QY,bY,lY){return`shaderPacks/${YY}/${QY}/${bY}-${lY}.webp`}(QY.packId,QY.renderId,bY,lY)}`
    }

    function mY(YY, QY, bY, lY) {
      return `${YY}/${function(YY,QY,bY){return`shaderPacks/baseline/${YY}/${QY}-${bY}.webp`}(QY,bY,lY)}`
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);