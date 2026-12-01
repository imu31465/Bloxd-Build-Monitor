export const id = 128;
export const ids = [128, 133];
export const modules = {
  6249: (FF, jF, pF) => {
    var HF = pF(6254);

    function oF() {}

    function vF() {}
    vF.resetWarningCache = oF, FF.exports = function() {
      function FF(FF, jF, pF, oF, vF, WF) {
        if (WF !== HF) {
          var tF = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw tF.name = "Invariant Violation", tF
        }
      }

      function jF() {
        return FF
      }
      FF.isRequired = FF;
      var pF = {
        array: FF,
        bigint: FF,
        bool: FF,
        func: FF,
        number: FF,
        object: FF,
        string: FF,
        symbol: FF,
        any: FF,
        arrayOf: jF,
        element: FF,
        elementType: FF,
        instanceOf: jF,
        node: FF,
        objectOf: jF,
        oneOf: jF,
        oneOfType: jF,
        shape: jF,
        exact: jF,
        checkPropTypes: vF,
        resetWarningCache: oF
      };
      return pF.PropTypes = pF, pF
    }
  },
  6242: (FF, jF, pF) => {
    FF.exports = pF(6249)()
  },
  6254: FF => {
    FF.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  6315: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => CF,
      h: () => zF
    });
    var HF = pF(51),
      oF = pF(1665),
      vF = pF(1314),
      WF = pF(84),
      tF = pF(4651),
      KF = pF(1429);

    function zF() {
      return !(0, WF.isMobile)()
    }

    function CF(FF) {
      let {
        disabled: jF,
        openFolderPicker: pF,
        onFiles: WF
      } = FF;
      const {
        t: CF
      } = (0, vF.C)(), qF = (0, HF.useRef)(null);
      return (0, KF.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, KF.jsx)("input", {
          ref: qF,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(FF) {
            const jF = Array.from(FF.target.files);
            FF.target.value = "", WF(jF)
          }
        }), zF() && (0, KF.jsx)(oF.f, {
          disabled: jF,
          onClick: pF,
          children: CF("general:chooseFolder")
        }), (0, KF.jsx)(oF.f, {
          disabled: jF,
          onClick: () => {
            (0, tF.f)(qF.current)
          },
          children: CF("general:chooseZip")
        })]
      })
    }
  },
  6312: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => tF,
      e: () => WF,
      g: () => vF
    });
    var HF = pF(4103);
    const oF = [FF => FF.strict ? "strict" : "nonStrict", FF => FF.program];

    function vF(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const HF = {};
      for (const oF in pF) HF[oF] = `\0${oF}\0`;
      return FF(jF, HF).replace(/\0(\w+)\0/g, ((FF, jF) => pF[jF]))
    }

    function WF(FF) {
      return null === FF.file ? null : FF.line > 0 ? `${FF.file}:${FF.line}` : FF.file
    }

    function tF(FF) {
      const jF = new Map(FF.map((FF => [KF(FF).join("."), FF])));
      if (0 === jF.size) return [];
      const pF = CF([...jF.values()]);
      return 0 === pF[0].length ? [] : pF
    }

    function KF(FF) {
      return oF.map((jF => jF(FF)))
    }
    const zF = oF.map((FF => new Set(HF.e.map(FF)).size));

    function CF(FF) {
      const jF = oF.map((jF => new Set(FF.map(jF)))),
        pF = jF.reduce(((FF, jF) => FF * jF.size), 1),
        HF = jF.every(((FF, jF) => 1 === FF.size || FF.size === zF[jF]));
      if (pF === FF.length && HF) return [oF.filter(((FF, pF) => 1 === jF[pF].size)).map((jF => jF(FF[0])))];
      let vF = null;
      for (let WF = 0; WF < oF.length; WF++) {
        if (1 === jF[WF].size) continue;
        const pF = qF(FF, oF[WF]).flatMap(CF);
        (null === vF || pF.length < vF.length) && (vF = pF)
      }
      return vF
    }

    function qF(FF, jF) {
      const pF = new Map;
      for (const oF of FF) {
        var HF;
        const FF = jF(oF);
        pF.set(FF, [...null !== (HF = pF.get(FF)) && void 0 !== HF ? HF : [], oF])
      }
      return [...pF.values()]
    }
  },
  7939: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      ShaderPackPublishForm: () => RF
    });
    var HF = pF(51),
      oF = pF(7917),
      vF = pF(185),
      WF = pF(4112),
      tF = pF(1550),
      KF = pF(1665),
      zF = pF(1920),
      CF = pF(1247),
      qF = pF(7943),
      gF = pF(7947),
      iF = pF(1712),
      lF = pF(1314),
      sF = pF(7960),
      ZF = pF(7989),
      yF = pF(7911),
      JF = pF(1429);

    function RF(FF) {
      var jF, pF, qF;
      let {
        existing: RF,
        onPublished: hF
      } = FF;
      const {
        t: OF
      } = (0, lF.C)(), {
        userContext: YF,
        isUserContextUpdating: XF
      } = (0, CF.c)(), [QF, mF] = (0, HF.useState)(null), [IF, MF] = (0, HF.useState)(0), [TF, LF] = (0, HF.useState)(null !== (jF = null === RF || void 0 === RF ? void 0 : RF.name) && void 0 !== jF ? jF : ""), xF = (0, HF.useRef)(TF), fF = (0, HF.useRef)(""), aF = FF => {
        xF.current = FF, LF(FF)
      }, [VF, EF] = (0, HF.useState)(null !== (pF = null === RF || void 0 === RF ? void 0 : RF.description) && void 0 !== pF ? pF : ""), dF = (0, HF.useRef)(VF), nF = (0, HF.useRef)(""), BF = FF => {
        dF.current = FF, EF(FF)
      }, [AF, UF] = (0, HF.useState)(!1), {
        loading: eF,
        error: GF,
        setError: SF,
        onFiles: wF
      } = (0, gF.f)((async FF => {
        const jF = await (0, sF.loadPageShaderPackCompiler)();
        if (!jF) return void SF(OF("shaderPack:compilerUnavailable"));
        const pF = await (0, ZF.f)(jF, FF.files);
        if (mF({
            pack: FF,
            validation: pF,
            sourceBytes: (0, WF.x)(FF.files)
          }), !RF) {
          var HF;
          if ("" !== xF.current.trim() && xF.current !== fF.current || (fF.current = (0, oF.R)(FF.manifest.name.trim(), oF.B), aF(fF.current)), "" === dF.current.trim() || dF.current === nF.current) nF.current = (0, oF.R)((null !== (HF = FF.manifest.description) && void 0 !== HF ? HF : "").trim(), oF.s), BF(nF.current);
          MF((FF => FF + 1))
        }
      })), cF = !XF && !YF.isLoggedIn() && !vF.d.offlineMode, uF = TF.trim(), rF = uF.length < oF.F, kF = null !== QF && !1 !== (null === (qF = QF.validation) || void 0 === qF ? void 0 : qF.ok) && !eF && !rF && !cF && !XF;
      return (0, JF.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, JF.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: RF ? OF("shaderPackListing:uploadIntro", {
            minutes: String(oF.K / 6e4)
          }) : OF("shaderPackListing:publishIntro")
        }), (0, JF.jsx)(bF, {}), cF && (0, JF.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: OF("shaderPackListing:publishNeedsLogin")
        }), (0, JF.jsx)(gF.e, {
          busy: eF,
          disabled: eF || AF,
          onFiles: FF => {
            mF(null), wF(FF)
          }
        }), QF && (0, JF.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, JF.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: QF.pack.manifest.name
          }), (0, JF.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [OF("shaderPackListing:sizeValue", {
              kilobytes: String((0, yF.M)(QF.sourceBytes))
            }), " \xb7", " ", OF("shaderPackListing:filesValue", {
              files: String(QF.pack.files.length)
            })]
          }), (0, JF.jsx)(DF, {
            picked: QF
          })]
        }), !RF && (0, JF.jsxs)(JF.Fragment, {
          children: [(0, JF.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, JF.jsx)("span", {
              children: OF("general:name")
            }), (0, JF.jsx)(zF.e, {
              className: "ShaderPackPublishInput",
              defaultValue: TF,
              maxLength: oF.B,
              onValueChange: aF
            }, IF), QF && rF && (0, JF.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: OF("shaderPackListing:nameTooShort", {
                min: String(oF.F)
              })
            })]
          }), (0, JF.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, JF.jsx)("span", {
              children: OF("general:description")
            }), (0, JF.jsx)(zF.e, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: VF,
              maxLength: oF.s,
              onValueChange: BF,
              useTextarea: !0
            }, IF)]
          })]
        }), GF && (0, JF.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: GF
        }), (0, JF.jsxs)(KF.l, {
          className: "ShaderPackPublishButton",
          disabled: !kF,
          loading: AF,
          onClick: () => {
            !async function() {
              var FF;
              if (!QF) return;
              const {
                name: jF,
                description: pF
              } = null !== RF && void 0 !== RF ? RF : {
                name: uF,
                description: VF.trim()
              }, HF = {
                packId: null !== (FF = null === RF || void 0 === RF ? void 0 : RF.packId) && void 0 !== FF ? FF : null,
                name: jF,
                description: pF,
                apiVersion: QF.pack.manifest.apiVersion,
                files: (0, WF.u)(QF.pack.files),
                keepCircleShadows: !0 === QF.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(HF)).byteLength > 1024 * oF.Q) SF(OF("shaderPackListing:publishTooBig", {
                kilobytes: String(oF.Q)
              }));
              else {
                UF(!0), SF(null);
                try {
                  hF(await iF.e.publishShaderPack(YF, HF))
                } catch (vF) {
                  console.error("Failed to publish the shader pack", vF), SF((0, yF.t)(vF, OF, "shaderPackListing:publishFailed"))
                } finally {
                  UF(!1)
                }
              }
            }()
          },
          children: [(0, JF.jsx)(tF.e, {
            name: "upload"
          }), " ", OF(RF ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function DF(FF) {
      let {
        picked: jF
      } = FF;
      const {
        t: pF
      } = (0, lF.C)(), {
        validation: HF
      } = jF;
      return null === HF ? (0, JF.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: pF("shaderPackListing:publishUnchecked")
      }) : HF.ok ? (0, JF.jsxs)(JF.Fragment, {
        children: [(0, JF.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, JF.jsx)(tF.e, {
            name: "circle-check"
          }), " ", pF("shaderPackListing:publishReady")]
        }), HF.offInStrict.length > 0 && (0, JF.jsxs)(JF.Fragment, {
          children: [(0, JF.jsxs)("div", {
            className: "ShaderPackPublishNote Warning",
            children: [(0, JF.jsx)(tF.e, {
              name: "triangle-exclamation"
            }), " ", pF("shaderPack:offInStrict")]
          }), (0, JF.jsx)(qF.d, {
            diagnostics: HF.offInStrict,
            t: pF
          })]
        })]
      }) : (0, JF.jsxs)(JF.Fragment, {
        children: [(0, JF.jsxs)("div", {
          className: "ShaderPackPublishNote Error",
          children: [(0, JF.jsx)(tF.e, {
            name: "triangle-exclamation"
          }), " ", pF("shaderPackListing:publishHasErrors")]
        }), (0, JF.jsx)(qF.d, {
          diagnostics: HF.errors,
          more: HF.moreErrors,
          t: pF
        })]
      })
    }
    const hF = "\0";

    function bF() {
      const {
        t: FF
      } = (0, lF.C)(), [jF, pF] = FF("shaderPackListing:bloxdhubHelp", {
        site: hF
      }).split(hF);
      return (0, JF.jsxs)("p", {
        className: "ShaderPackPublishIntro",
        children: [jF, (0, JF.jsx)("a", {
          className: "ShaderPackPublishLink",
          href: oF.i,
          target: "_blank",
          rel: "noopener noreferrer",
          children: oF.c
        }), pF]
      })
    }
  },
  7936: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      default: () => CF
    });
    var HF = pF(1730),
      oF = pF(1665),
      vF = pF(1314),
      WF = pF(7939),
      tF = pF(7925),
      KF = pF(7911),
      zF = pF(1429);

    function CF() {
      const {
        t: FF
      } = (0, vF.C)(), jF = (0, HF.useNavigatePreserveSearch)();
      return (0, tF.e)(), (0, zF.jsxs)("div", {
        className: "ShaderPackPublishPage AnimFadeIn",
        children: [(0, zF.jsx)("div", {
          className: "ShaderPackPublishBack",
          children: (0, zF.jsx)(oF.c, {
            onClick: () => {
              jF(KF.P)
            },
            children: FF("shaderPackListing:backToPacks")
          })
        }), (0, zF.jsx)("h1", {
          className: "ShaderPackPublishTitle",
          children: FF("shaderPackListing:publishTitle")
        }), (0, zF.jsx)(WF.ShaderPackPublishForm, {
          existing: null,
          onPublished: FF => {
            jF((0, KF.U)(FF.packId), {
              replace: !0
            })
          }
        })]
      })
    }
  },
  7925: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => gF,
      i: () => iF,
      l: () => qF,
      p: () => lF
    });
    var HF = pF(51),
      oF = pF(7917),
      vF = pF(1712),
      WF = pF(7911),
      tF = pF(7928),
      KF = pF(1247);
    const zF = "shaderPackListingView",
      CF = "shaderPackListingFilterOpen";

    function qF() {
      var FF;
      const [jF, pF] = (0, tF.e)(zF, oF.I[0]);
      return [null !== (FF = oF.I.find((FF => FF === jF))) && void 0 !== FF ? FF : oF.I[0], pF]
    }

    function gF() {
      (0, HF.useEffect)((() => () => {
        window.location.pathname.startsWith(WF.P) || (0, WF.j)()
      }), [])
    }

    function iF() {
      return (0, tF.e)(CF, !1)
    }

    function lF() {
      const {
        userContext: FF,
        isUserContextUpdating: jF
      } = (0, KF.c)(), [pF, oF] = (0, HF.useState)(null), WF = (0, HF.useRef)(new Set);

      function tF(FF, jF) {
        oF((pF => {
          const HF = new Set(pF);
          return jF ? HF.add(FF) : HF.delete(FF), HF
        }))
      }
      return (0, HF.useEffect)((() => {
        if (jF) return;
        let pF = !1;
        return vF.e.getFavouriteShaderPacks(FF).then((FF => {
          pF || oF(new Set(FF))
        })).catch((FF => {
          console.error("Failed to get favourite shader packs", FF), pF || oF(new Set)
        })), () => {
          pF = !0
        }
      }), [FF, jF]), {
        isFavourite: FF => null === pF ? null : pF.has(FF),
        toggle: function(jF) {
          if (null === pF || WF.current.has(jF)) return;
          WF.current.add(jF);
          const HF = !pF.has(jF);
          tF(jF, HF), (HF ? vF.e.favouriteShaderPack(FF, jF) : vF.e.unfavouriteShaderPack(FF, jF)).catch((FF => {
            console.error("Failed to change a favourite shader pack", FF), tF(jF, !HF)
          })).finally((() => {
            WF.current.delete(jF)
          }))
        }
      }
    }
  },
  7911: (FF, jF, pF) => {
    pF.d(jF, {
      $: () => fF,
      A: () => mF,
      B: () => CF,
      F: () => MF,
      J: () => sF,
      M: () => dF,
      N: () => VF,
      P: () => WF,
      S: () => EF,
      U: () => KF,
      X: () => tF,
      d: () => JF,
      db: () => aF,
      h: () => XF,
      hb: () => RF,
      i: () => ZF,
      j: () => gF,
      k: () => qF,
      kb: () => IF,
      n: () => TF,
      p: () => iF,
      q: () => LF,
      t: () => nF,
      w: () => lF,
      z: () => yF
    });
    var HF = pF(7917),
      oF = pF(147),
      vF = pF(5716);
    const WF = "/shader-packs",
      tF = `${WF}/publish`;

    function KF(FF) {
      return `${WF}/${encodeURIComponent(FF)}`
    }
    let zF = null;

    function CF(FF) {
      zF = FF
    }

    function qF() {
      return zF
    }

    function gF() {
      zF = null
    }

    function iF(FF) {
      return FF.playerHasRank("developer") || FF.playerHasRank("admin")
    }
    const lF = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      sF = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function ZF(FF, jF) {
      return FF.withFeatures.includes(jF) ? "with" : FF.withoutFeatures.includes(jF) ? "without" : null
    }

    function yF(FF) {
      return null === FF ? "with" : "with" === FF ? "without" : null
    }

    function JF(FF) {
      return "with" === FF ? "only" : null === FF ? "include" : void 0
    }

    function RF(FF, jF) {
      const pF = ZF(FF, jF),
        HF = FF => FF.filter((FF => FF !== jF));
      return {
        withFeatures: null === pF ? [...FF.withFeatures, jF] : HF(FF.withFeatures),
        withoutFeatures: "with" === pF ? [...FF.withoutFeatures, jF] : HF(FF.withoutFeatures)
      }
    }
    const DF = "section",
      hF = "sort",
      bF = "filters",
      OF = "q",
      YF = "banned",
      XF = "popular",
      QF = "strict";

    function mF(FF) {
      var jF, pF, oF;
      const WF = FF.get(DF),
        tF = (null !== (jF = FF.get(bF)) && void 0 !== jF ? jF : QF).split(","),
        KF = FF.get(YF);
      return {
        section: "favourites" === WF || "mine" === WF ? WF : "explore",
        sort: null !== (pF = HF.x.find((jF => jF === FF.get(hF)))) && void 0 !== pF ? pF : XF,
        withFeatures: lF.filter((FF => tF.includes(FF) && !tF.includes(`-${FF}`))),
        withoutFeatures: lF.filter((FF => tF.includes(`-${FF}`))),
        searchQuery: (null === (oF = FF.get(OF)) || void 0 === oF ? void 0 : oF.slice(0, HF.L)) || null,
        pageNumber: (0, vF.d)(FF.get(vF.c)),
        banned: "only" === KF ? "with" : "include" === KF ? null : "without"
      }
    }

    function IF(FF, jF) {
      var pF;
      const HF = xF(jF);
      (0, vF.h)(FF, DF, "explore" === jF.section ? null : jF.section), (0, vF.h)(FF, hF, jF.sort === XF ? null : jF.sort), (0, vF.h)(FF, bF, HF === QF ? null : HF), (0, vF.h)(FF, OF, jF.searchQuery), (0, vF.h)(FF, YF, null !== (pF = JF(jF.banned)) && void 0 !== pF ? pF : null), (0, vF.k)(FF, jF.pageNumber)
    }

    function MF(FF) {
      const jF = new URLSearchParams;
      return IF(jF, {
        section: "explore",
        sort: XF,
        withFeatures: "strict" === FF ? [FF] : [FF, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${WF}?${jF.toString()}`
    }

    function TF(FF) {
      return xF(FF) === QF
    }

    function LF(FF) {
      return null !== FF.searchQuery || "with" === FF.banned || xF(FF) !== QF
    }

    function xF(FF) {
      return lF.flatMap((jF => {
        const pF = ZF(FF, jF);
        return "with" === pF ? [jF] : "without" === pF ? [`-${jF}`] : []
      })).join(",")
    }
    const fF = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      aF = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function VF(FF) {
      return Math.round(100 * Math.max(0, 1 - 1 / FF))
    }

    function EF(FF, jF, pF, oF) {
      const vF = [];
      FF.isBanned && vF.push({
        tone: "warning",
        text: oF("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: WF
      } = FF;
      if (null === FF.brokenError || WF && !WF.error || vF.push({
          tone: "warning",
          text: oF("shaderPackListing:ownerBroken"),
          detail: FF.brokenError
        }), null !== WF && void 0 !== WF && WF.error) vF.push({
        tone: "warning",
        text: oF(jF ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, HF.m)(WF.error) ? null : WF.error
      });
      else if (WF) {
        const FF = null === WF.renderNotBefore ? 0 : WF.renderNotBefore - pF,
          HF = String(Math.ceil(FF / 6e4)),
          tF = oF(jF ? FF > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : FF > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: HF
          });
        vF.push({
          tone: "info",
          text: tF,
          detail: null
        })
      }
      return FF.listed || vF.push({
        tone: "info",
        text: oF("shaderPackListing:ownerUnlisted"),
        detail: null
      }), vF
    }

    function dF(FF) {
      return Math.max(1, Math.round(FF / 1024))
    }

    function nF(FF, jF, pF) {
      return FF instanceof oF.e && FF.errorMessageForUser ? FF.errorMessageForUser : jF(pF)
    }
  },
  7928: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => vF
    });
    var HF = pF(51),
      oF = pF(29);

    function vF(FF, jF) {
      var pF;
      const [vF, WF] = (0, HF.useState)(null !== (pF = oF.j.getItem(FF)) && void 0 !== pF ? pF : jF);
      return [vF, jF => {
        oF.j.setItem(FF, jF), WF(jF)
      }]
    }
  },
  7917: (FF, jF, pF) => {
    pF.d(jF, {
      B: () => tF,
      F: () => WF,
      I: () => HF,
      K: () => gF,
      L: () => CF,
      M: () => DF,
      Q: () => qF,
      R: () => zF,
      c: () => lF,
      f: () => ZF,
      i: () => sF,
      j: () => iF,
      m: () => RF,
      q: () => bF,
      s: () => KF,
      t: () => oF,
      v: () => hF,
      x: () => vF
    });
    const HF = ["forest", "desert", "water", "night", "cave"];
    const oF = {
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
      vF = ["popular", "updated", "newest"],
      WF = 3,
      tF = 32,
      KF = 300;

    function zF(FF, jF) {
      return FF.slice(0, jF).replace(/[\uD800-\uDBFF]$/, "")
    }
    const CF = 64,
      qF = 512,
      gF = 18e5;

    function iF(FF) {
      const jF = FF,
        pF = null === jF || void 0 === jF ? void 0 : jF.files;
      return "number" === typeof(null === jF || void 0 === jF ? void 0 : jF.apiVersion) && "string" === typeof jF.name && (null === jF.author || "string" === typeof jF.author) && (void 0 === jF.keepCircleShadows || "boolean" === typeof jF.keepCircleShadows) && "object" === typeof pF && null !== pF && Object.values(pF).every((FF => "string" === typeof FF))
    }
    const lF = "Bloxdhub",
      sF = "https://bloxdhub.com/shaders";

    function ZF(FF) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(FF)}`
    }
    const yF = "Screenshot generation failed.",
      JF = "Its screenshots couldn't be generated:";

    function RF(FF) {
      var jF;
      return FF === yF || null !== (jF = null === FF || void 0 === FF ? void 0 : FF.startsWith(JF)) && void 0 !== jF && jF
    }

    function DF(FF, jF) {
      return `shaderPacks/${FF}/${jF}.json`
    }

    function hF(FF, jF, pF, HF) {
      return null === jF.renderId ? bF(FF, jF.baselineVersion, pF, HF) : `${FF}/${function(FF,jF,pF,HF){return`shaderPacks/${FF}/${jF}/${pF}-${HF}.webp`}(jF.packId,jF.renderId,pF,HF)}`
    }

    function bF(FF, jF, pF, HF) {
      return `${FF}/${function(FF,jF,pF){return`shaderPacks/baseline/${FF}/${jF}-${pF}.webp`}(jF,pF,HF)}`
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);