export const id = 151;
export const ids = [151];
export const modules = {
  7465: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => VT,
      e: () => oT
    });
    var dT = NT(78),
      yT = NT(1828),
      rT = NT(1414),
      xT = NT(120),
      YT = NT(5658),
      GT = NT(1513);

    function oT() {
      return !(0, xT.isMobile)()
    }

    function VT(TT) {
      let {
        disabled: wT,
        openFolderPicker: NT,
        onFiles: xT
      } = TT;
      const {
        t: VT
      } = (0, rT.G)(), hT = (0, dT.useRef)(null);
      return (0, GT.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, GT.jsx)("input", {
          ref: hT,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(TT) {
            const wT = Array.from(TT.target.files);
            TT.target.value = "", xT(wT)
          }
        }), oT() && (0, GT.jsx)(yT.f, {
          disabled: wT,
          onClick: NT,
          children: VT("general:chooseFolder")
        }), (0, GT.jsx)(yT.f, {
          disabled: wT,
          onClick: () => {
            (0, YT.f)(hT.current)
          },
          children: VT("general:chooseZip")
        })]
      })
    }
  },
  9017: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => YT,
      e: () => GT
    });
    var dT = NT(1763),
      yT = NT(7462),
      rT = NT(1513);
    const xT = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function YT(TT) {
      let {
        diagnostics: wT,
        more: NT = 0,
        t: dT
      } = TT;
      return (0, rT.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [wT.map(((TT, wT) => {
          const NT = (0, yT.i)(TT),
            YT = function(TT, wT) {
              const NT = (0, yT.e)(null !== TT && void 0 !== TT ? TT : []);
              if (0 === NT.length) return null;
              return NT.map((TT => TT.map((TT => wT(xT[TT]))).join(", "))).join("; ")
            }(TT.variants, dT);
          return (0, rT.jsxs)("li", {
            children: [NT && (0, rT.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: NT
            }), TT.message, YT && (0, rT.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: dT("shaderPack:onlyIn", {
                variants: YT
              })
            })]
          }, wT)
        })), NT > 0 && (0, rT.jsx)("li", {
          children: dT("shaderPack:moreErrors", {
            count: String(NT)
          })
        })]
      })
    }

    function GT(TT) {
      let {
        className: wT,
        label: NT,
        diagnostics: yT,
        t: xT
      } = TT;
      return 0 === yT.length ? null : (0, rT.jsxs)(rT.Fragment, {
        children: [(0, rT.jsxs)("div", {
          className: wT,
          children: [(0, rT.jsx)(dT.d, {
            name: "triangle-exclamation"
          }), " ", xT(NT)]
        }), (0, rT.jsx)(YT, {
          diagnostics: yT,
          t: xT
        })]
      })
    }
  },
  9023: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => FT,
      f: () => RT
    });
    var dT = NT(78),
      yT = NT(1318),
      rT = NT.n(yT),
      xT = NT(7414),
      YT = NT(1842),
      GT = NT(1763),
      oT = NT(1414),
      VT = NT(9031),
      hT = NT(5707),
      mT = NT(7462),
      WT = NT(7465),
      BT = NT(1513);

    function FT(TT) {
      let {
        busy: wT,
        disabled: NT,
        onFiles: dT
      } = TT;
      const {
        t: yT
      } = (0, oT.G)(), {
        getRootProps: VT,
        getInputProps: hT,
        isDragActive: mT,
        open: FT
      } = (0, xT.b)({
        onDrop: dT,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: NT
      });
      return (0, BT.jsxs)("div", {
        ...VT({
          className: rT()("ShaderPackDropZone", {
            ActiveDrag: mT,
            Disabled: NT
          })
        }),
        children: [(0, BT.jsx)("input", {
          ...hT({
            webkitdirectory: "true"
          })
        }), wT && (0, BT.jsx)(YT.b, {}), !wT && (0, BT.jsxs)(BT.Fragment, {
          children: [(0, BT.jsx)("div", {
            className: "ShaderPackDropZoneIcon",
            children: (0, BT.jsx)(GT.d, {
              name: "up-from-bracket"
            })
          }), (0, BT.jsx)("div", {
            className: "ShaderPackDropZoneInstructions",
            children: yT((0, WT.e)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
          }), (0, BT.jsx)(WT.b, {
            disabled: NT,
            openFolderPicker: FT,
            onFiles: dT
          })]
        })]
      })
    }

    function RT(TT) {
      const {
        t: wT
      } = (0, oT.G)(), [NT, yT] = (0, dT.useState)(!1), [rT, xT] = (0, dT.useState)(null), YT = (0, dT.useRef)(!1);
      return {
        loading: NT,
        error: rT,
        setError: xT,
        onFiles: async function(NT) {
          if (!YT.current) {
            YT.current = !0, yT(!0), xT(null);
            try {
              await TT(await (0, VT.c)(NT))
            } catch (dT) {
              dT instanceof hT.e ? xT((0, mT.l)(wT, dT.translationKey, dT.params)) : (console.error("Failed to load the shader pack", dT), xT(wT("shaderPack:unexpectedError")))
            } finally {
              YT.current = !1, yT(!1)
            }
          }
        }
      }
    }
  },
  7462: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => YT,
      i: () => xT,
      l: () => rT
    });
    var dT = NT(5405);
    const yT = [TT => TT.strict ? "strict" : "nonStrict", TT => TT.program];

    function rT(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const dT = {};
      for (const yT in NT) dT[yT] = `\0${yT}\0`;
      return TT(wT, dT).replace(/\0(\w+)\0/g, ((TT, wT) => NT[wT]))
    }

    function xT(TT) {
      return null === TT.file ? null : TT.line > 0 ? `${TT.file}:${TT.line}` : TT.file
    }

    function YT(TT) {
      const wT = new Map(TT.map((TT => [GT(TT).join("."), TT])));
      if (0 === wT.size) return [];
      const NT = VT([...wT.values()]);
      return 0 === NT[0].length ? [] : NT
    }

    function GT(TT) {
      return yT.map((wT => wT(TT)))
    }
    const oT = yT.map((TT => new Set(dT.f.map(TT)).size));

    function VT(TT) {
      const wT = yT.map((wT => new Set(TT.map(wT)))),
        NT = wT.reduce(((TT, wT) => TT * wT.size), 1),
        dT = wT.every(((TT, wT) => 1 === TT.size || TT.size === oT[wT]));
      if (NT === TT.length && dT) return [yT.filter(((TT, NT) => 1 === wT[NT].size)).map((wT => wT(TT[0])))];
      let rT = null;
      for (let xT = 0; xT < yT.length; xT++) {
        if (1 === wT[xT].size) continue;
        const NT = hT(TT, yT[xT]).flatMap(VT);
        (null === rT || NT.length < rT.length) && (rT = NT)
      }
      return rT
    }

    function hT(TT, wT) {
      const NT = new Map;
      for (const yT of TT) {
        var dT;
        const TT = wT(yT);
        NT.set(TT, [...null !== (dT = NT.get(TT)) && void 0 !== dT ? dT : [], yT])
      }
      return [...NT.values()]
    }
  },
  9013: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      ShaderPackPublishForm: () => MT
    });
    var dT = NT(78),
      yT = NT(8980),
      rT = NT(387),
      xT = NT(5407),
      YT = NT(1763),
      GT = NT(1828),
      oT = NT(2139),
      VT = NT(1337),
      hT = NT(9017),
      mT = NT(9023),
      WT = NT(1876),
      BT = NT(1414),
      FT = NT(2155),
      RT = NT(9037),
      ST = NT(9057),
      AT = NT(8975),
      DT = NT(1513);

    function MT(TT) {
      var wT, NT, hT;
      let {
        existing: FT,
        onPublished: MT
      } = TT;
      const {
        t: kT
      } = (0, BT.G)(), {
        userContext: XT,
        isUserContextUpdating: UT
      } = (0, VT.b)(), [lT, bT] = (0, dT.useState)(null), [gT, eT] = (0, dT.useState)(0), [LT, ET] = (0, dT.useState)(null !== (wT = null === FT || void 0 === FT ? void 0 : FT.name) && void 0 !== wT ? wT : ""), iT = (0, dT.useRef)(LT), cT = (0, dT.useRef)(""), KT = TT => {
        iT.current = TT, ET(TT)
      }, [jT, PT] = (0, dT.useState)(null !== (NT = null === FT || void 0 === FT ? void 0 : FT.description) && void 0 !== NT ? NT : ""), qT = (0, dT.useRef)(jT), zT = (0, dT.useRef)(""), sT = TT => {
        qT.current = TT, PT(TT)
      }, [aT, pT] = (0, dT.useState)(!1), {
        loading: nT,
        error: vT,
        setError: JT,
        onFiles: OT
      } = (0, mT.f)((async TT => {
        const wT = await (0, RT.loadPageShaderPackCompiler)();
        if (!wT) return void JT(kT("shaderPack:compilerUnavailable"));
        const NT = await (0, ST.h)(wT, TT.files);
        if (bT({
            pack: TT,
            validation: NT,
            sourceBytes: (0, xT.z)(TT.files)
          }), !FT) {
          var dT;
          if ("" !== iT.current.trim() && iT.current !== cT.current || (cT.current = (0, yT.S)(TT.manifest.name.trim(), yT.C), KT(cT.current)), "" === qT.current.trim() || qT.current === zT.current) zT.current = (0, yT.S)((null !== (dT = TT.manifest.description) && void 0 !== dT ? dT : "").trim(), yT.u), sT(zT.current);
          eT((TT => TT + 1))
        }
      })), CT = !UT && !XT.isLoggedIn() && !rT.e.offlineMode, ZT = LT.trim(), IT = ZT.length < yT.D, tT = null !== lT && !1 !== (null === (hT = lT.validation) || void 0 === hT ? void 0 : hT.ok) && !nT && !IT && !CT && !UT;
      return (0, DT.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, DT.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: FT ? kT("shaderPackListing:uploadIntro", {
            minutes: String(yT.I / 6e4)
          }) : kT("shaderPackListing:publishIntro")
        }), (0, DT.jsx)(fT, {}), CT && (0, DT.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: kT("shaderPackListing:publishNeedsLogin")
        }), (0, DT.jsx)(mT.d, {
          busy: nT,
          disabled: nT || aT,
          onFiles: TT => {
            bT(null), OT(TT)
          }
        }), lT && (0, DT.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, DT.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: lT.pack.manifest.name
          }), (0, DT.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [kT("shaderPackListing:sizeValue", {
              kilobytes: String((0, AT.N)(lT.sourceBytes))
            }), " \xb7", " ", kT("shaderPackListing:filesValue", {
              files: String(lT.pack.files.length)
            })]
          }), (0, DT.jsx)(uT, {
            picked: lT
          })]
        }), !FT && (0, DT.jsxs)(DT.Fragment, {
          children: [(0, DT.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, DT.jsx)("span", {
              children: kT("general:name")
            }), (0, DT.jsx)(oT.b, {
              className: "ShaderPackPublishInput",
              defaultValue: LT,
              maxLength: yT.C,
              onValueChange: KT
            }, gT), lT && IT && (0, DT.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: kT("shaderPackListing:nameTooShort", {
                min: String(yT.D)
              })
            })]
          }), (0, DT.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, DT.jsx)("span", {
              children: kT("general:description")
            }), (0, DT.jsx)(oT.b, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: jT,
              maxLength: yT.u,
              onValueChange: sT,
              useTextarea: !0
            }, gT)]
          })]
        }), vT && (0, DT.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: vT
        }), (0, DT.jsxs)(GT.m, {
          className: "ShaderPackPublishButton",
          disabled: !tT,
          loading: aT,
          onClick: () => {
            !async function() {
              var TT;
              if (!lT) return;
              const {
                name: wT,
                description: NT
              } = null !== FT && void 0 !== FT ? FT : {
                name: ZT,
                description: jT.trim()
              }, dT = {
                packId: null !== (TT = null === FT || void 0 === FT ? void 0 : FT.packId) && void 0 !== TT ? TT : null,
                name: wT,
                description: NT,
                apiVersion: lT.pack.manifest.apiVersion,
                files: (0, xT.y)(lT.pack.files),
                keepCircleShadows: !0 === lT.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(dT)).byteLength > 1024 * yT.R) JT(kT("shaderPackListing:publishTooBig", {
                kilobytes: String(yT.R)
              }));
              else {
                pT(!0), JT(null);
                try {
                  MT(await WT.e.publishShaderPack(XT, dT))
                } catch (rT) {
                  console.error("Failed to publish the shader pack", rT), JT((0, AT.u)(rT, kT, "shaderPackListing:publishFailed"))
                } finally {
                  pT(!1)
                }
              }
            }()
          },
          children: [(0, DT.jsx)(YT.d, {
            name: "upload"
          }), " ", kT(FT ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function uT(TT) {
      var wT;
      let {
        picked: NT
      } = TT;
      const {
        t: dT
      } = (0, BT.G)(), {
        validation: yT
      } = NT;
      if (null === yT) return (0, DT.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: dT("shaderPackListing:publishUnchecked")
      });
      if (!yT.ok) {
        const {
          forWarnings: TT,
          errors: wT,
          warnings: NT
        } = (0, ST.c)(yT);
        return (0, DT.jsxs)(DT.Fragment, {
          children: [(0, DT.jsxs)("div", {
            className: "ShaderPackPublishNote Error",
            children: [(0, DT.jsx)(YT.d, {
              name: "triangle-exclamation"
            }), " ", dT(TT ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
          }), (0, DT.jsx)(hT.d, {
            diagnostics: wT,
            more: yT.moreErrors,
            t: dT
          }), (0, DT.jsx)(hT.e, {
            className: "ShaderPackPublishNote Warning",
            label: "shaderPack:notEveryBrowser",
            diagnostics: NT,
            t: dT
          })]
        })
      }
      return (0, DT.jsxs)(DT.Fragment, {
        children: [(0, DT.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, DT.jsx)(YT.d, {
            name: "circle-check"
          }), " ", dT("shaderPackListing:publishReady")]
        }), (0, DT.jsx)(hT.e, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:offInStrict",
          diagnostics: yT.offInStrict,
          t: dT
        }), (0, DT.jsx)(hT.e, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:notEveryBrowser",
          diagnostics: null !== (wT = yT.warnings) && void 0 !== wT ? wT : [],
          t: dT
        })]
      })
    }

    function fT() {
      const {
        t: TT
      } = (0, BT.G)(), [wT, NT] = (0, FT.d)(TT, "shaderPackListing:bloxdhubHelp", "site");
      return (0, DT.jsxs)("p", {
        className: "ShaderPackPublishIntro",
        children: [wT, (0, DT.jsx)("a", {
          className: "ShaderPackPublishLink",
          href: yT.h,
          target: "_blank",
          rel: "noopener noreferrer",
          children: yT.d
        }), NT]
      })
    }
  },
  9057: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => VT,
      d: () => WT,
      h: () => hT
    });
    var dT = NT(5374),
      yT = NT(9064),
      rT = NT(9068),
      xT = NT(5436),
      YT = NT(774);
    const GT = 100,
      oT = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function VT(TT) {
      var wT;
      const NT = null !== (wT = TT.warnings) && void 0 !== wT ? wT : [],
        dT = TT.errors.length > 0 && 0 === TT.moreErrors && TT.errors.every((TT => null !== TT.file && oT.some((wT => TT.message.includes(wT))) && NT.some((wT => wT.file === TT.file && wT.line === TT.line))));
      return dT ? {
        forWarnings: dT,
        errors: NT,
        warnings: []
      } : {
        forWarnings: dT,
        errors: TT.errors,
        warnings: NT
      }
    }

    function hT(TT, wT, NT) {
      let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, YT.y)();
      return mT(TT, TT.VZ(wT, (0, xT.shaderPackTextures)()), NT, dT)
    }
    async function mT(TT, wT, NT, yT) {
      if (wT.errors.length > 0) return BT(TT, wT.errors, wT);
      const rT = await
      function(TT) {
        return (0, YT.d)(TT, "validate the shader pack")
      }(yT);
      if (!rT) return null;
      if (void 0 !== NT && (0, dT.k)(NT)) return BT(TT, [], wT);
      const xT = await async function(TT) {
        try {
          return await TT.requestDevice()
        } catch (wT) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", wT), null
        }
      }(rT);
      if (!xT) return null;
      let GT = !1;
      xT.lost.then((() => {
        GT = !0
      }));
      try {
        const NT = await Promise.all(wT.validationModules.map((wT => async function(TT, wT, NT) {
          wT.pushErrorScope("validation");
          const dT = wT.createShaderModule({
              code: NT.code
            }),
            yT = wT.popErrorScope(),
            {
              messages: rT
            } = await dT.getCompilationInfo(),
            xT = rT.filter((TT => "error" === TT.type)).map((wT => TT.mapValidationMessage(NT, wT))),
            YT = await yT;
          YT && 0 === xT.length && xT.push({
            file: null,
            line: 0,
            message: YT.message,
            variants: [NT.key]
          });
          return xT
        }(TT, xT, wT))));
        return GT ? null : BT(TT, TT.uZ(NT.flat()), wT)
      } catch (oT) {
        return console.error("Couldn't validate the shader pack on WebGPU.", oT), null
      } finally {
        xT.destroy()
      }
    }
    async function WT(TT, wT) {
      var NT, dT;
      let GT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => wT.VZ((0, rT.storedShaderPackFiles)(TT), (0, xT.shaderPackTextures)());
      if (!(0, rT.shaderPackNeedsCheck)(TT, wT) || (0, rT.isOtherApiVersion)(TT) || null !== (NT = TT.validation) && void 0 !== NT && NT.failedInGame) return TT;
      const oT = await mT(wT, GT(), (0, yT.shippedPresetOf)(TT), (0, YT.y)());
      if (!oT) return TT;
      const VT = !1 === (null === (dT = TT.validation) || void 0 === dT ? void 0 : dT.ok) && !TT.validation.fromRecheck,
        hT = {
          ...TT,
          validation: VT ? oT : {
            ...oT,
            fromRecheck: !0
          }
        };
      return await (0, rT.replaceShaderPack)(TT, hT, wT) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), hT
    }

    function BT(TT, wT, NT) {
      return {
        headerVersion: (0, rT.pageShaderPackValidationVersion)(TT),
        ok: 0 === wT.length,
        errors: wT.slice(0, GT),
        moreErrors: Math.max(0, wT.length - GT),
        offInStrict: NT.offInStrict,
        warnings: NT.warnings
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);