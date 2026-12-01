export const id = 128;
export const ids = [128, 133];
export const modules = {
  6138: (ee, Me, Pe) => {
    var Be = Pe(6143);

    function fe() {}

    function Ee() {}
    Ee.resetWarningCache = fe, ee.exports = function() {
      function ee(ee, Me, Pe, fe, Ee, Ne) {
        if (Ne !== Be) {
          var Qe = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Qe.name = "Invariant Violation", Qe
        }
      }

      function Me() {
        return ee
      }
      ee.isRequired = ee;
      var Pe = {
        array: ee,
        bigint: ee,
        bool: ee,
        func: ee,
        number: ee,
        object: ee,
        string: ee,
        symbol: ee,
        any: ee,
        arrayOf: Me,
        element: ee,
        elementType: ee,
        instanceOf: Me,
        node: ee,
        objectOf: Me,
        oneOf: Me,
        oneOfType: Me,
        shape: Me,
        exact: Me,
        checkPropTypes: Ee,
        resetWarningCache: fe
      };
      return Pe.PropTypes = Pe, Pe
    }
  },
  6131: (ee, Me, Pe) => {
    ee.exports = Pe(6138)()
  },
  6143: ee => {
    ee.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  6206: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ue,
      d: () => ge
    });
    var Be = Pe(59),
      fe = Pe(1702),
      Ee = Pe(1355),
      Ne = Pe(105),
      Qe = Pe(4574),
      Fe = Pe(1456);

    function ge() {
      return !(0, Ne.isMobile)()
    }

    function Ue(ee) {
      let {
        disabled: Me,
        openFolderPicker: Pe,
        onFiles: Ne
      } = ee;
      const {
        t: Ue
      } = (0, Ee.A)(), Ke = (0, Be.useRef)(null);
      return (0, Fe.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, Fe.jsx)("input", {
          ref: Ke,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(ee) {
            const Me = Array.from(ee.target.files);
            ee.target.value = "", Ne(Me)
          }
        }), ge() && (0, Fe.jsx)(fe.h, {
          disabled: Me,
          onClick: Pe,
          children: Ue("general:chooseFolder")
        }), (0, Fe.jsx)(fe.h, {
          disabled: Me,
          onClick: () => {
            (0, Qe.g)(Ke.current)
          },
          children: Ue("general:chooseZip")
        })]
      })
    }
  },
  6197: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Qe,
      c: () => Ne,
      d: () => Ee
    });
    var Be = Pe(4060);
    const fe = [ee => ee.strict ? "strict" : "nonStrict", ee => ee.program];

    function Ee(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Be = {};
      for (const fe in Pe) Be[fe] = `\0${fe}\0`;
      return ee(Me, Be).replace(/\0(\w+)\0/g, ((ee, Me) => Pe[Me]))
    }

    function Ne(ee) {
      return null === ee.file ? null : ee.line > 0 ? `${ee.file}:${ee.line}` : ee.file
    }

    function Qe(ee) {
      const Me = new Map(ee.map((ee => [Fe(ee).join("."), ee])));
      if (0 === Me.size) return [];
      const Pe = Ue([...Me.values()]);
      return 0 === Pe[0].length ? [] : Pe
    }

    function Fe(ee) {
      return fe.map((Me => Me(ee)))
    }
    const ge = fe.map((ee => new Set(Be.e.map(ee)).size));

    function Ue(ee) {
      const Me = fe.map((Me => new Set(ee.map(Me)))),
        Pe = Me.reduce(((ee, Me) => ee * Me.size), 1),
        Be = Me.every(((ee, Me) => 1 === ee.size || ee.size === ge[Me]));
      if (Pe === ee.length && Be) return [fe.filter(((ee, Pe) => 1 === Me[Pe].size)).map((Me => Me(ee[0])))];
      let Ee = null;
      for (let Ne = 0; Ne < fe.length; Ne++) {
        if (1 === Me[Ne].size) continue;
        const Pe = Ke(ee, fe[Ne]).flatMap(Ue);
        (null === Ee || Pe.length < Ee.length) && (Ee = Pe)
      }
      return Ee
    }

    function Ke(ee, Me) {
      const Pe = new Map;
      for (const fe of ee) {
        var Be;
        const ee = Me(fe);
        Pe.set(ee, [...null !== (Be = Pe.get(ee)) && void 0 !== Be ? Be : [], fe])
      }
      return [...Pe.values()]
    }
  },
  7798: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      ShaderPackPublishForm: () => Ze
    });
    var Be = Pe(59),
      fe = Pe(7765),
      Ee = Pe(224),
      Ne = Pe(4064),
      Qe = Pe(1585),
      Fe = Pe(1702),
      ge = Pe(1951),
      Ue = Pe(1272),
      Ke = Pe(7807),
      ke = Pe(7812),
      ie = Pe(1754),
      de = Pe(1355),
      me = Pe(7827),
      Oe = Pe(7854),
      Re = Pe(7763),
      ue = Pe(1456);

    function Ze(ee) {
      var Me, Pe, Ke;
      let {
        existing: Ze,
        onPublished: re
      } = ee;
      const {
        t: De
      } = (0, de.A)(), {
        userContext: be,
        isUserContextUpdating: ve
      } = (0, Ue.c)(), [ne, Ae] = (0, Be.useState)(null), [ae, oe] = (0, Be.useState)(0), [we, Je] = (0, Be.useState)(null !== (Me = null === Ze || void 0 === Ze ? void 0 : Ze.name) && void 0 !== Me ? Me : ""), Xe = (0, Be.useRef)(we), le = (0, Be.useRef)(""), Ge = ee => {
        Xe.current = ee, Je(ee)
      }, [Ve, ye] = (0, Be.useState)(null !== (Pe = null === Ze || void 0 === Ze ? void 0 : Ze.description) && void 0 !== Pe ? Pe : ""), Le = (0, Be.useRef)(Ve), Ce = (0, Be.useRef)(""), We = ee => {
        Le.current = ee, ye(ee)
      }, [Ye, Te] = (0, Be.useState)(!1), {
        loading: xe,
        error: He,
        setError: qe,
        onFiles: ze
      } = (0, ke.f)((async ee => {
        const Me = await (0, me.loadPageShaderPackCompiler)();
        if (!Me) return void qe(De("shaderPack:compilerUnavailable"));
        const Pe = await (0, Oe.e)(Me, ee.files);
        if (Ae({
            pack: ee,
            validation: Pe,
            sourceBytes: (0, Ne.w)(ee.files)
          }), !Ze) {
          var Be;
          if ("" !== Xe.current.trim() && Xe.current !== le.current || (le.current = (0, fe.Y)(ee.manifest.name.trim(), fe.F), Ge(le.current)), "" === Le.current.trim() || Le.current === Ce.current) Ce.current = (0, fe.Y)((null !== (Be = ee.manifest.description) && void 0 !== Be ? Be : "").trim(), fe.x), We(Ce.current);
          oe((ee => ee + 1))
        }
      })), pe = !ve && !be.isLoggedIn() && !Ee.e.offlineMode, ce = we.trim(), je = ce.length < fe.I, se = null !== ne && !1 !== (null === (Ke = ne.validation) || void 0 === Ke ? void 0 : Ke.ok) && !xe && !je && !pe && !ve;
      return (0, ue.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, ue.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: Ze ? De("shaderPackListing:uploadIntro", {
            minutes: String(fe.M / 6e4)
          }) : De("shaderPackListing:publishIntro")
        }), (0, ue.jsx)(Ie, {}), pe && (0, ue.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: De("shaderPackListing:publishNeedsLogin")
        }), (0, ue.jsx)(ke.c, {
          busy: xe,
          disabled: xe || Ye,
          onFiles: ee => {
            Ae(null), ze(ee)
          }
        }), ne && (0, ue.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, ue.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: ne.pack.manifest.name
          }), (0, ue.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [De("shaderPackListing:sizeValue", {
              kilobytes: String((0, Re.M)(ne.sourceBytes))
            }), " \xb7", " ", De("shaderPackListing:filesValue", {
              files: String(ne.pack.files.length)
            })]
          }), (0, ue.jsx)(Se, {
            picked: ne
          })]
        }), !Ze && (0, ue.jsxs)(ue.Fragment, {
          children: [(0, ue.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, ue.jsx)("span", {
              children: De("general:name")
            }), (0, ue.jsx)(ge.d, {
              className: "ShaderPackPublishInput",
              defaultValue: we,
              maxLength: fe.F,
              onValueChange: Ge
            }, ae), ne && je && (0, ue.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: De("shaderPackListing:nameTooShort", {
                min: String(fe.I)
              })
            })]
          }), (0, ue.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, ue.jsx)("span", {
              children: De("general:description")
            }), (0, ue.jsx)(ge.d, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: Ve,
              maxLength: fe.x,
              onValueChange: We,
              useTextarea: !0
            }, ae)]
          })]
        }), He && (0, ue.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: He
        }), (0, ue.jsxs)(Fe.o, {
          className: "ShaderPackPublishButton",
          disabled: !se,
          loading: Ye,
          onClick: () => {
            !async function() {
              var ee;
              if (!ne) return;
              const {
                name: Me,
                description: Pe
              } = null !== Ze && void 0 !== Ze ? Ze : {
                name: ce,
                description: Ve.trim()
              }, Be = {
                packId: null !== (ee = null === Ze || void 0 === Ze ? void 0 : Ze.packId) && void 0 !== ee ? ee : null,
                name: Me,
                description: Pe,
                apiVersion: ne.pack.manifest.apiVersion,
                files: (0, Ne.v)(ne.pack.files),
                keepCircleShadows: !0 === ne.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(Be)).byteLength > 1024 * fe.U) qe(De("shaderPackListing:publishTooBig", {
                kilobytes: String(fe.U)
              }));
              else {
                Te(!0), qe(null);
                try {
                  re(await ie.e.publishShaderPack(be, Be))
                } catch (Ee) {
                  console.error("Failed to publish the shader pack", Ee), qe((0, Re.u)(Ee, De, "shaderPackListing:publishFailed"))
                } finally {
                  Te(!1)
                }
              }
            }()
          },
          children: [(0, ue.jsx)(Qe.c, {
            name: "upload"
          }), " ", De(Ze ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function Se(ee) {
      let {
        picked: Me
      } = ee;
      const {
        t: Pe
      } = (0, de.A)(), {
        validation: Be
      } = Me;
      return null === Be ? (0, ue.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: Pe("shaderPackListing:publishUnchecked")
      }) : Be.ok ? (0, ue.jsxs)(ue.Fragment, {
        children: [(0, ue.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, ue.jsx)(Qe.c, {
            name: "circle-check"
          }), " ", Pe("shaderPackListing:publishReady")]
        }), Be.offInStrict.length > 0 && (0, ue.jsxs)(ue.Fragment, {
          children: [(0, ue.jsxs)("div", {
            className: "ShaderPackPublishNote Warning",
            children: [(0, ue.jsx)(Qe.c, {
              name: "triangle-exclamation"
            }), " ", Pe("shaderPack:offInStrict")]
          }), (0, ue.jsx)(Ke.d, {
            diagnostics: Be.offInStrict,
            t: Pe
          })]
        })]
      }) : (0, ue.jsxs)(ue.Fragment, {
        children: [(0, ue.jsxs)("div", {
          className: "ShaderPackPublishNote Error",
          children: [(0, ue.jsx)(Qe.c, {
            name: "triangle-exclamation"
          }), " ", Pe("shaderPackListing:publishHasErrors")]
        }), (0, ue.jsx)(Ke.d, {
          diagnostics: Be.errors,
          more: Be.moreErrors,
          t: Pe
        })]
      })
    }
    const re = "\0";

    function Ie() {
      const {
        t: ee
      } = (0, de.A)(), [Me, Pe] = ee("shaderPackListing:bloxdhubHelp", {
        site: re
      }).split(re);
      return (0, ue.jsxs)("p", {
        className: "ShaderPackPublishIntro",
        children: [Me, (0, ue.jsx)("a", {
          className: "ShaderPackPublishLink",
          href: fe.l,
          target: "_blank",
          rel: "noopener noreferrer",
          children: fe.e
        }), Pe]
      })
    }
  },
  7791: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      default: () => Ue
    });
    var Be = Pe(1769),
      fe = Pe(1702),
      Ee = Pe(1355),
      Ne = Pe(7798),
      Qe = Pe(7775),
      Fe = Pe(7763),
      ge = Pe(1456);

    function Ue() {
      const {
        t: ee
      } = (0, Ee.A)(), Me = (0, Be.useNavigatePreserveSearch)();
      return (0, Qe.c)(), (0, ge.jsxs)("div", {
        className: "ShaderPackPublishPage AnimFadeIn",
        children: [(0, ge.jsx)("div", {
          className: "ShaderPackPublishBack",
          children: (0, ge.jsx)(fe.e, {
            onClick: () => {
              Me(Fe.U)
            },
            children: ee("shaderPackListing:backToPacks")
          })
        }), (0, ge.jsx)("h1", {
          className: "ShaderPackPublishTitle",
          children: ee("shaderPackListing:publishTitle")
        }), (0, ge.jsx)(Ne.ShaderPackPublishForm, {
          existing: null,
          onPublished: ee => {
            Me((0, Fe.X)(ee.packId), {
              replace: !0
            })
          }
        })]
      })
    }
  },
  7775: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => ke,
      e: () => ie,
      g: () => Ke,
      j: () => de
    });
    var Be = Pe(59),
      fe = Pe(7765),
      Ee = Pe(1754),
      Ne = Pe(7763),
      Qe = Pe(7783),
      Fe = Pe(1272);
    const ge = "shaderPackListingView",
      Ue = "shaderPackListingFilterOpen";

    function Ke() {
      var ee;
      const [Me, Pe] = (0, Qe.c)(ge, fe.K[0]);
      return [null !== (ee = fe.K.find((ee => ee === Me))) && void 0 !== ee ? ee : fe.K[0], Pe]
    }

    function ke() {
      (0, Be.useEffect)((() => () => {
        window.location.pathname.startsWith(Ne.U) || (0, Ne.m)()
      }), [])
    }

    function ie() {
      return (0, Qe.c)(Ue, !1)
    }

    function de() {
      const {
        userContext: ee,
        isUserContextUpdating: Me
      } = (0, Fe.c)(), [Pe, fe] = (0, Be.useState)(null), Ne = (0, Be.useRef)(new Set);

      function Qe(ee, Me) {
        fe((Pe => {
          const Be = new Set(Pe);
          return Me ? Be.add(ee) : Be.delete(ee), Be
        }))
      }
      return (0, Be.useEffect)((() => {
        if (Me) return;
        let Pe = !1;
        return Ee.e.getFavouriteShaderPacks(ee).then((ee => {
          Pe || fe(new Set(ee))
        })).catch((ee => {
          console.error("Failed to get favourite shader packs", ee), Pe || fe(new Set)
        })), () => {
          Pe = !0
        }
      }), [ee, Me]), {
        isFavourite: ee => null === Pe ? null : Pe.has(ee),
        toggle: function(Me) {
          if (null === Pe || Ne.current.has(Me)) return;
          Ne.current.add(Me);
          const Be = !Pe.has(Me);
          Qe(Me, Be), (Be ? Ee.e.favouriteShaderPack(ee, Me) : Ee.e.unfavouriteShaderPack(ee, Me)).catch((ee => {
            console.error("Failed to change a favourite shader pack", ee), Qe(Me, !Be)
          })).finally((() => {
            Ne.current.delete(Me)
          }))
        }
      }
    }
  },
  7763: (ee, Me, Pe) => {
    Pe.d(Me, {
      C: () => Ae,
      G: () => Ue,
      K: () => oe,
      L: () => me,
      M: () => Le,
      Q: () => Ve,
      U: () => Ne,
      V: () => ye,
      X: () => Fe,
      Z: () => Qe,
      ab: () => le,
      d: () => ue,
      eb: () => Ge,
      gb: () => Ze,
      h: () => ve,
      ib: () => ae,
      k: () => Oe,
      m: () => ke,
      n: () => Ke,
      o: () => we,
      r: () => ie,
      t: () => Je,
      u: () => Ce,
      w: () => de,
      y: () => Re
    });
    var Be = Pe(7765),
      fe = Pe(177),
      Ee = Pe(5541);
    const Ne = "/shader-packs",
      Qe = `${Ne}/publish`;

    function Fe(ee) {
      return `${Ne}/${encodeURIComponent(ee)}`
    }
    let ge = null;

    function Ue(ee) {
      ge = ee
    }

    function Ke() {
      return ge
    }

    function ke() {
      ge = null
    }

    function ie(ee) {
      return ee.playerHasRank("developer") || ee.playerHasRank("admin")
    }
    const de = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      me = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function Oe(ee, Me) {
      return ee.withFeatures.includes(Me) ? "with" : ee.withoutFeatures.includes(Me) ? "without" : null
    }

    function Re(ee) {
      return null === ee ? "with" : "with" === ee ? "without" : null
    }

    function ue(ee) {
      return "with" === ee ? "only" : null === ee ? "include" : void 0
    }

    function Ze(ee, Me) {
      const Pe = Oe(ee, Me),
        Be = ee => ee.filter((ee => ee !== Me));
      return {
        withFeatures: null === Pe ? [...ee.withFeatures, Me] : Be(ee.withFeatures),
        withoutFeatures: "with" === Pe ? [...ee.withoutFeatures, Me] : Be(ee.withoutFeatures)
      }
    }
    const Se = "section",
      re = "sort",
      Ie = "filters",
      De = "q",
      be = "banned",
      ve = "popular",
      ne = "strict";

    function Ae(ee) {
      var Me, Pe, fe;
      const Ne = ee.get(Se),
        Qe = (null !== (Me = ee.get(Ie)) && void 0 !== Me ? Me : ne).split(","),
        Fe = ee.get(be);
      return {
        section: "favourites" === Ne || "mine" === Ne ? Ne : "explore",
        sort: null !== (Pe = Be.E.find((Me => Me === ee.get(re)))) && void 0 !== Pe ? Pe : ve,
        withFeatures: de.filter((ee => Qe.includes(ee) && !Qe.includes(`-${ee}`))),
        withoutFeatures: de.filter((ee => Qe.includes(`-${ee}`))),
        searchQuery: (null === (fe = ee.get(De)) || void 0 === fe ? void 0 : fe.slice(0, Be.O)) || null,
        pageNumber: (0, Ee.h)(ee.get(Ee.d)),
        banned: "only" === Fe ? "with" : "include" === Fe ? null : "without"
      }
    }

    function ae(ee, Me) {
      var Pe;
      const Be = Xe(Me);
      (0, Ee.j)(ee, Se, "explore" === Me.section ? null : Me.section), (0, Ee.j)(ee, re, Me.sort === ve ? null : Me.sort), (0, Ee.j)(ee, Ie, Be === ne ? null : Be), (0, Ee.j)(ee, De, Me.searchQuery), (0, Ee.j)(ee, be, null !== (Pe = ue(Me.banned)) && void 0 !== Pe ? Pe : null), (0, Ee.n)(ee, Me.pageNumber)
    }

    function oe(ee) {
      const Me = new URLSearchParams;
      return ae(Me, {
        section: "explore",
        sort: ve,
        withFeatures: "strict" === ee ? [ee] : [ee, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${Ne}?${Me.toString()}`
    }

    function we(ee) {
      return Xe(ee) === ne
    }

    function Je(ee) {
      return null !== ee.searchQuery || "with" === ee.banned || Xe(ee) !== ne
    }

    function Xe(ee) {
      return de.flatMap((Me => {
        const Pe = Oe(ee, Me);
        return "with" === Pe ? [Me] : "without" === Pe ? [`-${Me}`] : []
      })).join(",")
    }
    const le = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      Ge = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function Ve(ee) {
      return Math.round(100 * Math.max(0, 1 - 1 / ee))
    }

    function ye(ee, Me, Pe, fe) {
      const Ee = [];
      ee.isBanned && Ee.push({
        tone: "warning",
        text: fe("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: Ne
      } = ee;
      if (null === ee.brokenError || Ne && !Ne.error || Ee.push({
          tone: "warning",
          text: fe("shaderPackListing:ownerBroken"),
          detail: ee.brokenError
        }), null !== Ne && void 0 !== Ne && Ne.error) Ee.push({
        tone: "warning",
        text: fe(Me ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, Be.q)(Ne.error) ? null : Ne.error
      });
      else if (Ne) {
        const ee = null === Ne.renderNotBefore ? 0 : Ne.renderNotBefore - Pe,
          Be = String(Math.ceil(ee / 6e4)),
          Qe = fe(Me ? ee > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : ee > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: Be
          });
        Ee.push({
          tone: "info",
          text: Qe,
          detail: null
        })
      }
      return ee.listed || Ee.push({
        tone: "info",
        text: fe("shaderPackListing:ownerUnlisted"),
        detail: null
      }), Ee
    }

    function Le(ee) {
      return Math.max(1, Math.round(ee / 1024))
    }

    function Ce(ee, Me, Pe) {
      return ee instanceof fe.e && ee.errorMessageForUser ? ee.errorMessageForUser : Me(Pe)
    }
  },
  7783: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ee
    });
    var Be = Pe(59),
      fe = Pe(36);

    function Ee(ee, Me) {
      var Pe;
      const [Ee, Ne] = (0, Be.useState)(null !== (Pe = fe.k.getItem(ee)) && void 0 !== Pe ? Pe : Me);
      return [Ee, Me => {
        fe.k.setItem(ee, Me), Ne(Me)
      }]
    }
  },
  7765: (ee, Me, Pe) => {
    Pe.d(Me, {
      B: () => fe,
      D: () => re,
      E: () => Ee,
      F: () => Qe,
      I: () => Ne,
      K: () => Be,
      M: () => ke,
      O: () => Ue,
      Q: () => Se,
      U: () => Ke,
      Y: () => ge,
      e: () => de,
      h: () => Oe,
      l: () => me,
      n: () => ie,
      q: () => Ze,
      u: () => Ie,
      x: () => Fe
    });
    const Be = ["forest", "desert", "water", "night", "cave"];
    const fe = {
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
      Ee = ["popular", "updated", "newest"],
      Ne = 3,
      Qe = 32,
      Fe = 300;

    function ge(ee, Me) {
      return ee.slice(0, Me).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Ue = 64,
      Ke = 512,
      ke = 18e5;

    function ie(ee) {
      const Me = ee,
        Pe = null === Me || void 0 === Me ? void 0 : Me.files;
      return "number" === typeof(null === Me || void 0 === Me ? void 0 : Me.apiVersion) && "string" === typeof Me.name && (null === Me.author || "string" === typeof Me.author) && (void 0 === Me.keepCircleShadows || "boolean" === typeof Me.keepCircleShadows) && "object" === typeof Pe && null !== Pe && Object.values(Pe).every((ee => "string" === typeof ee))
    }
    const de = "Bloxdhub",
      me = "https://bloxdhub.com/shaders";

    function Oe(ee) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(ee)}`
    }
    const Re = "Screenshot generation failed.",
      ue = "Its screenshots couldn't be generated:";

    function Ze(ee) {
      var Me;
      return ee === Re || null !== (Me = null === ee || void 0 === ee ? void 0 : ee.startsWith(ue)) && void 0 !== Me && Me
    }

    function Se(ee, Me) {
      return `shaderPacks/${ee}/${Me}.json`
    }

    function re(ee, Me, Pe, Be) {
      return null === Me.renderId ? Ie(ee, Me.baselineVersion, Pe, Be) : `${ee}/${function(ee,Me,Pe,Be){return`shaderPacks/${ee}/${Me}/${Pe}-${Be}.webp`}(Me.packId,Me.renderId,Pe,Be)}`
    }

    function Ie(ee, Me, Pe, Be) {
      return `${ee}/${function(ee,Me,Pe){return`shaderPacks/baseline/${ee}/${Me}-${Pe}.webp`}(Me,Pe,Be)}`
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);