export const id = 133;
export const ids = [133];
export const modules = {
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
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);