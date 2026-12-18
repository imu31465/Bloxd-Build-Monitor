export const id = 141;
export const ids = [141];
export const modules = {
  10179: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Re,
      f: () => Le,
      j: () => xe,
      m: () => me
    });
    var Me = Ne(64),
      qe = Ne(7942),
      ye = Ne(2006),
      Ye = Ne(7938),
      te = Ne(10182),
      le = Ne(1458);
    const se = "shaderPackListingView",
      Qe = "shaderPackListingFilterOpen";

    function xe() {
      var ee;
      const [Pe, Ne] = (0, te.e)(se, qe.J[0]);
      return [null !== (ee = qe.J.find((ee => ee === Pe))) && void 0 !== ee ? ee : qe.J[0], Ne]
    }

    function Re() {
      (0, Me.useEffect)((() => () => {
        window.location.pathname.startsWith(Ye.Z) || (0, Ye.n)()
      }), [])
    }

    function Le() {
      return (0, te.e)(Qe, !1)
    }

    function me() {
      const {
        userContext: ee,
        isUserContextUpdating: Pe
      } = (0, le.d)(), [Ne, qe] = (0, Me.useState)(null), Ye = (0, Me.useRef)(new Set);

      function te(ee, Pe) {
        qe((Ne => {
          const Me = new Set(Ne);
          return Pe ? Me.add(ee) : Me.delete(ee), Me
        }))
      }
      return (0, Me.useEffect)((() => {
        if (Pe) return;
        let Ne = !1;
        return ye.c.getFavouriteShaderPacks(ee).then((ee => {
          Ne || qe(new Set(ee))
        })).catch((ee => {
          console.error("Failed to get favourite shader packs", ee), Ne || qe(new Set)
        })), () => {
          Ne = !0
        }
      }), [ee, Pe]), {
        isFavourite: ee => null === Ne ? null : Ne.has(ee),
        toggle: function(Pe) {
          if (null === Ne || Ye.current.has(Pe)) return;
          Ye.current.add(Pe);
          const Me = !Ne.has(Pe);
          te(Pe, Me), (Me ? ye.c.favouriteShaderPack(ee, Pe) : ye.c.unfavouriteShaderPack(ee, Pe)).catch((ee => {
            console.error("Failed to change a favourite shader pack", ee), te(Pe, !Me)
          })).finally((() => {
            Ye.current.delete(Pe)
          }))
        }
      }
    }
  },
  7938: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      A: () => pe,
      C: () => oe,
      F: () => he,
      H: () => Xe,
      L: () => ke,
      O: () => xe,
      P: () => Je,
      Q: () => ue,
      S: () => Te,
      V: () => we,
      Z: () => Ye,
      b: () => le,
      bb: () => Ee,
      e: () => de,
      fb: () => se,
      h: () => ze,
      jb: () => te,
      l: () => He,
      n: () => Le,
      nb: () => ne,
      pb: () => Ue,
      r: () => Re,
      tb: () => Ve,
      ub: () => De,
      v: () => ve,
      z: () => me
    });
    var Me = Ne(7942),
      qe = Ne(742),
      ye = Ne(7068);
    const Ye = "/shader-packs",
      te = `${Ye}/publish`,
      le = "/docs/shaders";

    function se(ee) {
      return `${Ye}/${encodeURIComponent(ee)}`
    }
    let Qe = null;

    function xe(ee) {
      Qe = ee
    }

    function Re() {
      return Qe
    }

    function Le() {
      Qe = null
    }

    function me(ee) {
      return ee.playerHasRank("developer") || ee.playerHasRank("admin")
    }
    const he = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      ue = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function He(ee, Pe) {
      return ee.withFeatures.includes(Pe) ? "with" : ee.withoutFeatures.includes(Pe) ? "without" : null
    }

    function Xe(ee) {
      return null === ee ? "with" : "with" === ee ? "without" : null
    }

    function de(ee) {
      return "with" === ee ? "only" : null === ee ? "include" : void 0
    }

    function Ve(ee, Pe) {
      const Ne = He(ee, Pe),
        Me = ee => ee.filter((ee => ee !== Pe));
      return {
        withFeatures: null === Ne ? [...ee.withFeatures, Pe] : Me(ee.withFeatures),
        withoutFeatures: "with" === Ne ? [...ee.withoutFeatures, Pe] : Me(ee.withoutFeatures)
      }
    }
    const Fe = "section",
      Se = "sort",
      Ze = "filters",
      je = "q",
      Ke = "banned",
      ze = "popular",
      We = "strict";

    function ke(ee) {
      var Pe, Ne, qe;
      const Ye = ee.get(Fe),
        te = (null !== (Pe = ee.get(Ze)) && void 0 !== Pe ? Pe : We).split(","),
        le = ee.get(Ke);
      return {
        section: "favourites" === Ye || "mine" === Ye ? Ye : "explore",
        sort: null !== (Ne = Me.D.find((Pe => Pe === ee.get(Se)))) && void 0 !== Ne ? Ne : ze,
        withFeatures: he.filter((ee => te.includes(ee) && !te.includes(`-${ee}`))),
        withoutFeatures: he.filter((ee => te.includes(`-${ee}`))),
        searchQuery: (null === (qe = ee.get(je)) || void 0 === qe ? void 0 : qe.slice(0, Me.M)) || null,
        pageNumber: (0, ye.f)(ee.get(ye.e)),
        banned: "only" === le ? "with" : "include" === le ? null : "without"
      }
    }

    function De(ee, Pe) {
      var Ne;
      const Me = Ae(Pe);
      (0, ye.h)(ee, Fe, "explore" === Pe.section ? null : Pe.section), (0, ye.h)(ee, Se, Pe.sort === ze ? null : Pe.sort), (0, ye.h)(ee, Ze, Me === We ? null : Me), (0, ye.h)(ee, je, Pe.searchQuery), (0, ye.h)(ee, Ke, null !== (Ne = de(Pe.banned)) && void 0 !== Ne ? Ne : null), (0, ye.i)(ee, Pe.pageNumber)
    }

    function Je(ee) {
      const Pe = new URLSearchParams;
      return De(Pe, {
        section: "explore",
        sort: ze,
        withFeatures: "strict" === ee ? [ee] : [ee, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${Ye}?${Pe.toString()}`
    }

    function ve(ee) {
      return Ae(ee) === We
    }

    function pe(ee) {
      return null !== ee.searchQuery || "with" === ee.banned || Ae(ee) !== We
    }

    function Ae(ee) {
      return he.flatMap((Pe => {
        const Ne = He(ee, Pe);
        return "with" === Ne ? [Pe] : "without" === Ne ? [`-${Pe}`] : []
      })).join(",")
    }
    const ne = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      Ue = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function we(ee) {
      return Math.round(100 * Math.max(0, 1 - 1 / ee))
    }

    function Ee(ee, Pe, Ne, qe) {
      const ye = [];
      ee.isBanned && ye.push({
        tone: "warning",
        text: qe("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: Ye
      } = ee;
      if (null === ee.brokenError || Ye && !Ye.error || ye.push({
          tone: "warning",
          text: qe("shaderPackListing:ownerBroken"),
          detail: ee.brokenError
        }), null !== Ye && void 0 !== Ye && Ye.error) ye.push({
        tone: "warning",
        text: qe(Pe ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, Me.p)(Ye.error) ? null : Ye.error
      });
      else if (Ye) {
        const ee = null === Ye.renderNotBefore ? 0 : Ye.renderNotBefore - Ne,
          Me = String(Math.ceil(ee / 6e4)),
          te = qe(Pe ? ee > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : ee > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: Me
          });
        ye.push({
          tone: "info",
          text: te,
          detail: null
        })
      }
      return ee.listed || ye.push({
        tone: "info",
        text: qe("shaderPackListing:ownerUnlisted"),
        detail: null
      }), ye
    }

    function Te(ee) {
      return Math.max(1, Math.round(ee / 1024))
    }

    function oe(ee, Pe, Ne) {
      return ee instanceof qe.b && ee.errorMessageForUser ? ee.errorMessageForUser : Pe(Ne)
    }
  },
  10182: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => ye
    });
    var Me = Ne(64),
      qe = Ne(37);

    function ye(ee, Pe) {
      var Ne;
      const [ye, Ye] = (0, Me.useState)(null !== (Ne = qe.k.getItem(ee)) && void 0 !== Ne ? Ne : Pe);
      return [ye, Pe => {
        qe.k.setItem(ee, Pe), Ye(Pe)
      }]
    }
  },
  7942: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      D: () => ye,
      E: () => te,
      F: () => Ye,
      J: () => Me,
      L: () => Re,
      M: () => Qe,
      Q: () => Fe,
      R: () => xe,
      S: () => se,
      e: () => he,
      f: () => He,
      j: () => ue,
      m: () => Le,
      p: () => Ve,
      q: () => me,
      r: () => Ze,
      u: () => le,
      w: () => qe,
      z: () => Se
    });
    const Me = ["forest", "desert", "water", "night", "cave"];
    const qe = {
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
      ye = ["popular", "updated", "newest"],
      Ye = 3,
      te = 32,
      le = 300;

    function se(ee, Pe) {
      return ee.slice(0, Pe).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Qe = 64,
      xe = 512,
      Re = 18e5;

    function Le(ee) {
      const Pe = ee,
        Ne = null === Pe || void 0 === Pe ? void 0 : Pe.files;
      return "number" === typeof(null === Pe || void 0 === Pe ? void 0 : Pe.apiVersion) && "string" === typeof Pe.name && (null === Pe.author || "string" === typeof Pe.author) && (void 0 === Pe.keepCircleShadows || "boolean" === typeof Pe.keepCircleShadows) && "object" === typeof Ne && null !== Ne && Object.values(Ne).every((ee => "string" === typeof ee))
    }

    function me(ee, Pe) {
      return {
        apiVersion: Pe.apiVersion,
        name: ee.name,
        author: ee.ownerName,
        description: ee.description || null,
        keepCircleShadows: !0 === Pe.keepCircleShadows
      }
    }
    const he = "Bloxdhub",
      ue = "https://bloxdhub.com/shaders";

    function He(ee) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(ee)}`
    }
    const Xe = "Screenshot generation failed.",
      de = "Its screenshots couldn't be generated:";

    function Ve(ee) {
      var Pe;
      return ee === Xe || null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.startsWith(de)) && void 0 !== Pe && Pe
    }

    function Fe(ee, Pe) {
      return `shaderPacks/${ee}/${Pe}.json`
    }

    function Se(ee, Pe, Ne, Me) {
      return null === Pe.renderId ? Ze(ee, Pe.baselineVersion, Ne, Me) : `${ee}/${function(ee,Pe,Ne,Me){return`shaderPacks/${ee}/${Pe}/${Ne}-${Me}.webp`}(Pe.packId,Pe.renderId,Ne,Me)}`
    }

    function Ze(ee, Pe, Ne, Me) {
      return `${ee}/${function(ee,Pe,Ne){return`shaderPacks/baseline/${ee}/${Pe}-${Ne}.webp`}(Pe,Ne,Me)}`
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);