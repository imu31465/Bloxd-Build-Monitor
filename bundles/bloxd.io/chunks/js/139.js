export const id = 139;
export const ids = [139];
export const modules = {
  9587: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => ew,
      e: () => Qw,
      g: () => tw,
      k: () => hw
    });
    var Fw = Uw(76),
      Dw = Uw(7877),
      uw = Uw(1998),
      jw = Uw(7875),
      pw = Uw(9593),
      ow = Uw(1455);
    const Lw = "shaderPackListingView",
      Kw = "shaderPackListingFilterOpen";

    function tw() {
      var ww;
      const [Pw, Uw] = (0, pw.e)(Lw, Dw.G[0]);
      return [null !== (ww = Dw.G.find((ww => ww === Pw))) && void 0 !== ww ? ww : Dw.G[0], Uw]
    }

    function ew() {
      (0, Fw.useEffect)((() => () => {
        window.location.pathname.startsWith(jw.Z) || (0, jw.n)()
      }), [])
    }

    function Qw() {
      return (0, pw.e)(Kw, !1)
    }

    function hw() {
      const {
        userContext: ww,
        isUserContextUpdating: Pw
      } = (0, ow.b)(), [Uw, Dw] = (0, Fw.useState)(null), jw = (0, Fw.useRef)(new Set);

      function pw(ww, Pw) {
        Dw((Uw => {
          const Fw = new Set(Uw);
          return Pw ? Fw.add(ww) : Fw.delete(ww), Fw
        }))
      }
      return (0, Fw.useEffect)((() => {
        if (Pw) return;
        let Uw = !1;
        return uw.e.getFavouriteShaderPacks(ww).then((ww => {
          Uw || Dw(new Set(ww))
        })).catch((ww => {
          console.error("Failed to get favourite shader packs", ww), Uw || Dw(new Set)
        })), () => {
          Uw = !0
        }
      }), [ww, Pw]), {
        isFavourite: ww => null === Uw ? null : Uw.has(ww),
        toggle: function(Pw) {
          if (null === Uw || jw.current.has(Pw)) return;
          jw.current.add(Pw);
          const Fw = !Uw.has(Pw);
          pw(Pw, Fw), (Fw ? uw.e.favouriteShaderPack(ww, Pw) : uw.e.unfavouriteShaderPack(ww, Pw)).catch((ww => {
            console.error("Failed to change a favourite shader pack", ww), pw(Pw, !Fw)
          })).finally((() => {
            jw.current.delete(Pw)
          }))
        }
      }
    }
  },
  7875: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      C: () => Cw,
      E: () => Ew,
      F: () => Ww,
      J: () => mw,
      N: () => tw,
      P: () => Bw,
      Q: () => Zw,
      T: () => vw,
      W: () => xw,
      Z: () => jw,
      ab: () => Gw,
      b: () => ow,
      eb: () => Lw,
      f: () => nw,
      h: () => qw,
      ib: () => pw,
      jb: () => iw,
      kb: () => kw,
      l: () => gw,
      mb: () => sw,
      n: () => Qw,
      pb: () => fw,
      q: () => ew,
      r: () => zw,
      v: () => hw,
      y: () => Yw
    });
    var Fw = Uw(7877),
      Dw = Uw(776),
      uw = Uw(7023);
    const jw = "/shader-packs",
      pw = `${jw}/publish`,
      ow = "/docs/shaders";

    function Lw(ww) {
      return `${jw}/${encodeURIComponent(ww)}`
    }
    let Kw = null;

    function tw(ww) {
      Kw = ww
    }

    function ew() {
      return Kw
    }

    function Qw() {
      Kw = null
    }

    function hw(ww) {
      return ww.playerHasRank("developer") || ww.playerHasRank("admin")
    }
    const Ew = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      Zw = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function gw(ww, Pw) {
      return ww.withFeatures.includes(Pw) ? "with" : ww.withoutFeatures.includes(Pw) ? "without" : null
    }

    function Ww(ww) {
      return null === ww ? "with" : "with" === ww ? "without" : null
    }

    function nw(ww) {
      return "with" === ww ? "only" : null === ww ? "include" : void 0
    }

    function sw(ww, Pw) {
      const Uw = gw(ww, Pw),
        Fw = ww => ww.filter((ww => ww !== Pw));
      return {
        withFeatures: null === Uw ? [...ww.withFeatures, Pw] : Fw(ww.withFeatures),
        withoutFeatures: "with" === Uw ? [...ww.withoutFeatures, Pw] : Fw(ww.withoutFeatures)
      }
    }
    const aw = "section",
      Aw = "sort",
      lw = "filters",
      dw = "q",
      Hw = "banned",
      qw = "popular",
      Mw = "strict";

    function mw(ww) {
      var Pw, Uw, Dw;
      const jw = ww.get(aw),
        pw = (null !== (Pw = ww.get(lw)) && void 0 !== Pw ? Pw : Mw).split(","),
        ow = ww.get(Hw);
      return {
        section: "favourites" === jw || "mine" === jw ? jw : "explore",
        sort: null !== (Uw = Fw.A.find((Pw => Pw === ww.get(Aw)))) && void 0 !== Uw ? Uw : qw,
        withFeatures: Ew.filter((ww => pw.includes(ww) && !pw.includes(`-${ww}`))),
        withoutFeatures: Ew.filter((ww => pw.includes(`-${ww}`))),
        searchQuery: (null === (Dw = ww.get(dw)) || void 0 === Dw ? void 0 : Dw.slice(0, Fw.J)) || null,
        pageNumber: (0, uw.f)(ww.get(uw.e)),
        banned: "only" === ow ? "with" : "include" === ow ? null : "without"
      }
    }

    function fw(ww, Pw) {
      var Uw;
      const Fw = Sw(Pw);
      (0, uw.h)(ww, aw, "explore" === Pw.section ? null : Pw.section), (0, uw.h)(ww, Aw, Pw.sort === qw ? null : Pw.sort), (0, uw.h)(ww, lw, Fw === Mw ? null : Fw), (0, uw.h)(ww, dw, Pw.searchQuery), (0, uw.h)(ww, Hw, null !== (Uw = nw(Pw.banned)) && void 0 !== Uw ? Uw : null), (0, uw.k)(ww, Pw.pageNumber)
    }

    function Bw(ww) {
      const Pw = new URLSearchParams;
      return fw(Pw, {
        section: "explore",
        sort: qw,
        withFeatures: "strict" === ww ? [ww] : [ww, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${jw}?${Pw.toString()}`
    }

    function zw(ww) {
      return Sw(ww) === Mw
    }

    function Yw(ww) {
      return null !== ww.searchQuery || "with" === ww.banned || Sw(ww) !== Mw
    }

    function Sw(ww) {
      return Ew.flatMap((Pw => {
        const Uw = gw(ww, Pw);
        return "with" === Uw ? [Pw] : "without" === Uw ? [`-${Pw}`] : []
      })).join(",")
    }
    const iw = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      kw = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function xw(ww) {
      return Math.round(100 * Math.max(0, 1 - 1 / ww))
    }

    function Gw(ww, Pw, Uw, Dw) {
      const uw = [];
      ww.isBanned && uw.push({
        tone: "warning",
        text: Dw("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: jw
      } = ww;
      if (null === ww.brokenError || jw && !jw.error || uw.push({
          tone: "warning",
          text: Dw("shaderPackListing:ownerBroken"),
          detail: ww.brokenError
        }), null !== jw && void 0 !== jw && jw.error) uw.push({
        tone: "warning",
        text: Dw(Pw ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, Fw.r)(jw.error) ? null : jw.error
      });
      else if (jw) {
        const ww = null === jw.renderNotBefore ? 0 : jw.renderNotBefore - Uw,
          Fw = String(Math.ceil(ww / 6e4)),
          pw = Dw(Pw ? ww > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : ww > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: Fw
          });
        uw.push({
          tone: "info",
          text: pw,
          detail: null
        })
      }
      return ww.listed || uw.push({
        tone: "info",
        text: Dw("shaderPackListing:ownerUnlisted"),
        detail: null
      }), uw
    }

    function vw(ww) {
      return Math.max(1, Math.round(ww / 1024))
    }

    function Cw(ww, Pw, Uw) {
      return ww instanceof Dw.d && ww.errorMessageForUser ? ww.errorMessageForUser : Pw(Uw)
    }
  },
  9593: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => uw
    });
    var Fw = Uw(76),
      Dw = Uw(36);

    function uw(ww, Pw) {
      var Uw;
      const [uw, jw] = (0, Fw.useState)(null !== (Uw = Dw.h.getItem(ww)) && void 0 !== Uw ? Uw : Pw);
      return [uw, Pw => {
        Dw.h.setItem(ww, Pw), jw(Pw)
      }]
    }
  },
  7877: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      A: () => uw,
      E: () => pw,
      F: () => jw,
      G: () => Fw,
      H: () => ew,
      J: () => Kw,
      N: () => aw,
      O: () => tw,
      Q: () => Lw,
      e: () => Ew,
      i: () => gw,
      k: () => Zw,
      o: () => Qw,
      r: () => sw,
      s: () => hw,
      t: () => lw,
      u: () => ow,
      y: () => Dw,
      z: () => Aw
    });
    const Fw = ["forest", "desert", "water", "night", "cave"];
    const Dw = {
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
      uw = ["popular", "updated", "newest"],
      jw = 3,
      pw = 32,
      ow = 300;

    function Lw(ww, Pw) {
      return ww.slice(0, Pw).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Kw = 64,
      tw = 512,
      ew = 18e5;

    function Qw(ww) {
      const Pw = ww,
        Uw = null === Pw || void 0 === Pw ? void 0 : Pw.files;
      return "number" === typeof(null === Pw || void 0 === Pw ? void 0 : Pw.apiVersion) && "string" === typeof Pw.name && (null === Pw.author || "string" === typeof Pw.author) && (void 0 === Pw.keepCircleShadows || "boolean" === typeof Pw.keepCircleShadows) && "object" === typeof Uw && null !== Uw && Object.values(Uw).every((ww => "string" === typeof ww))
    }

    function hw(ww, Pw) {
      return {
        apiVersion: Pw.apiVersion,
        name: ww.name,
        author: ww.ownerName,
        description: ww.description || null,
        keepCircleShadows: !0 === Pw.keepCircleShadows
      }
    }
    const Ew = "Bloxdhub",
      Zw = "https://bloxdhub.com/shaders";

    function gw(ww) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(ww)}`
    }
    const Ww = "Screenshot generation failed.",
      nw = "Its screenshots couldn't be generated:";

    function sw(ww) {
      var Pw;
      return ww === Ww || null !== (Pw = null === ww || void 0 === ww ? void 0 : ww.startsWith(nw)) && void 0 !== Pw && Pw
    }

    function aw(ww, Pw) {
      return `shaderPacks/${ww}/${Pw}.json`
    }

    function Aw(ww, Pw, Uw, Fw) {
      return null === Pw.renderId ? lw(ww, Pw.baselineVersion, Uw, Fw) : `${ww}/${function(ww,Pw,Uw,Fw){return`shaderPacks/${ww}/${Pw}/${Uw}-${Fw}.webp`}(Pw.packId,Pw.renderId,Uw,Fw)}`
    }

    function lw(ww, Pw, Uw, Fw) {
      return `${ww}/${function(ww,Pw,Uw){return`shaderPacks/baseline/${ww}/${Pw}-${Uw}.webp`}(Pw,Uw,Fw)}`
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);