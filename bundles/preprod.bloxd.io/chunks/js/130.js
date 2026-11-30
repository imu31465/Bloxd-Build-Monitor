export const id = 130;
export const ids = [130];
export const modules = {
  6214: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => bC,
      i: () => vC
    });
    var oC = lC(81),
      aC = lC(1700),
      PC = lC(1312),
      AC = lC(125),
      KC = lC(4573),
      LC = lC(1431);

    function vC() {
      return !(0, AC.isMobile)()
    }

    function bC(CC) {
      let {
        disabled: DC,
        openFolderPicker: lC,
        onFiles: AC
      } = CC;
      const {
        t: bC
      } = (0, PC.E)(), cC = (0, oC.useRef)(null);
      return (0, LC.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, LC.jsx)("input", {
          ref: cC,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(CC) {
            const DC = Array.from(CC.target.files);
            CC.target.value = "", AC(DC)
          }
        }), vC() && (0, LC.jsx)(aC.f, {
          disabled: DC,
          onClick: lC,
          children: bC("general:chooseFolder")
        }), (0, LC.jsx)(aC.f, {
          disabled: DC,
          onClick: () => {
            (0, KC.h)(cC.current)
          },
          children: bC("general:chooseZip")
        })]
      })
    }
  },
  6189: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => KC,
      h: () => AC,
      k: () => PC
    });
    var oC = lC(6198);
    const aC = [CC => CC.strict ? "strict" : "nonStrict", CC => CC.program];

    function PC(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const oC = {};
      for (const aC in lC) oC[aC] = `\0${aC}\0`;
      return CC(DC, oC).replace(/\0(\w+)\0/g, ((CC, DC) => lC[DC]))
    }

    function AC(CC) {
      return null === CC.file ? null : CC.line > 0 ? `${CC.file}:${CC.line}` : CC.file
    }

    function KC(CC) {
      const DC = new Map(CC.map((CC => [LC(CC).join("."), CC])));
      if (0 === DC.size) return [];
      const lC = bC([...DC.values()]);
      return 0 === lC[0].length ? [] : lC
    }

    function LC(CC) {
      return aC.map((DC => DC(CC)))
    }
    const vC = aC.map((CC => new Set(oC.g.map(CC)).size));

    function bC(CC) {
      const DC = aC.map((DC => new Set(CC.map(DC)))),
        lC = DC.reduce(((CC, DC) => CC * DC.size), 1),
        oC = DC.every(((CC, DC) => 1 === CC.size || CC.size === vC[DC]));
      if (lC === CC.length && oC) return [aC.filter(((CC, lC) => 1 === DC[lC].size)).map((DC => DC(CC[0])))];
      let PC = null;
      for (let AC = 0; AC < aC.length; AC++) {
        if (1 === DC[AC].size) continue;
        const lC = cC(CC, aC[AC]).flatMap(bC);
        (null === PC || lC.length < PC.length) && (PC = lC)
      }
      return PC
    }

    function cC(CC, DC) {
      const lC = new Map;
      for (const aC of CC) {
        var oC;
        const CC = DC(aC);
        lC.set(CC, [...null !== (oC = lC.get(CC)) && void 0 !== oC ? oC : [], aC])
      }
      return [...lC.values()]
    }
  },
  7832: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      ShaderPackPublishForm: () => RC
    });
    var oC = lC(81),
      aC = lC(7801),
      PC = lC(231),
      AC = lC(6206),
      KC = lC(1581),
      LC = lC(1700),
      vC = lC(1929),
      bC = lC(1228),
      cC = lC(7841),
      hC = lC(7849),
      kC = lC(1750),
      QC = lC(1312),
      rC = lC(7851),
      yC = lC(7882),
      iC = lC(7792),
      XC = lC(1431);

    function RC(CC) {
      var DC, lC, cC;
      let {
        existing: RC,
        onPublished: xC
      } = CC;
      const {
        t: wC
      } = (0, QC.E)(), {
        userContext: uC,
        isUserContextUpdating: jC
      } = (0, bC.b)(), [SC, BC] = (0, oC.useState)(null), [sC, ZC] = (0, oC.useState)(0), [UC, TC] = (0, oC.useState)(null !== (DC = null === RC || void 0 === RC ? void 0 : RC.name) && void 0 !== DC ? DC : ""), dC = (0, oC.useRef)(UC), MC = (0, oC.useRef)(""), IC = CC => {
        dC.current = CC, TC(CC)
      }, [eC, qC] = (0, oC.useState)(null !== (lC = null === RC || void 0 === RC ? void 0 : RC.description) && void 0 !== lC ? lC : ""), tC = (0, oC.useRef)(eC), FC = (0, oC.useRef)(""), JC = CC => {
        tC.current = CC, qC(CC)
      }, [OC, VC] = (0, oC.useState)(!1), {
        loading: HC,
        error: WC,
        setError: mC,
        onFiles: fC
      } = (0, hC.f)((async CC => {
        const DC = await (0, rC.loadPageShaderPackCompiler)();
        if (!DC) return void mC(wC("shaderPack:compilerUnavailable"));
        const lC = await (0, yC.i)(DC, CC.files);
        if (BC({
            pack: CC,
            validation: lC,
            sourceBytes: (0, AC.B)(CC.files)
          }), !RC) {
          var oC;
          if ("" !== dC.current.trim() && dC.current !== MC.current || (MC.current = (0, aC.R)(CC.manifest.name.trim(), aC.C), IC(MC.current)), "" === tC.current.trim() || tC.current === FC.current) FC.current = (0, aC.R)((null !== (oC = CC.manifest.description) && void 0 !== oC ? oC : "").trim(), aC.s), JC(FC.current);
          ZC((CC => CC + 1))
        }
      })), GC = !jC && !uC.isLoggedIn() && !PC.d.offlineMode, gC = UC.trim(), zC = gC.length < aC.D, YC = null !== SC && !1 !== (null === (cC = SC.validation) || void 0 === cC ? void 0 : cC.ok) && !HC && !zC && !GC && !jC;
      return (0, XC.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, XC.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: RC ? wC("shaderPackListing:uploadIntro", {
            minutes: String(aC.I / 6e4)
          }) : wC("shaderPackListing:publishIntro")
        }), (0, XC.jsx)(nC, {}), GC && (0, XC.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: wC("shaderPackListing:publishNeedsLogin")
        }), (0, XC.jsx)(hC.b, {
          busy: HC,
          disabled: HC || OC,
          onFiles: CC => {
            BC(null), fC(CC)
          }
        }), SC && (0, XC.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, XC.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: SC.pack.manifest.name
          }), (0, XC.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [wC("shaderPackListing:sizeValue", {
              kilobytes: String((0, iC.K)(SC.sourceBytes))
            }), " \xb7", " ", wC("shaderPackListing:filesValue", {
              files: String(SC.pack.files.length)
            })]
          }), (0, XC.jsx)(EC, {
            picked: SC
          })]
        }), !RC && (0, XC.jsxs)(XC.Fragment, {
          children: [(0, XC.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, XC.jsx)("span", {
              children: wC("general:name")
            }), (0, XC.jsx)(vC.c, {
              className: "ShaderPackPublishInput",
              defaultValue: UC,
              maxLength: aC.C,
              onValueChange: IC
            }, sC), SC && zC && (0, XC.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: wC("shaderPackListing:nameTooShort", {
                min: String(aC.D)
              })
            })]
          }), (0, XC.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, XC.jsx)("span", {
              children: wC("general:description")
            }), (0, XC.jsx)(vC.c, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: eC,
              maxLength: aC.s,
              onValueChange: JC,
              useTextarea: !0
            }, sC)]
          })]
        }), WC && (0, XC.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: WC
        }), (0, XC.jsxs)(LC.k, {
          className: "ShaderPackPublishButton",
          disabled: !YC,
          loading: OC,
          onClick: () => {
            !async function() {
              var CC;
              if (!SC) return;
              const {
                name: DC,
                description: lC
              } = null !== RC && void 0 !== RC ? RC : {
                name: gC,
                description: eC.trim()
              }, oC = {
                packId: null !== (CC = null === RC || void 0 === RC ? void 0 : RC.packId) && void 0 !== CC ? CC : null,
                name: DC,
                description: lC,
                apiVersion: SC.pack.manifest.apiVersion,
                files: (0, AC.A)(SC.pack.files),
                keepCircleShadows: !0 === SC.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(oC)).byteLength > 1024 * aC.Q) mC(wC("shaderPackListing:publishTooBig", {
                kilobytes: String(aC.Q)
              }));
              else {
                VC(!0), mC(null);
                try {
                  xC(await kC.e.publishShaderPack(uC, oC))
                } catch (PC) {
                  console.error("Failed to publish the shader pack", PC), mC((0, iC.w)(PC, wC, "shaderPackListing:publishFailed"))
                } finally {
                  VC(!1)
                }
              }
            }()
          },
          children: [(0, XC.jsx)(KC.b, {
            name: "upload"
          }), " ", wC(RC ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function EC(CC) {
      let {
        picked: DC
      } = CC;
      const {
        t: lC
      } = (0, QC.E)(), {
        validation: oC
      } = DC;
      return null === oC ? (0, XC.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: lC("shaderPackListing:publishUnchecked")
      }) : oC.ok ? (0, XC.jsxs)(XC.Fragment, {
        children: [(0, XC.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, XC.jsx)(KC.b, {
            name: "circle-check"
          }), " ", lC("shaderPackListing:publishReady")]
        }), oC.offInStrict.length > 0 && (0, XC.jsxs)(XC.Fragment, {
          children: [(0, XC.jsxs)("div", {
            className: "ShaderPackPublishNote Warning",
            children: [(0, XC.jsx)(KC.b, {
              name: "triangle-exclamation"
            }), " ", lC("shaderPack:offInStrict")]
          }), (0, XC.jsx)(cC.e, {
            diagnostics: oC.offInStrict,
            t: lC
          })]
        })]
      }) : (0, XC.jsxs)(XC.Fragment, {
        children: [(0, XC.jsxs)("div", {
          className: "ShaderPackPublishNote Error",
          children: [(0, XC.jsx)(KC.b, {
            name: "triangle-exclamation"
          }), " ", lC("shaderPackListing:publishHasErrors")]
        }), (0, XC.jsx)(cC.e, {
          diagnostics: oC.errors,
          more: oC.moreErrors,
          t: lC
        })]
      })
    }
    const xC = "\0";

    function nC() {
      const {
        t: CC
      } = (0, QC.E)(), [DC, lC] = CC("shaderPackListing:bloxdhubHelp", {
        site: xC
      }).split(xC);
      return (0, XC.jsxs)("p", {
        className: "ShaderPackPublishIntro",
        children: [DC, (0, XC.jsx)("a", {
          className: "ShaderPackPublishLink",
          href: aC.g,
          target: "_blank",
          rel: "noopener noreferrer",
          children: aC.b
        }), lC]
      })
    }
  },
  6198: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => oC.k,
      g: () => aC,
      i: () => oC.u
    });
    var oC = lC(6206);
    const aC = [!1, !0].flatMap((CC => ["terrain", "liquid", "model"].map((DC => ({
      strict: CC,
      program: DC
    })))))
  },
  6206: (CC, DC, lC) => {
    lC.d(DC, {
      A: () => bC,
      B: () => hC,
      e: () => KC,
      i: () => AC,
      k: () => oC,
      m: () => rC,
      q: () => cC,
      u: () => aC,
      w: () => PC,
      x: () => vC
    });
    const oC = 5;

    function aC(CC) {
      return CC === oC
    }

    function PC(CC) {
      return [...CC.features]
    }
    const AC = 262144,
      KC = 256,
      LC = 256;

    function vC(CC) {
      if ("object" !== typeof CC || null === CC || Array.isArray(CC)) return "The pack has no files.";
      const DC = [];
      for (const [lC, oC] of Object.entries(CC)) {
        if ("string" !== typeof oC) return `${lC} isn't text.`;
        DC.push({
          path: lC,
          source: oC
        })
      }
      return DC.sort(((CC, DC) => cC(CC.path, DC.path))),
        function(CC) {
          if (0 === CC.length) return "The pack has no .wgsl files.";
          if (CC.length > KC) return `The pack has more than ${KC} .wgsl files.`;
          const DC = new Set;
          for (const {
              path: lC
            }
            of CC) {
            const CC = kC(lC);
            if (null !== CC) return CC;
            if (DC.has(lC)) return `The pack has two files at ${lC}.`;
            DC.add(lC)
          }
          return hC(CC) > AC ? `The pack's .wgsl files are over ${AC/1024} KB in total.` : null
        }(DC) ?? DC
    }

    function bC(CC) {
      const DC = {};
      for (const lC of CC) DC[lC.path] = lC.source;
      return DC
    }

    function cC(CC, DC) {
      return CC < DC ? -1 : CC > DC ? 1 : 0
    }

    function hC(CC) {
      const DC = new TextEncoder;
      let lC = 0;
      for (const {
          source: oC
        }
        of CC) lC += DC.encode(oC).byteLength;
      return lC
    }

    function kC(CC) {
      if (!CC.toLowerCase().endsWith(".wgsl")) return `${CC} isn't a .wgsl file.`;
      if (CC.length > LC) return `A file path is over ${LC} characters.`;
      if (CC.includes("\\") || /[\u0000-\u001f]/.test(CC)) return `${CC} isn't a valid file path.`;
      return CC.split("/").some((CC => "" === CC || "." === CC || ".." === CC)) ? `${CC} isn't a valid file path.` : null
    }
    const QC = /^(.*)\[rot\[([1-4])$/;

    function rC(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const oC = new Map;
      DC.forEach(((CC, DC) => {
        let {
          numAnimStates: lC,
          animStartIdx: aC
        } = CC;
        for (let PC = 1; PC < lC; PC++) oC.set(aC + PC - 1, DC)
      }));
      const aC = Object.entries(CC),
        PC = new Map;
      for (const [rC, yC] of aC) {
        const CC = QC.exec(rC);
        "1" === CC?.[2] && PC.set(CC[1], yC + 1)
      }
      const AC = CC => {
          const DC = QC.exec(CC);
          return DC && PC.has(DC[1]) ? {
            root: DC[1],
            rotation: Number(DC[2]) - 1
          } : null
        },
        KC = new Set(aC.map((CC => {
          let [DC] = CC;
          return AC(DC)?.root ?? DC
        }))),
        LC = (CC, lC) => {
          const oC = CC.replace(/_?0$/, "");
          return (DC[lC]?.numAnimStates ?? 0) > 1 && !KC.has(oC) ? oC : CC
        },
        vC = new Map;
      for (const [QC, rC] of aC) vC.set(rC, LC(AC(QC)?.root ?? QC, rC));
      const bC = aC.reduce(((CC, DC) => {
          let [, lC] = DC;
          return Math.max(CC, lC + 1)
        }), 0),
        cC = Array.from({
          length: bC
        }, ((CC, DC) => ({
          id: DC + 1,
          rotation: 0
        }))),
        hC = new Map,
        kC = new Map;
      for (const [QC, rC] of aC) {
        const CC = AC(QC),
          DC = oC.get(rC);
        if (void 0 !== DC) {
          const lC = vC.get(DC);
          kC.set(QC, {
            name: QC,
            texture: lC,
            kind: "frame"
          }), CC && !kC.has(CC.root) && kC.set(CC.root, {
            name: CC.root,
            texture: lC,
            kind: "frame"
          });
          continue
        }
        const lC = vC.get(rC),
          aC = CC?.root ?? QC;
        if (lC !== aC && kC.set(aC, {
            name: aC,
            texture: lC,
            kind: "frame"
          }), CC) {
          const DC = PC.get(CC.root);
          cC[rC] = {
            id: DC,
            rotation: CC.rotation
          }, hC.set(lC, DC), kC.set(QC, {
            name: QC,
            texture: lC,
            kind: "rotation"
          })
        } else hC.set(lC, rC + 1)
      }
      for (const QC of hC.keys()) kC.delete(QC);
      for (const [QC, rC] of lC) {
        const CC = hC.get(rC);
        void 0 === CC || hC.has(QC) || (hC.set(QC, CC), kC.delete(QC))
      }
      return {
        named: [...hC].sort(((CC, DC) => {
          let [lC] = CC, [oC] = DC;
          return lC < oC ? -1 : lC > oC ? 1 : 0
        })).map((CC => {
          let [DC, lC] = CC;
          return {
            name: DC,
            id: lC
          }
        })),
        aliases: [...kC.values()],
        layers: cC
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);