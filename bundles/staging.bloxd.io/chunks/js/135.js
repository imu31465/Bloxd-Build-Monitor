export const id = 135;
export const ids = [135];
export const modules = {
  5935: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => cX,
      i: () => LX
    });
    var fX = CX(58),
      aX = CX(1590),
      nX = CX(1275),
      AX = CX(104),
      oX = CX(4366),
      iX = CX(1373);

    function LX() {
      return !(0, AX.isMobile)()
    }

    function cX(XX) {
      let {
        disabled: RX,
        openFolderPicker: CX,
        onFiles: AX
      } = XX;
      const {
        t: cX
      } = (0, nX.E)(), dX = (0, fX.useRef)(null);
      return (0, iX.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, iX.jsx)("input", {
          ref: dX,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(XX) {
            const RX = Array.from(XX.target.files);
            XX.target.value = "", AX(RX)
          }
        }), LX() && (0, iX.jsx)(aX.d, {
          disabled: RX,
          onClick: CX,
          children: cX("general:chooseFolder")
        }), (0, iX.jsx)(aX.d, {
          disabled: RX,
          onClick: () => {
            (0, oX.g)(dX.current)
          },
          children: cX("general:chooseZip")
        })]
      })
    }
  },
  5915: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => oX,
      f: () => AX,
      g: () => nX
    });
    var fX = CX(5922);
    const aX = [XX => XX.strict ? "strict" : "nonStrict", XX => XX.program];

    function nX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const fX = {};
      for (const aX in CX) fX[aX] = `\0${aX}\0`;
      return XX(RX, fX).replace(/\0(\w+)\0/g, ((XX, RX) => CX[RX]))
    }

    function AX(XX) {
      return null === XX.file ? null : XX.line > 0 ? `${XX.file}:${XX.line}` : XX.file
    }

    function oX(XX) {
      const RX = new Map(XX.map((XX => [iX(XX).join("."), XX])));
      if (0 === RX.size) return [];
      const CX = cX([...RX.values()]);
      return 0 === CX[0].length ? [] : CX
    }

    function iX(XX) {
      return aX.map((RX => RX(XX)))
    }
    const LX = aX.map((XX => new Set(fX.d.map(XX)).size));

    function cX(XX) {
      const RX = aX.map((RX => new Set(XX.map(RX)))),
        CX = RX.reduce(((XX, RX) => XX * RX.size), 1),
        fX = RX.every(((XX, RX) => 1 === XX.size || XX.size === LX[RX]));
      if (CX === XX.length && fX) return [aX.filter(((XX, CX) => 1 === RX[CX].size)).map((RX => RX(XX[0])))];
      let nX = null;
      for (let AX = 0; AX < aX.length; AX++) {
        if (1 === RX[AX].size) continue;
        const CX = dX(XX, aX[AX]).flatMap(cX);
        (null === nX || CX.length < nX.length) && (nX = CX)
      }
      return nX
    }

    function dX(XX, RX) {
      const CX = new Map;
      for (const aX of XX) {
        var fX;
        const XX = RX(aX);
        CX.set(XX, [...null !== (fX = CX.get(XX)) && void 0 !== fX ? fX : [], aX])
      }
      return [...CX.values()]
    }
  },
  7566: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      ShaderPackPublishForm: () => TX
    });
    var fX = CX(58),
      aX = CX(7536),
      nX = CX(216),
      AX = CX(5929),
      oX = CX(1482),
      iX = CX(1590),
      LX = CX(1860),
      cX = CX(1213),
      dX = CX(7571),
      hX = CX(7580),
      PX = CX(1649),
      GX = CX(1275),
      NX = CX(7582),
      eX = CX(7625),
      bX = CX(7529),
      QX = CX(1373);

    function TX(XX) {
      var RX, CX, dX;
      let {
        existing: TX,
        onPublished: jX
      } = XX;
      const {
        t: zX
      } = (0, GX.E)(), {
        userContext: WX,
        isUserContextUpdating: ZX
      } = (0, cX.e)(), [JX, pX] = (0, fX.useState)(null), [BX, VX] = (0, fX.useState)(0), [MX, UX] = (0, fX.useState)(null !== (RX = null === TX || void 0 === TX ? void 0 : TX.name) && void 0 !== RX ? RX : ""), FX = (0, fX.useRef)(MX), xX = (0, fX.useRef)(""), yX = XX => {
        FX.current = XX, UX(XX)
      }, [kX, mX] = (0, fX.useState)(null !== (CX = null === TX || void 0 === TX ? void 0 : TX.description) && void 0 !== CX ? CX : ""), vX = (0, fX.useRef)(kX), KX = (0, fX.useRef)(""), qX = XX => {
        vX.current = XX, mX(XX)
      }, [lX, YX] = (0, fX.useState)(!1), {
        loading: DX,
        error: IX,
        setError: wX,
        onFiles: HX
      } = (0, hX.g)((async XX => {
        const RX = await (0, NX.loadPageShaderPackCompiler)();
        if (!RX) return void wX(zX("shaderPack:compilerUnavailable"));
        const CX = await (0, eX.f)(RX, XX.files);
        if (pX({
            pack: XX,
            validation: CX,
            sourceBytes: (0, AX.B)(XX.files)
          }), !TX) {
          var fX;
          if ("" !== FX.current.trim() && FX.current !== xX.current || (xX.current = (0, aX.T)(XX.manifest.name.trim(), aX.D), yX(xX.current)), "" === vX.current.trim() || vX.current === KX.current) KX.current = (0, aX.T)((null !== (fX = XX.manifest.description) && void 0 !== fX ? fX : "").trim(), aX.t), qX(KX.current);
          VX((XX => XX + 1))
        }
      })), sX = !ZX && !WX.isLoggedIn() && !nX.b.offlineMode, OX = MX.trim(), gX = OX.length < aX.H, EX = null !== JX && !1 !== (null === (dX = JX.validation) || void 0 === dX ? void 0 : dX.ok) && !DX && !gX && !sX && !ZX;
      return (0, QX.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, QX.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: TX ? zX("shaderPackListing:uploadIntro", {
            minutes: String(aX.J / 6e4)
          }) : zX("shaderPackListing:publishIntro")
        }), (0, QX.jsx)(SX, {}), sX && (0, QX.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: zX("shaderPackListing:publishNeedsLogin")
        }), (0, QX.jsx)(hX.c, {
          busy: DX,
          disabled: DX || lX,
          onFiles: XX => {
            pX(null), HX(XX)
          }
        }), JX && (0, QX.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, QX.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: JX.pack.manifest.name
          }), (0, QX.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [zX("shaderPackListing:sizeValue", {
              kilobytes: String((0, bX.I)(JX.sourceBytes))
            }), " \xb7", " ", zX("shaderPackListing:filesValue", {
              files: String(JX.pack.files.length)
            })]
          }), (0, QX.jsx)(uX, {
            picked: JX
          })]
        }), !TX && (0, QX.jsxs)(QX.Fragment, {
          children: [(0, QX.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, QX.jsx)("span", {
              children: zX("general:name")
            }), (0, QX.jsx)(LX.c, {
              className: "ShaderPackPublishInput",
              defaultValue: MX,
              maxLength: aX.D,
              onValueChange: yX
            }, BX), JX && gX && (0, QX.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: zX("shaderPackListing:nameTooShort", {
                min: String(aX.H)
              })
            })]
          }), (0, QX.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, QX.jsx)("span", {
              children: zX("general:description")
            }), (0, QX.jsx)(LX.c, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: kX,
              maxLength: aX.t,
              onValueChange: qX,
              useTextarea: !0
            }, BX)]
          })]
        }), IX && (0, QX.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: IX
        }), (0, QX.jsxs)(iX.n, {
          className: "ShaderPackPublishButton",
          disabled: !EX,
          loading: lX,
          onClick: () => {
            !async function() {
              var XX;
              if (!JX) return;
              const {
                name: RX,
                description: CX
              } = null !== TX && void 0 !== TX ? TX : {
                name: OX,
                description: kX.trim()
              }, fX = {
                packId: null !== (XX = null === TX || void 0 === TX ? void 0 : TX.packId) && void 0 !== XX ? XX : null,
                name: RX,
                description: CX,
                apiVersion: JX.pack.manifest.apiVersion,
                files: (0, AX.y)(JX.pack.files),
                keepCircleShadows: !0 === JX.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(fX)).byteLength > 1024 * aX.R) wX(zX("shaderPackListing:publishTooBig", {
                kilobytes: String(aX.R)
              }));
              else {
                YX(!0), wX(null);
                try {
                  jX(await PX.b.publishShaderPack(WX, fX))
                } catch (nX) {
                  console.error("Failed to publish the shader pack", nX), wX((0, bX.q)(nX, zX, "shaderPackListing:publishFailed"))
                } finally {
                  YX(!1)
                }
              }
            }()
          },
          children: [(0, QX.jsx)(oX.c, {
            name: "upload"
          }), " ", zX(TX ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function uX(XX) {
      let {
        picked: RX
      } = XX;
      const {
        t: CX
      } = (0, GX.E)(), {
        validation: fX
      } = RX;
      return null === fX ? (0, QX.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: CX("shaderPackListing:publishUnchecked")
      }) : fX.ok ? (0, QX.jsxs)(QX.Fragment, {
        children: [(0, QX.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, QX.jsx)(oX.c, {
            name: "circle-check"
          }), " ", CX("shaderPackListing:publishReady")]
        }), fX.offInStrict.length > 0 && (0, QX.jsxs)(QX.Fragment, {
          children: [(0, QX.jsxs)("div", {
            className: "ShaderPackPublishNote Warning",
            children: [(0, QX.jsx)(oX.c, {
              name: "triangle-exclamation"
            }), " ", CX("shaderPack:offInStrict")]
          }), (0, QX.jsx)(dX.c, {
            diagnostics: fX.offInStrict,
            t: CX
          })]
        })]
      }) : (0, QX.jsxs)(QX.Fragment, {
        children: [(0, QX.jsxs)("div", {
          className: "ShaderPackPublishNote Error",
          children: [(0, QX.jsx)(oX.c, {
            name: "triangle-exclamation"
          }), " ", CX("shaderPackListing:publishHasErrors")]
        }), (0, QX.jsx)(dX.c, {
          diagnostics: fX.errors,
          more: fX.moreErrors,
          t: CX
        })]
      })
    }
    const jX = "\0";

    function SX() {
      const {
        t: XX
      } = (0, GX.E)(), [RX, CX] = XX("shaderPackListing:bloxdhubHelp", {
        site: jX
      }).split(jX);
      return (0, QX.jsxs)("p", {
        className: "ShaderPackPublishIntro",
        children: [RX, (0, QX.jsx)("a", {
          className: "ShaderPackPublishLink",
          href: aX.k,
          target: "_blank",
          rel: "noopener noreferrer",
          children: aX.d
        }), CX]
      })
    }
  },
  5922: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => fX.g,
      d: () => aX,
      e: () => fX.n
    });
    var fX = CX(5929);
    const aX = [!1, !0].flatMap((XX => ["terrain", "liquid", "model"].map((RX => ({
      strict: XX,
      program: RX
    })))))
  },
  5929: (XX, RX, CX) => {
    CX.d(RX, {
      B: () => hX,
      d: () => oX,
      e: () => AX,
      g: () => fX,
      i: () => NX,
      j: () => dX,
      n: () => aX,
      q: () => nX,
      u: () => LX,
      y: () => cX
    });
    const fX = 5;

    function aX(XX) {
      return XX === fX
    }

    function nX(XX) {
      return [...XX.features]
    }
    const AX = 262144,
      oX = 256,
      iX = 256;

    function LX(XX) {
      if ("object" !== typeof XX || null === XX || Array.isArray(XX)) return "The pack has no files.";
      const RX = [];
      for (const [CX, fX] of Object.entries(XX)) {
        if ("string" !== typeof fX) return `${CX} isn't text.`;
        RX.push({
          path: CX,
          source: fX
        })
      }
      return RX.sort(((XX, RX) => dX(XX.path, RX.path))),
        function(XX) {
          if (0 === XX.length) return "The pack has no .wgsl files.";
          if (XX.length > oX) return `The pack has more than ${oX} .wgsl files.`;
          const RX = new Set;
          for (const {
              path: CX
            }
            of XX) {
            const XX = PX(CX);
            if (null !== XX) return XX;
            if (RX.has(CX)) return `The pack has two files at ${CX}.`;
            RX.add(CX)
          }
          return hX(XX) > AX ? `The pack's .wgsl files are over ${AX/1024} KB in total.` : null
        }(RX) ?? RX
    }

    function cX(XX) {
      const RX = {};
      for (const CX of XX) RX[CX.path] = CX.source;
      return RX
    }

    function dX(XX, RX) {
      return XX < RX ? -1 : XX > RX ? 1 : 0
    }

    function hX(XX) {
      const RX = new TextEncoder;
      let CX = 0;
      for (const {
          source: fX
        }
        of XX) CX += RX.encode(fX).byteLength;
      return CX
    }

    function PX(XX) {
      if (!XX.toLowerCase().endsWith(".wgsl")) return `${XX} isn't a .wgsl file.`;
      if (XX.length > iX) return `A file path is over ${iX} characters.`;
      if (XX.includes("\\") || /[\u0000-\u001f]/.test(XX)) return `${XX} isn't a valid file path.`;
      return XX.split("/").some((XX => "" === XX || "." === XX || ".." === XX)) ? `${XX} isn't a valid file path.` : null
    }
    const GX = /^(.*)\[rot\[([1-4])$/;

    function NX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const fX = new Map;
      RX.forEach(((XX, RX) => {
        let {
          numAnimStates: CX,
          animStartIdx: aX
        } = XX;
        for (let nX = 1; nX < CX; nX++) fX.set(aX + nX - 1, RX)
      }));
      const aX = Object.entries(XX),
        nX = new Map;
      for (const [NX, eX] of aX) {
        const XX = GX.exec(NX);
        "1" === XX?.[2] && nX.set(XX[1], eX + 1)
      }
      const AX = XX => {
          const RX = GX.exec(XX);
          return RX && nX.has(RX[1]) ? {
            root: RX[1],
            rotation: Number(RX[2]) - 1
          } : null
        },
        oX = new Set(aX.map((XX => {
          let [RX] = XX;
          return AX(RX)?.root ?? RX
        }))),
        iX = (XX, CX) => {
          const fX = XX.replace(/_?0$/, "");
          return (RX[CX]?.numAnimStates ?? 0) > 1 && !oX.has(fX) ? fX : XX
        },
        LX = new Map;
      for (const [GX, NX] of aX) LX.set(NX, iX(AX(GX)?.root ?? GX, NX));
      const cX = aX.reduce(((XX, RX) => {
          let [, CX] = RX;
          return Math.max(XX, CX + 1)
        }), 0),
        dX = Array.from({
          length: cX
        }, ((XX, RX) => ({
          id: RX + 1,
          rotation: 0
        }))),
        hX = new Map,
        PX = new Map;
      for (const [GX, NX] of aX) {
        const XX = AX(GX),
          RX = fX.get(NX);
        if (void 0 !== RX) {
          const CX = LX.get(RX);
          PX.set(GX, {
            name: GX,
            texture: CX,
            kind: "frame"
          }), XX && !PX.has(XX.root) && PX.set(XX.root, {
            name: XX.root,
            texture: CX,
            kind: "frame"
          });
          continue
        }
        const CX = LX.get(NX),
          aX = XX?.root ?? GX;
        if (CX !== aX && PX.set(aX, {
            name: aX,
            texture: CX,
            kind: "frame"
          }), XX) {
          const RX = nX.get(XX.root);
          dX[NX] = {
            id: RX,
            rotation: XX.rotation
          }, hX.set(CX, RX), PX.set(GX, {
            name: GX,
            texture: CX,
            kind: "rotation"
          })
        } else hX.set(CX, NX + 1)
      }
      for (const GX of hX.keys()) PX.delete(GX);
      for (const [GX, NX] of CX) {
        const XX = hX.get(NX);
        void 0 === XX || hX.has(GX) || (hX.set(GX, XX), PX.delete(GX))
      }
      return {
        named: [...hX].sort(((XX, RX) => {
          let [CX] = XX, [fX] = RX;
          return CX < fX ? -1 : CX > fX ? 1 : 0
        })).map((XX => {
          let [RX, CX] = XX;
          return {
            name: RX,
            id: CX
          }
        })),
        aliases: [...PX.values()],
        layers: dX
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);