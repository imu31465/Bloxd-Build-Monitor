export const id = 164;
export const ids = [164];
export const modules = {
  8788: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Sr,
      e: () => Er,
      i: () => nr,
      j: () => Br
    });
    var mr = or(68),
      xr = or(8783),
      Vr = or(1793),
      Zr = or(8778),
      dr = or(8793),
      Rr = or(1267);
    const gr = "shaderPackListingView",
      Xr = "shaderPackListingFilterOpen";

    function nr() {
      var rr;
      const [Wr, or] = (0, dr.d)(gr, xr.H[0]);
      return [null !== (rr = xr.H.find((rr => rr === Wr))) && void 0 !== rr ? rr : xr.H[0], or]
    }

    function Sr() {
      (0, mr.useEffect)((() => () => {
        window.location.pathname.startsWith(Zr.M) || (0, Zr.g)()
      }), [])
    }

    function Er() {
      return (0, dr.d)(Xr, !1)
    }

    function Br() {
      const {
        userContext: rr,
        isUserContextUpdating: Wr
      } = (0, Rr.d)(), [or, xr] = (0, mr.useState)(null), Zr = (0, mr.useRef)(new Set);

      function dr(rr, Wr) {
        xr((or => {
          const mr = new Set(or);
          return Wr ? mr.add(rr) : mr.delete(rr), mr
        }))
      }
      return (0, mr.useEffect)((() => {
        if (Wr) return;
        let or = !1;
        return Vr.e.getFavouriteShaderPacks(rr).then((rr => {
          or || xr(new Set(rr))
        })).catch((rr => {
          console.error("Failed to get favourite shader packs", rr), or || xr(new Set)
        })), () => {
          or = !0
        }
      }), [rr, Wr]), {
        isFavourite: rr => null === or ? null : or.has(rr),
        toggle: function(Wr) {
          if (null === or || Zr.current.has(Wr)) return;
          Zr.current.add(Wr);
          const mr = !or.has(Wr);
          dr(Wr, mr), (mr ? Vr.e.favouriteShaderPack(rr, Wr) : Vr.e.unfavouriteShaderPack(rr, Wr)).catch((rr => {
            console.error("Failed to change a favourite shader pack", rr), dr(Wr, !mr)
          })).finally((() => {
            Zr.current.delete(Wr)
          }))
        }
      }
    }
  },
  8778: (rr, Wr, or) => {
    or.d(Wr, {
      A: () => Xr,
      C: () => wr,
      G: () => Nr,
      H: () => er,
      I: () => Gr,
      M: () => Zr,
      O: () => tr,
      S: () => Rr,
      V: () => dr,
      X: () => cr,
      _: () => br,
      cb: () => pr,
      d: () => Dr,
      e: () => ar,
      f: () => Ur,
      fb: () => fr,
      g: () => Sr,
      j: () => nr,
      m: () => Or,
      n: () => Er,
      p: () => kr,
      t: () => Ir,
      u: () => Br,
      v: () => zr,
      w: () => Ar
    });
    var mr = or(8783),
      xr = or(684),
      Vr = or(6303);
    const Zr = "/shader-packs",
      dr = `${Zr}/publish`;

    function Rr(rr) {
      return `${Zr}/${encodeURIComponent(rr)}`
    }
    let gr = null;

    function Xr(rr) {
      gr = rr
    }

    function nr() {
      return gr
    }

    function Sr() {
      gr = null
    }

    function Er(rr) {
      return rr.playerHasRank("developer") || rr.playerHasRank("admin")
    }
    const Br = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      Nr = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function Ur(rr, Wr) {
      return rr.withFeatures.includes(Wr) ? "with" : rr.withoutFeatures.includes(Wr) ? "without" : null
    }

    function zr(rr) {
      return null === rr ? "with" : "with" === rr ? "without" : null
    }

    function Dr(rr) {
      return "with" === rr ? "only" : null === rr ? "include" : void 0
    }

    function pr(rr, Wr) {
      const or = Ur(rr, Wr),
        mr = rr => rr.filter((rr => rr !== Wr));
      return {
        withFeatures: null === or ? [...rr.withFeatures, Wr] : mr(rr.withFeatures),
        withoutFeatures: "with" === or ? [...rr.withoutFeatures, Wr] : mr(rr.withoutFeatures)
      }
    }
    const Kr = "section",
      Lr = "sort",
      lr = "filters",
      Qr = "q",
      Fr = "banned",
      ar = "popular",
      Cr = "strict";

    function Ar(rr) {
      var Wr, or, xr;
      const Zr = rr.get(Kr),
        dr = (null !== (Wr = rr.get(lr)) && void 0 !== Wr ? Wr : Cr).split(","),
        Rr = rr.get(Fr);
      return {
        section: "favourites" === Zr || "mine" === Zr ? Zr : "explore",
        sort: null !== (or = mr.C.find((Wr => Wr === rr.get(Lr)))) && void 0 !== or ? or : ar,
        withFeatures: Br.filter((rr => dr.includes(rr) && !dr.includes(`-${rr}`))),
        withoutFeatures: Br.filter((rr => dr.includes(`-${rr}`))),
        searchQuery: (null === (xr = rr.get(Qr)) || void 0 === xr ? void 0 : xr.slice(0, mr.M)) || null,
        pageNumber: (0, Vr.g)(rr.get(Vr.e)),
        banned: "only" === Rr ? "with" : "include" === Rr ? null : "without"
      }
    }

    function fr(rr, Wr) {
      var or;
      const mr = hr(Wr);
      (0, Vr.k)(rr, Kr, "explore" === Wr.section ? null : Wr.section), (0, Vr.k)(rr, Lr, Wr.sort === ar ? null : Wr.sort), (0, Vr.k)(rr, lr, mr === Cr ? null : mr), (0, Vr.k)(rr, Qr, Wr.searchQuery), (0, Vr.k)(rr, Fr, null !== (or = Dr(Wr.banned)) && void 0 !== or ? or : null), (0, Vr.o)(rr, Wr.pageNumber)
    }

    function wr(rr) {
      const Wr = new URLSearchParams;
      return fr(Wr, {
        section: "explore",
        sort: ar,
        withFeatures: "strict" === rr ? [rr] : [rr, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${Zr}?${Wr.toString()}`
    }

    function Or(rr) {
      return hr(rr) === Cr
    }

    function kr(rr) {
      return null !== rr.searchQuery || "with" === rr.banned || hr(rr) !== Cr
    }

    function hr(rr) {
      return Br.flatMap((Wr => {
        const or = Ur(rr, Wr);
        return "with" === or ? [Wr] : "without" === or ? [`-${Wr}`] : []
      })).join(",")
    }
    const cr = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      br = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function Gr(rr) {
      return Math.round(100 * Math.max(0, 1 - 1 / rr))
    }

    function tr(rr, Wr, or, xr) {
      const Vr = [];
      rr.isBanned && Vr.push({
        tone: "warning",
        text: xr("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: Zr
      } = rr;
      if (null === rr.brokenError || Zr && !Zr.error || Vr.push({
          tone: "warning",
          text: xr("shaderPackListing:ownerBroken"),
          detail: rr.brokenError
        }), null !== Zr && void 0 !== Zr && Zr.error) Vr.push({
        tone: "warning",
        text: xr(Wr ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, mr.l)(Zr.error) ? null : Zr.error
      });
      else if (Zr) {
        const rr = null === Zr.renderNotBefore ? 0 : Zr.renderNotBefore - or,
          mr = String(Math.ceil(rr / 6e4)),
          dr = xr(Wr ? rr > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : rr > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: mr
          });
        Vr.push({
          tone: "info",
          text: dr,
          detail: null
        })
      }
      return rr.listed || Vr.push({
        tone: "info",
        text: xr("shaderPackListing:ownerUnlisted"),
        detail: null
      }), Vr
    }

    function er(rr) {
      return Math.max(1, Math.round(rr / 1024))
    }

    function Ir(rr, Wr, or) {
      return rr instanceof xr.e && rr.errorMessageForUser ? rr.errorMessageForUser : Wr(or)
    }
  },
  8793: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Vr
    });
    var mr = or(68),
      xr = or(37);

    function Vr(rr, Wr) {
      var or;
      const [Vr, Zr] = (0, mr.useState)(null !== (or = xr.g.getItem(rr)) && void 0 !== or ? or : Wr);
      return [Vr, Wr => {
        xr.g.setItem(rr, Wr), Zr(Wr)
      }]
    }
  },
  8783: (rr, Wr, or) => {
    or.d(Wr, {
      C: () => Vr,
      E: () => dr,
      G: () => Zr,
      H: () => mr,
      K: () => Sr,
      M: () => Xr,
      N: () => Lr,
      Q: () => nr,
      T: () => gr,
      c: () => Nr,
      g: () => zr,
      h: () => Ur,
      j: () => Er,
      l: () => Kr,
      p: () => Br,
      q: () => Qr,
      u: () => Rr,
      v: () => xr,
      z: () => lr
    });
    const mr = ["forest", "desert", "water", "night", "cave"];
    const xr = {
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
      Vr = ["popular", "updated", "newest"],
      Zr = 3,
      dr = 32,
      Rr = 300;

    function gr(rr, Wr) {
      return rr.slice(0, Wr).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Xr = 64,
      nr = 512,
      Sr = 18e5;

    function Er(rr) {
      const Wr = rr,
        or = null === Wr || void 0 === Wr ? void 0 : Wr.files;
      return "number" === typeof(null === Wr || void 0 === Wr ? void 0 : Wr.apiVersion) && "string" === typeof Wr.name && (null === Wr.author || "string" === typeof Wr.author) && (void 0 === Wr.keepCircleShadows || "boolean" === typeof Wr.keepCircleShadows) && "object" === typeof or && null !== or && Object.values(or).every((rr => "string" === typeof rr))
    }

    function Br(rr, Wr) {
      return {
        apiVersion: Wr.apiVersion,
        name: rr.name,
        author: rr.ownerName,
        description: rr.description || null,
        keepCircleShadows: !0 === Wr.keepCircleShadows
      }
    }
    const Nr = "Bloxdhub",
      Ur = "https://bloxdhub.com/shaders";

    function zr(rr) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(rr)}`
    }
    const Dr = "Screenshot generation failed.",
      pr = "Its screenshots couldn't be generated:";

    function Kr(rr) {
      var Wr;
      return rr === Dr || null !== (Wr = null === rr || void 0 === rr ? void 0 : rr.startsWith(pr)) && void 0 !== Wr && Wr
    }

    function Lr(rr, Wr) {
      return `shaderPacks/${rr}/${Wr}.json`
    }

    function lr(rr, Wr, or, mr) {
      return null === Wr.renderId ? Qr(rr, Wr.baselineVersion, or, mr) : `${rr}/${function(rr,Wr,or,mr){return`shaderPacks/${rr}/${Wr}/${or}-${mr}.webp`}(Wr.packId,Wr.renderId,or,mr)}`
    }

    function Qr(rr, Wr, or, mr) {
      return `${rr}/${function(rr,Wr,or){return`shaderPacks/baseline/${rr}/${Wr}-${or}.webp`}(Wr,or,mr)}`
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);