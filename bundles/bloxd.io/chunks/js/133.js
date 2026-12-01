export const id = 133;
export const ids = [133];
export const modules = {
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
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);