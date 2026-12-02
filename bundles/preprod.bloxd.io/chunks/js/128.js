export const id = 128;
export const ids = [128, 133];
export const modules = {
  6412: (VV, XV, PV) => {
    var tV = PV(6420);

    function pV() {}

    function fV() {}
    fV.resetWarningCache = pV, VV.exports = function() {
      function VV(VV, XV, PV, pV, fV, IV) {
        if (IV !== tV) {
          var SV = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw SV.name = "Invariant Violation", SV
        }
      }

      function XV() {
        return VV
      }
      VV.isRequired = VV;
      var PV = {
        array: VV,
        bigint: VV,
        bool: VV,
        func: VV,
        number: VV,
        object: VV,
        string: VV,
        symbol: VV,
        any: VV,
        arrayOf: XV,
        element: VV,
        elementType: VV,
        instanceOf: XV,
        node: VV,
        objectOf: XV,
        oneOf: XV,
        oneOfType: XV,
        shape: XV,
        exact: XV,
        checkPropTypes: fV,
        resetWarningCache: pV
      };
      return PV.PropTypes = PV, PV
    }
  },
  6410: (VV, XV, PV) => {
    VV.exports = PV(6412)()
  },
  6420: VV => {
    VV.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  6482: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => ZV,
      g: () => jV
    });
    var tV = PV(70),
      pV = PV(1736),
      fV = PV(1338),
      IV = PV(112),
      SV = PV(4945),
      gV = PV(1452);

    function jV() {
      return !(0, IV.isMobile)()
    }

    function ZV(VV) {
      let {
        disabled: XV,
        openFolderPicker: PV,
        onFiles: IV
      } = VV;
      const {
        t: ZV
      } = (0, fV.F)(), cV = (0, tV.useRef)(null);
      return (0, gV.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, gV.jsx)("input", {
          ref: cV,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(VV) {
            const XV = Array.from(VV.target.files);
            VV.target.value = "", IV(XV)
          }
        }), jV() && (0, gV.jsx)(pV.d, {
          disabled: XV,
          onClick: PV,
          children: ZV("general:chooseFolder")
        }), (0, gV.jsx)(pV.d, {
          disabled: XV,
          onClick: () => {
            (0, SV.g)(cV.current)
          },
          children: ZV("general:chooseZip")
        })]
      })
    }
  },
  6476: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => SV,
      f: () => IV,
      i: () => fV
    });
    var tV = PV(4400);
    const pV = [VV => VV.strict ? "strict" : "nonStrict", VV => VV.program];

    function fV(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const tV = {};
      for (const pV in PV) tV[pV] = `\0${pV}\0`;
      return VV(XV, tV).replace(/\0(\w+)\0/g, ((VV, XV) => PV[XV]))
    }

    function IV(VV) {
      return null === VV.file ? null : VV.line > 0 ? `${VV.file}:${VV.line}` : VV.file
    }

    function SV(VV) {
      const XV = new Map(VV.map((VV => [gV(VV).join("."), VV])));
      if (0 === XV.size) return [];
      const PV = ZV([...XV.values()]);
      return 0 === PV[0].length ? [] : PV
    }

    function gV(VV) {
      return pV.map((XV => XV(VV)))
    }
    const jV = pV.map((VV => new Set(tV.d.map(VV)).size));

    function ZV(VV) {
      const XV = pV.map((XV => new Set(VV.map(XV)))),
        PV = XV.reduce(((VV, XV) => VV * XV.size), 1),
        tV = XV.every(((VV, XV) => 1 === VV.size || VV.size === jV[XV]));
      if (PV === VV.length && tV) return [pV.filter(((VV, PV) => 1 === XV[PV].size)).map((XV => XV(VV[0])))];
      let fV = null;
      for (let IV = 0; IV < pV.length; IV++) {
        if (1 === XV[IV].size) continue;
        const PV = cV(VV, pV[IV]).flatMap(ZV);
        (null === fV || PV.length < fV.length) && (fV = PV)
      }
      return fV
    }

    function cV(VV, XV) {
      const PV = new Map;
      for (const pV of VV) {
        var tV;
        const VV = XV(pV);
        PV.set(VV, [...null !== (tV = PV.get(VV)) && void 0 !== tV ? tV : [], pV])
      }
      return [...PV.values()]
    }
  },
  8076: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      ShaderPackPublishForm: () => sV
    });
    var tV = PV(70),
      pV = PV(8046),
      fV = PV(227),
      IV = PV(4408),
      SV = PV(1596),
      gV = PV(1736),
      jV = PV(1982),
      ZV = PV(1270),
      cV = PV(8082),
      bV = PV(8087),
      kV = PV(1786),
      LV = PV(1338),
      TV = PV(8105),
      wV = PV(8123),
      nV = PV(8043),
      eV = PV(1452);

    function sV(VV) {
      var XV, PV, cV;
      let {
        existing: sV,
        onPublished: UV
      } = VV;
      const {
        t: lV
      } = (0, LV.F)(), {
        userContext: EV,
        isUserContextUpdating: OV
      } = (0, ZV.d)(), [FV, KV] = (0, tV.useState)(null), [rV, WV] = (0, tV.useState)(0), [dV, aV] = (0, tV.useState)(null !== (XV = null === sV || void 0 === sV ? void 0 : sV.name) && void 0 !== XV ? XV : ""), iV = (0, tV.useRef)(dV), zV = (0, tV.useRef)(""), uV = VV => {
        iV.current = VV, aV(VV)
      }, [vV, DV] = (0, tV.useState)(null !== (PV = null === sV || void 0 === sV ? void 0 : sV.description) && void 0 !== PV ? PV : ""), BV = (0, tV.useRef)(vV), QV = (0, tV.useRef)(""), oV = VV => {
        BV.current = VV, DV(VV)
      }, [hV, qV] = (0, tV.useState)(!1), {
        loading: GV,
        error: JV,
        setError: NV,
        onFiles: RV
      } = (0, bV.g)((async VV => {
        const XV = await (0, TV.loadPageShaderPackCompiler)();
        if (!XV) return void NV(lV("shaderPack:compilerUnavailable"));
        const PV = await (0, wV.h)(XV, VV.files);
        if (KV({
            pack: VV,
            validation: PV,
            sourceBytes: (0, IV.A)(VV.files)
          }), !sV) {
          var tV;
          if ("" !== iV.current.trim() && iV.current !== zV.current || (zV.current = (0, pV.Y)(VV.manifest.name.trim(), pV.C), uV(zV.current)), "" === BV.current.trim() || BV.current === QV.current) QV.current = (0, pV.Y)((null !== (tV = VV.manifest.description) && void 0 !== tV ? tV : "").trim(), pV.q), oV(QV.current);
          WV((VV => VV + 1))
        }
      })), MV = !OV && !EV.isLoggedIn() && !fV.b.offlineMode, AV = dV.trim(), yV = AV.length < pV.E, xV = null !== FV && !1 !== (null === (cV = FV.validation) || void 0 === cV ? void 0 : cV.ok) && !GV && !yV && !MV && !OV;
      return (0, eV.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, eV.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: sV ? lV("shaderPackListing:uploadIntro", {
            minutes: String(pV.J / 6e4)
          }) : lV("shaderPackListing:publishIntro")
        }), (0, eV.jsx)(CV, {}), MV && (0, eV.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: lV("shaderPackListing:publishNeedsLogin")
        }), (0, eV.jsx)(bV.d, {
          busy: GV,
          disabled: GV || hV,
          onFiles: VV => {
            KV(null), RV(VV)
          }
        }), FV && (0, eV.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, eV.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: FV.pack.manifest.name
          }), (0, eV.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [lV("shaderPackListing:sizeValue", {
              kilobytes: String((0, nV.L)(FV.sourceBytes))
            }), " \xb7", " ", lV("shaderPackListing:filesValue", {
              files: String(FV.pack.files.length)
            })]
          }), (0, eV.jsx)(YV, {
            picked: FV
          })]
        }), !sV && (0, eV.jsxs)(eV.Fragment, {
          children: [(0, eV.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, eV.jsx)("span", {
              children: lV("general:name")
            }), (0, eV.jsx)(jV.c, {
              className: "ShaderPackPublishInput",
              defaultValue: dV,
              maxLength: pV.C,
              onValueChange: uV
            }, rV), FV && yV && (0, eV.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: lV("shaderPackListing:nameTooShort", {
                min: String(pV.E)
              })
            })]
          }), (0, eV.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, eV.jsx)("span", {
              children: lV("general:description")
            }), (0, eV.jsx)(jV.c, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: vV,
              maxLength: pV.q,
              onValueChange: oV,
              useTextarea: !0
            }, rV)]
          })]
        }), JV && (0, eV.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: JV
        }), (0, eV.jsxs)(gV.k, {
          className: "ShaderPackPublishButton",
          disabled: !xV,
          loading: hV,
          onClick: () => {
            !async function() {
              var VV;
              if (!FV) return;
              const {
                name: XV,
                description: PV
              } = null !== sV && void 0 !== sV ? sV : {
                name: AV,
                description: vV.trim()
              }, tV = {
                packId: null !== (VV = null === sV || void 0 === sV ? void 0 : sV.packId) && void 0 !== VV ? VV : null,
                name: XV,
                description: PV,
                apiVersion: FV.pack.manifest.apiVersion,
                files: (0, IV.x)(FV.pack.files),
                keepCircleShadows: !0 === FV.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(tV)).byteLength > 1024 * pV.U) NV(lV("shaderPackListing:publishTooBig", {
                kilobytes: String(pV.U)
              }));
              else {
                qV(!0), NV(null);
                try {
                  UV(await kV.e.publishShaderPack(EV, tV))
                } catch (fV) {
                  console.error("Failed to publish the shader pack", fV), NV((0, nV.v)(fV, lV, "shaderPackListing:publishFailed"))
                } finally {
                  qV(!1)
                }
              }
            }()
          },
          children: [(0, eV.jsx)(SV.e, {
            name: "upload"
          }), " ", lV(sV ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function YV(VV) {
      let {
        picked: XV
      } = VV;
      const {
        t: PV
      } = (0, LV.F)(), {
        validation: tV
      } = XV;
      return null === tV ? (0, eV.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: PV("shaderPackListing:publishUnchecked")
      }) : tV.ok ? (0, eV.jsxs)(eV.Fragment, {
        children: [(0, eV.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, eV.jsx)(SV.e, {
            name: "circle-check"
          }), " ", PV("shaderPackListing:publishReady")]
        }), tV.offInStrict.length > 0 && (0, eV.jsxs)(eV.Fragment, {
          children: [(0, eV.jsxs)("div", {
            className: "ShaderPackPublishNote Warning",
            children: [(0, eV.jsx)(SV.e, {
              name: "triangle-exclamation"
            }), " ", PV("shaderPack:offInStrict")]
          }), (0, eV.jsx)(cV.e, {
            diagnostics: tV.offInStrict,
            t: PV
          })]
        })]
      }) : (0, eV.jsxs)(eV.Fragment, {
        children: [(0, eV.jsxs)("div", {
          className: "ShaderPackPublishNote Error",
          children: [(0, eV.jsx)(SV.e, {
            name: "triangle-exclamation"
          }), " ", PV("shaderPackListing:publishHasErrors")]
        }), (0, eV.jsx)(cV.e, {
          diagnostics: tV.errors,
          more: tV.moreErrors,
          t: PV
        })]
      })
    }
    const UV = "\0";

    function CV() {
      const {
        t: VV
      } = (0, LV.F)(), [XV, PV] = VV("shaderPackListing:bloxdhubHelp", {
        site: UV
      }).split(UV);
      return (0, eV.jsxs)("p", {
        className: "ShaderPackPublishIntro",
        children: [XV, (0, eV.jsx)("a", {
          className: "ShaderPackPublishLink",
          href: pV.h,
          target: "_blank",
          rel: "noopener noreferrer",
          children: pV.b
        }), PV]
      })
    }
  },
  8070: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      default: () => ZV
    });
    var tV = PV(1799),
      pV = PV(1736),
      fV = PV(1338),
      IV = PV(8076),
      SV = PV(8060),
      gV = PV(8043),
      jV = PV(1452);

    function ZV() {
      const {
        t: VV
      } = (0, fV.F)(), XV = (0, tV.useNavigatePreserveSearch)();
      return (0, SV.d)(), (0, jV.jsxs)("div", {
        className: "ShaderPackPublishPage AnimFadeIn",
        children: [(0, jV.jsx)("div", {
          className: "ShaderPackPublishBack",
          children: (0, jV.jsx)(pV.c, {
            onClick: () => {
              XV(gV.R)
            },
            children: VV("shaderPackListing:backToPacks")
          })
        }), (0, jV.jsx)("h1", {
          className: "ShaderPackPublishTitle",
          children: VV("shaderPackListing:publishTitle")
        }), (0, jV.jsx)(IV.ShaderPackPublishForm, {
          existing: null,
          onPublished: VV => {
            XV((0, gV.W)(VV.packId), {
              replace: !0
            })
          }
        })]
      })
    }
  },
  8060: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => bV,
      g: () => kV,
      j: () => cV,
      m: () => LV
    });
    var tV = PV(70),
      pV = PV(8046),
      fV = PV(1786),
      IV = PV(8043),
      SV = PV(8062),
      gV = PV(1270);
    const jV = "shaderPackListingView",
      ZV = "shaderPackListingFilterOpen";

    function cV() {
      var VV;
      const [XV, PV] = (0, SV.d)(jV, pV.F[0]);
      return [null !== (VV = pV.F.find((VV => VV === XV))) && void 0 !== VV ? VV : pV.F[0], PV]
    }

    function bV() {
      (0, tV.useEffect)((() => () => {
        window.location.pathname.startsWith(IV.R) || (0, IV.h)()
      }), [])
    }

    function kV() {
      return (0, SV.d)(ZV, !1)
    }

    function LV() {
      const {
        userContext: VV,
        isUserContextUpdating: XV
      } = (0, gV.d)(), [PV, pV] = (0, tV.useState)(null), IV = (0, tV.useRef)(new Set);

      function SV(VV, XV) {
        pV((PV => {
          const tV = new Set(PV);
          return XV ? tV.add(VV) : tV.delete(VV), tV
        }))
      }
      return (0, tV.useEffect)((() => {
        if (XV) return;
        let PV = !1;
        return fV.e.getFavouriteShaderPacks(VV).then((VV => {
          PV || pV(new Set(VV))
        })).catch((VV => {
          console.error("Failed to get favourite shader packs", VV), PV || pV(new Set)
        })), () => {
          PV = !0
        }
      }), [VV, XV]), {
        isFavourite: VV => null === PV ? null : PV.has(VV),
        toggle: function(XV) {
          if (null === PV || IV.current.has(XV)) return;
          IV.current.add(XV);
          const tV = !PV.has(XV);
          SV(XV, tV), (tV ? fV.e.favouriteShaderPack(VV, XV) : fV.e.unfavouriteShaderPack(VV, XV)).catch((VV => {
            console.error("Failed to change a favourite shader pack", VV), SV(XV, !tV)
          })).finally((() => {
            IV.current.delete(XV)
          }))
        }
      }
    }
  },
  8043: (VV, XV, PV) => {
    PV.d(XV, {
      A: () => nV,
      D: () => KV,
      E: () => ZV,
      F: () => WV,
      I: () => TV,
      L: () => BV,
      P: () => vV,
      R: () => IV,
      S: () => DV,
      W: () => gV,
      Y: () => SV,
      ab: () => zV,
      db: () => uV,
      e: () => eV,
      f: () => OV,
      fb: () => sV,
      g: () => wV,
      h: () => bV,
      jb: () => rV,
      l: () => cV,
      n: () => dV,
      q: () => kV,
      t: () => aV,
      v: () => QV,
      y: () => LV
    });
    var tV = PV(8046),
      pV = PV(185),
      fV = PV(5878);
    const IV = "/shader-packs",
      SV = `${IV}/publish`;

    function gV(VV) {
      return `${IV}/${encodeURIComponent(VV)}`
    }
    let jV = null;

    function ZV(VV) {
      jV = VV
    }

    function cV() {
      return jV
    }

    function bV() {
      jV = null
    }

    function kV(VV) {
      return VV.playerHasRank("developer") || VV.playerHasRank("admin")
    }
    const LV = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      TV = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function wV(VV, XV) {
      return VV.withFeatures.includes(XV) ? "with" : VV.withoutFeatures.includes(XV) ? "without" : null
    }

    function nV(VV) {
      return null === VV ? "with" : "with" === VV ? "without" : null
    }

    function eV(VV) {
      return "with" === VV ? "only" : null === VV ? "include" : void 0
    }

    function sV(VV, XV) {
      const PV = wV(VV, XV),
        tV = VV => VV.filter((VV => VV !== XV));
      return {
        withFeatures: null === PV ? [...VV.withFeatures, XV] : tV(VV.withFeatures),
        withoutFeatures: "with" === PV ? [...VV.withoutFeatures, XV] : tV(VV.withoutFeatures)
      }
    }
    const YV = "section",
      UV = "sort",
      CV = "filters",
      lV = "q",
      EV = "banned",
      OV = "popular",
      FV = "strict";

    function KV(VV) {
      var XV, PV, pV;
      const IV = VV.get(YV),
        SV = (null !== (XV = VV.get(CV)) && void 0 !== XV ? XV : FV).split(","),
        gV = VV.get(EV);
      return {
        section: "favourites" === IV || "mine" === IV ? IV : "explore",
        sort: null !== (PV = tV.B.find((XV => XV === VV.get(UV)))) && void 0 !== PV ? PV : OV,
        withFeatures: LV.filter((VV => SV.includes(VV) && !SV.includes(`-${VV}`))),
        withoutFeatures: LV.filter((VV => SV.includes(`-${VV}`))),
        searchQuery: (null === (pV = VV.get(lV)) || void 0 === pV ? void 0 : pV.slice(0, tV.N)) || null,
        pageNumber: (0, fV.d)(VV.get(fV.b)),
        banned: "only" === gV ? "with" : "include" === gV ? null : "without"
      }
    }

    function rV(VV, XV) {
      var PV;
      const tV = iV(XV);
      (0, fV.f)(VV, YV, "explore" === XV.section ? null : XV.section), (0, fV.f)(VV, UV, XV.sort === OV ? null : XV.sort), (0, fV.f)(VV, CV, tV === FV ? null : tV), (0, fV.f)(VV, lV, XV.searchQuery), (0, fV.f)(VV, EV, null !== (PV = eV(XV.banned)) && void 0 !== PV ? PV : null), (0, fV.g)(VV, XV.pageNumber)
    }

    function WV(VV) {
      const XV = new URLSearchParams;
      return rV(XV, {
        section: "explore",
        sort: OV,
        withFeatures: "strict" === VV ? [VV] : [VV, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${IV}?${XV.toString()}`
    }

    function dV(VV) {
      return iV(VV) === FV
    }

    function aV(VV) {
      return null !== VV.searchQuery || "with" === VV.banned || iV(VV) !== FV
    }

    function iV(VV) {
      return LV.flatMap((XV => {
        const PV = wV(VV, XV);
        return "with" === PV ? [XV] : "without" === PV ? [`-${XV}`] : []
      })).join(",")
    }
    const zV = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      uV = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function vV(VV) {
      return Math.round(100 * Math.max(0, 1 - 1 / VV))
    }

    function DV(VV, XV, PV, pV) {
      const fV = [];
      VV.isBanned && fV.push({
        tone: "warning",
        text: pV("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: IV
      } = VV;
      if (null === VV.brokenError || IV && !IV.error || fV.push({
          tone: "warning",
          text: pV("shaderPackListing:ownerBroken"),
          detail: VV.brokenError
        }), null !== IV && void 0 !== IV && IV.error) fV.push({
        tone: "warning",
        text: pV(XV ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, tV.m)(IV.error) ? null : IV.error
      });
      else if (IV) {
        const VV = null === IV.renderNotBefore ? 0 : IV.renderNotBefore - PV,
          tV = String(Math.ceil(VV / 6e4)),
          SV = pV(XV ? VV > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : VV > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: tV
          });
        fV.push({
          tone: "info",
          text: SV,
          detail: null
        })
      }
      return VV.listed || fV.push({
        tone: "info",
        text: pV("shaderPackListing:ownerUnlisted"),
        detail: null
      }), fV
    }

    function BV(VV) {
      return Math.max(1, Math.round(VV / 1024))
    }

    function QV(VV, XV, PV) {
      return VV instanceof pV.e && VV.errorMessageForUser ? VV.errorMessageForUser : XV(PV)
    }
  },
  8062: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => fV
    });
    var tV = PV(70),
      pV = PV(42);

    function fV(VV, XV) {
      var PV;
      const [fV, IV] = (0, tV.useState)(null !== (PV = pV.l.getItem(VV)) && void 0 !== PV ? PV : XV);
      return [fV, XV => {
        pV.l.setItem(VV, XV), IV(XV)
      }]
    }
  },
  8046: (VV, XV, PV) => {
    PV.d(XV, {
      B: () => fV,
      C: () => SV,
      E: () => IV,
      F: () => tV,
      J: () => bV,
      N: () => ZV,
      R: () => YV,
      U: () => cV,
      Y: () => jV,
      b: () => LV,
      f: () => wV,
      h: () => TV,
      i: () => kV,
      m: () => sV,
      o: () => CV,
      q: () => gV,
      u: () => pV,
      x: () => UV
    });
    const tV = ["forest", "desert", "water", "night", "cave"];
    const pV = {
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
      fV = ["popular", "updated", "newest"],
      IV = 3,
      SV = 32,
      gV = 300;

    function jV(VV, XV) {
      return VV.slice(0, XV).replace(/[\uD800-\uDBFF]$/, "")
    }
    const ZV = 64,
      cV = 512,
      bV = 18e5;

    function kV(VV) {
      const XV = VV,
        PV = null === XV || void 0 === XV ? void 0 : XV.files;
      return "number" === typeof(null === XV || void 0 === XV ? void 0 : XV.apiVersion) && "string" === typeof XV.name && (null === XV.author || "string" === typeof XV.author) && (void 0 === XV.keepCircleShadows || "boolean" === typeof XV.keepCircleShadows) && "object" === typeof PV && null !== PV && Object.values(PV).every((VV => "string" === typeof VV))
    }
    const LV = "Bloxdhub",
      TV = "https://bloxdhub.com/shaders";

    function wV(VV) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(VV)}`
    }
    const nV = "Screenshot generation failed.",
      eV = "Its screenshots couldn't be generated:";

    function sV(VV) {
      var XV;
      return VV === nV || null !== (XV = null === VV || void 0 === VV ? void 0 : VV.startsWith(eV)) && void 0 !== XV && XV
    }

    function YV(VV, XV) {
      return `shaderPacks/${VV}/${XV}.json`
    }

    function UV(VV, XV, PV, tV) {
      return null === XV.renderId ? CV(VV, XV.baselineVersion, PV, tV) : `${VV}/${function(VV,XV,PV,tV){return`shaderPacks/${VV}/${XV}/${PV}-${tV}.webp`}(XV.packId,XV.renderId,PV,tV)}`
    }

    function CV(VV, XV, PV, tV) {
      return `${VV}/${function(VV,XV,PV){return`shaderPacks/baseline/${VV}/${XV}-${PV}.webp`}(XV,PV,tV)}`
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);