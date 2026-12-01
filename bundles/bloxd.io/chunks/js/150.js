export const id = 150;
export const ids = [150];
export const modules = {
  7850: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => br
    });
    var pr = tr(1218),
      sr = tr.n(pr),
      Kr = tr(1317),
      Cr = tr(1423);

    function br(rr) {
      let {
        item: Lr,
        className: tr
      } = rr;
      const {
        t: pr
      } = (0, Kr.z)();
      return null === Lr.renderId || Lr.previewsOutdated ? (0, Cr.jsx)("div", {
        className: sr()("ShaderPackPreviewsNotice", tr),
        children: (0, Cr.jsx)("span", {
          children: pr(null === Lr.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  7866: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Sr
    });
    var pr = tr(1218),
      sr = tr.n(pr),
      Kr = tr(7848),
      Cr = tr(1317),
      br = tr(7840),
      kr = tr(1423);

    function Sr(rr) {
      let {
        selected: Lr,
        onSelect: tr,
        imageUrl: pr
      } = rr;
      const {
        t: Sr
      } = (0, Cr.z)();
      return (0, kr.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: Kr.F.map((rr => {
          const Kr = pr(rr);
          return (0, kr.jsxs)("button", {
            type: "button",
            "aria-pressed": rr === Lr,
            className: sr()("ShaderPackViewOption", {
              Selected: rr === Lr
            }),
            onClick: () => {
              tr(rr)
            },
            children: [null !== Kr && (0, kr.jsx)("img", {
              src: Kr,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, kr.jsx)("span", {
              className: "SmallTextBold",
              children: Sr(br.db[rr])
            })]
          }, rr)
        }))
      })
    }
  },
  7855: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => yr,
      f: () => qr,
      i: () => Nr,
      m: () => Br
    });
    var pr = tr(72),
      sr = tr(7848),
      Kr = tr(1716),
      Cr = tr(7840),
      br = tr(7860),
      kr = tr(1239);
    const Sr = "shaderPackListingView",
      Rr = "shaderPackListingFilterOpen";

    function Nr() {
      var rr;
      const [Lr, tr] = (0, br.d)(Sr, sr.F[0]);
      return [null !== (rr = sr.F.find((rr => rr === Lr))) && void 0 !== rr ? rr : sr.F[0], tr]
    }

    function yr() {
      (0, pr.useEffect)((() => () => {
        window.location.pathname.startsWith(Cr.S) || (0, Cr.i)()
      }), [])
    }

    function qr() {
      return (0, br.d)(Rr, !1)
    }

    function Br() {
      const {
        userContext: rr,
        isUserContextUpdating: Lr
      } = (0, kr.b)(), [tr, sr] = (0, pr.useState)(null), Cr = (0, pr.useRef)(new Set);

      function br(rr, Lr) {
        sr((tr => {
          const pr = new Set(tr);
          return Lr ? pr.add(rr) : pr.delete(rr), pr
        }))
      }
      return (0, pr.useEffect)((() => {
        if (Lr) return;
        let tr = !1;
        return Kr.c.getFavouriteShaderPacks(rr).then((rr => {
          tr || sr(new Set(rr))
        })).catch((rr => {
          console.error("Failed to get favourite shader packs", rr), tr || sr(new Set)
        })), () => {
          tr = !0
        }
      }), [rr, Lr]), {
        isFavourite: rr => null === tr ? null : tr.has(rr),
        toggle: function(Lr) {
          if (null === tr || Cr.current.has(Lr)) return;
          Cr.current.add(Lr);
          const pr = !tr.has(Lr);
          br(Lr, pr), (pr ? Kr.c.favouriteShaderPack(rr, Lr) : Kr.c.unfavouriteShaderPack(rr, Lr)).catch((rr => {
            console.error("Failed to change a favourite shader pack", rr), br(Lr, !pr)
          })).finally((() => {
            Cr.current.delete(Lr)
          }))
        }
      }
    }
  },
  7840: (rr, Lr, tr) => {
    tr.d(Lr, {
      $: () => Dr,
      A: () => Zr,
      B: () => Hr,
      F: () => Rr,
      G: () => Yr,
      I: () => ar,
      M: () => Pr,
      O: () => Jr,
      S: () => Cr,
      V: () => Wr,
      Z: () => kr,
      _: () => br,
      c: () => vr,
      d: () => fr,
      db: () => Tr,
      g: () => er,
      hb: () => wr,
      i: () => yr,
      j: () => Nr,
      kb: () => Er,
      m: () => Fr,
      p: () => qr,
      r: () => ir,
      v: () => or,
      w: () => Br
    });
    var pr = tr(7848),
      sr = tr(160),
      Kr = tr(5704);
    const Cr = "/shader-packs",
      br = `${Cr}/publish`;

    function kr(rr) {
      return `${Cr}/${encodeURIComponent(rr)}`
    }
    let Sr = null;

    function Rr(rr) {
      Sr = rr
    }

    function Nr() {
      return Sr
    }

    function yr() {
      Sr = null
    }

    function qr(rr) {
      return rr.playerHasRank("developer") || rr.playerHasRank("admin")
    }
    const Br = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      ar = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function er(rr, Lr) {
      return rr.withFeatures.includes(Lr) ? "with" : rr.withoutFeatures.includes(Lr) ? "without" : null
    }

    function Zr(rr) {
      return null === rr ? "with" : "with" === rr ? "without" : null
    }

    function vr(rr) {
      return "with" === rr ? "only" : null === rr ? "include" : void 0
    }

    function wr(rr, Lr) {
      const tr = er(rr, Lr),
        pr = rr => rr.filter((rr => rr !== Lr));
      return {
        withFeatures: null === tr ? [...rr.withFeatures, Lr] : pr(rr.withFeatures),
        withoutFeatures: "with" === tr ? [...rr.withoutFeatures, Lr] : pr(rr.withoutFeatures)
      }
    }
    const xr = "section",
      jr = "sort",
      gr = "filters",
      cr = "q",
      lr = "banned",
      fr = "popular",
      ur = "strict";

    function Hr(rr) {
      var Lr, tr, sr;
      const Cr = rr.get(xr),
        br = (null !== (Lr = rr.get(gr)) && void 0 !== Lr ? Lr : ur).split(","),
        kr = rr.get(lr);
      return {
        section: "favourites" === Cr || "mine" === Cr ? Cr : "explore",
        sort: null !== (tr = pr.y.find((Lr => Lr === rr.get(jr)))) && void 0 !== tr ? tr : fr,
        withFeatures: Br.filter((rr => br.includes(rr) && !br.includes(`-${rr}`))),
        withoutFeatures: Br.filter((rr => br.includes(`-${rr}`))),
        searchQuery: (null === (sr = rr.get(cr)) || void 0 === sr ? void 0 : sr.slice(0, pr.K)) || null,
        pageNumber: (0, Kr.f)(rr.get(Kr.b)),
        banned: "only" === kr ? "with" : "include" === kr ? null : "without"
      }
    }

    function Er(rr, Lr) {
      var tr;
      const pr = nr(Lr);
      (0, Kr.j)(rr, xr, "explore" === Lr.section ? null : Lr.section), (0, Kr.j)(rr, jr, Lr.sort === fr ? null : Lr.sort), (0, Kr.j)(rr, gr, pr === ur ? null : pr), (0, Kr.j)(rr, cr, Lr.searchQuery), (0, Kr.j)(rr, lr, null !== (tr = vr(Lr.banned)) && void 0 !== tr ? tr : null), (0, Kr.m)(rr, Lr.pageNumber)
    }

    function Yr(rr) {
      const Lr = new URLSearchParams;
      return Er(Lr, {
        section: "explore",
        sort: fr,
        withFeatures: "strict" === rr ? [rr] : [rr, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${Cr}?${Lr.toString()}`
    }

    function Fr(rr) {
      return nr(rr) === ur
    }

    function ir(rr) {
      return null !== rr.searchQuery || "with" === rr.banned || nr(rr) !== ur
    }

    function nr(rr) {
      return Br.flatMap((Lr => {
        const tr = er(rr, Lr);
        return "with" === tr ? [Lr] : "without" === tr ? [`-${Lr}`] : []
      })).join(",")
    }
    const Dr = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      Tr = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function Jr(rr) {
      return Math.round(100 * Math.max(0, 1 - 1 / rr))
    }

    function Wr(rr, Lr, tr, sr) {
      const Kr = [];
      rr.isBanned && Kr.push({
        tone: "warning",
        text: sr("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: Cr
      } = rr;
      if (null === rr.brokenError || Cr && !Cr.error || Kr.push({
          tone: "warning",
          text: sr("shaderPackListing:ownerBroken"),
          detail: rr.brokenError
        }), null !== Cr && void 0 !== Cr && Cr.error) Kr.push({
        tone: "warning",
        text: sr(Lr ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, pr.m)(Cr.error) ? null : Cr.error
      });
      else if (Cr) {
        const rr = null === Cr.renderNotBefore ? 0 : Cr.renderNotBefore - tr,
          pr = String(Math.ceil(rr / 6e4)),
          br = sr(Lr ? rr > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : rr > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: pr
          });
        Kr.push({
          tone: "info",
          text: br,
          detail: null
        })
      }
      return rr.listed || Kr.push({
        tone: "info",
        text: sr("shaderPackListing:ownerUnlisted"),
        detail: null
      }), Kr
    }

    function Pr(rr) {
      return Math.max(1, Math.round(rr / 1024))
    }

    function or(rr, Lr, tr) {
      return rr instanceof sr.d && rr.errorMessageForUser ? rr.errorMessageForUser : Lr(tr)
    }
  },
  7860: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Kr
    });
    var pr = tr(72),
      sr = tr(50);

    function Kr(rr, Lr) {
      var tr;
      const [Kr, Cr] = (0, pr.useState)(null !== (tr = sr.h.getItem(rr)) && void 0 !== tr ? tr : Lr);
      return [Kr, Lr => {
        sr.h.setItem(rr, Lr), Cr(Lr)
      }]
    }
  },
  7848: (rr, Lr, tr) => {
    tr.d(Lr, {
      C: () => Cr,
      F: () => pr,
      J: () => yr,
      K: () => Rr,
      O: () => xr,
      R: () => Nr,
      V: () => Sr,
      c: () => Br,
      e: () => er,
      i: () => ar,
      k: () => qr,
      m: () => wr,
      o: () => gr,
      q: () => kr,
      u: () => sr,
      v: () => jr,
      y: () => Kr,
      z: () => br
    });
    const pr = ["forest", "desert", "water", "night", "cave"];
    const sr = {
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
      Kr = ["popular", "updated", "newest"],
      Cr = 3,
      br = 32,
      kr = 300;

    function Sr(rr, Lr) {
      return rr.slice(0, Lr).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Rr = 64,
      Nr = 512,
      yr = 18e5;

    function qr(rr) {
      const Lr = rr,
        tr = null === Lr || void 0 === Lr ? void 0 : Lr.files;
      return "number" === typeof(null === Lr || void 0 === Lr ? void 0 : Lr.apiVersion) && "string" === typeof Lr.name && (null === Lr.author || "string" === typeof Lr.author) && (void 0 === Lr.keepCircleShadows || "boolean" === typeof Lr.keepCircleShadows) && "object" === typeof tr && null !== tr && Object.values(tr).every((rr => "string" === typeof rr))
    }
    const Br = "Bloxdhub",
      ar = "https://bloxdhub.com/shaders";

    function er(rr) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(rr)}`
    }
    const Zr = "Screenshot generation failed.",
      vr = "Its screenshots couldn't be generated:";

    function wr(rr) {
      var Lr;
      return rr === Zr || null !== (Lr = null === rr || void 0 === rr ? void 0 : rr.startsWith(vr)) && void 0 !== Lr && Lr
    }

    function xr(rr, Lr) {
      return `shaderPacks/${rr}/${Lr}.json`
    }

    function jr(rr, Lr, tr, pr) {
      return null === Lr.renderId ? gr(rr, Lr.baselineVersion, tr, pr) : `${rr}/${function(rr,Lr,tr,pr){return`shaderPacks/${rr}/${Lr}/${tr}-${pr}.webp`}(Lr.packId,Lr.renderId,tr,pr)}`
    }

    function gr(rr, Lr, tr, pr) {
      return `${rr}/${function(rr,Lr,tr){return`shaderPacks/baseline/${rr}/${Lr}-${tr}.webp`}(Lr,tr,pr)}`
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);