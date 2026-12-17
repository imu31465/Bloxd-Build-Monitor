export const id = 165;
export const ids = [165];
export const modules = {
  8228: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => qU,
      f: () => wU
    });
    var nU = eU(70),
      FU = eU(1979),
      OU = eU(1527),
      pU = eU(113),
      KU = eU(6202),
      TU = eU(1435);

    function wU() {
      return !(0, pU.isMobile)()
    }

    function qU(UU) {
      let {
        disabled: jU,
        openFolderPicker: eU,
        onFiles: pU
      } = UU;
      const {
        t: qU
      } = (0, OU.P)(), uU = (0, nU.useRef)(null);
      return (0, TU.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, TU.jsx)("input", {
          ref: uU,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(UU) {
            const jU = Array.from(UU.target.files);
            UU.target.value = "", pU(jU)
          }
        }), wU() && (0, TU.jsx)(FU.f, {
          disabled: jU,
          onClick: eU,
          children: qU("general:chooseFolder")
        }), (0, TU.jsx)(FU.f, {
          disabled: jU,
          onClick: () => {
            (0, KU.e)(uU.current)
          },
          children: qU("general:chooseZip")
        })]
      })
    }
  },
  10365: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => KU,
      c: () => TU
    });
    var nU = eU(1899),
      FU = eU(8219),
      OU = eU(1435);
    const pU = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function KU(UU) {
      let {
        diagnostics: jU,
        more: eU = 0,
        t: nU
      } = UU;
      return (0, OU.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [jU.map(((UU, jU) => {
          const eU = (0, FU.c)(UU),
            KU = function(UU, jU) {
              const eU = (0, FU.b)(null !== UU && void 0 !== UU ? UU : []);
              if (0 === eU.length) return null;
              return eU.map((UU => UU.map((UU => jU(pU[UU]))).join(", "))).join("; ")
            }(UU.variants, nU);
          return (0, OU.jsxs)("li", {
            children: [eU && (0, OU.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: eU
            }), UU.message, KU && (0, OU.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: nU("shaderPack:onlyIn", {
                variants: KU
              })
            })]
          }, jU)
        })), eU > 0 && (0, OU.jsx)("li", {
          children: nU("shaderPack:moreErrors", {
            count: String(eU)
          })
        })]
      })
    }

    function TU(UU) {
      let {
        className: jU,
        label: eU,
        diagnostics: FU,
        t: pU
      } = UU;
      return 0 === FU.length ? null : (0, OU.jsxs)(OU.Fragment, {
        children: [(0, OU.jsxs)("div", {
          className: jU,
          children: [(0, OU.jsx)(nU.c, {
            name: "triangle-exclamation"
          }), " ", pU(eU)]
        }), (0, OU.jsx)(KU, {
          diagnostics: FU,
          t: pU
        })]
      })
    }
  },
  10374: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => WU,
      d: () => aU
    });
    var nU = eU(70),
      FU = eU(1406),
      OU = eU.n(FU),
      pU = eU(8174),
      KU = eU(1985),
      TU = eU(1899),
      wU = eU(1527),
      qU = eU(10383),
      uU = eU(6262),
      AU = eU(8219),
      lU = eU(8228),
      JU = eU(1435);

    function WU(UU) {
      let {
        busy: jU,
        disabled: eU,
        onFiles: nU,
        footer: FU
      } = UU;
      const {
        t: qU
      } = (0, wU.P)(), {
        getRootProps: uU,
        getInputProps: AU,
        isDragActive: WU,
        open: aU
      } = (0, pU.d)({
        onDrop: nU,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: eU
      });
      return (0, JU.jsxs)("div", {
        ...uU({
          className: OU()("ShaderPackDropZone", {
            ActiveDrag: WU,
            Disabled: eU
          })
        }),
        children: [(0, JU.jsx)("input", {
          ...AU({
            webkitdirectory: "true"
          })
        }), (0, JU.jsxs)("div", {
          className: "ShaderPackDropZoneBody",
          children: [jU && (0, JU.jsx)(KU.e, {}), !jU && (0, JU.jsxs)(JU.Fragment, {
            children: [(0, JU.jsx)("div", {
              className: "ShaderPackDropZoneIcon",
              children: (0, JU.jsx)(TU.c, {
                name: "up-from-bracket"
              })
            }), (0, JU.jsx)("div", {
              className: "ShaderPackDropZoneInstructions",
              children: qU((0, lU.f)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
            }), (0, JU.jsx)(lU.b, {
              disabled: eU,
              openFolderPicker: aU,
              onFiles: nU
            })]
          })]
        }), FU && (0, JU.jsx)("div", {
          className: "ShaderPackDropZoneFooter",
          onDrop: UU => {
            UU.preventDefault()
          },
          children: FU
        })]
      })
    }

    function aU(UU) {
      const {
        t: jU
      } = (0, wU.P)(), [eU, FU] = (0, nU.useState)(!1), [OU, pU] = (0, nU.useState)(null), KU = (0, nU.useRef)(!1);
      return {
        loading: eU,
        error: OU,
        setError: pU,
        onFiles: async function(eU) {
          if (!KU.current) {
            KU.current = !0, FU(!0), pU(null);
            try {
              await UU(await (0, qU.d)(eU))
            } catch (nU) {
              nU instanceof uU.b ? pU((0, AU.f)(jU, nU.translationKey, nU.params)) : (console.error("Failed to load the shader pack", nU), pU(jU("shaderPack:unexpectedError")))
            } finally {
              KU.current = !1, FU(!1)
            }
          }
        }
      }
    }
  },
  8219: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => KU,
      c: () => pU,
      f: () => OU
    });
    var nU = eU(5860);
    const FU = [UU => UU.strict ? "strict" : "nonStrict", UU => UU.program];

    function OU(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const nU = {};
      for (const FU in eU) nU[FU] = `\0${FU}\0`;
      return UU(jU, nU).replace(/\0(\w+)\0/g, ((UU, jU) => eU[jU]))
    }

    function pU(UU) {
      return null === UU.file ? null : UU.line > 0 ? `${UU.file}:${UU.line}` : UU.file
    }

    function KU(UU) {
      const jU = new Map(UU.map((UU => [TU(UU).join("."), UU])));
      if (0 === jU.size) return [];
      const eU = qU([...jU.values()]);
      return 0 === eU[0].length ? [] : eU
    }

    function TU(UU) {
      return FU.map((jU => jU(UU)))
    }
    const wU = FU.map((UU => new Set(nU.g.map(UU)).size));

    function qU(UU) {
      const jU = FU.map((jU => new Set(UU.map(jU)))),
        eU = jU.reduce(((UU, jU) => UU * jU.size), 1),
        nU = jU.every(((UU, jU) => 1 === UU.size || UU.size === wU[jU]));
      if (eU === UU.length && nU) return [FU.filter(((UU, eU) => 1 === jU[eU].size)).map((jU => jU(UU[0])))];
      let OU = null;
      for (let pU = 0; pU < FU.length; pU++) {
        if (1 === jU[pU].size) continue;
        const eU = uU(UU, FU[pU]).flatMap(qU);
        (null === OU || eU.length < OU.length) && (OU = eU)
      }
      return OU
    }

    function uU(UU, jU) {
      const eU = new Map;
      for (const FU of UU) {
        var nU;
        const UU = jU(FU);
        eU.set(UU, [...null !== (nU = eU.get(UU)) && void 0 !== nU ? nU : [], FU])
      }
      return [...eU.values()]
    }
  },
  10432: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => AU
    });
    var nU = eU(70),
      FU = eU(8079),
      OU = eU(1527),
      pU = eU(8070),
      KU = eU(1435);
    const TU = "\ue000",
      wU = "\ue001",
      qU = new RegExp(`([${TU}${wU}])`);

    function uU(UU) {
      let {
        href: jU,
        text: eU
      } = UU;
      return (0, KU.jsx)("a", {
        className: "ShaderPackHelpLink",
        href: jU,
        target: "_blank",
        rel: "noopener noreferrer",
        children: eU
      })
    }

    function AU(UU) {
      let {
        className: jU
      } = UU;
      const {
        t: eU
      } = (0, OU.P)(), AU = eU("shaderPackListing:bloxdhubHelp", {
        site: TU,
        docs: wU
      }).split(qU);
      return (0, KU.jsx)("p", {
        className: jU,
        children: AU.map(((UU, jU) => UU === TU ? (0, KU.jsx)(uU, {
          href: FU.e,
          text: FU.b
        }, jU) : UU === wU ? (0, KU.jsx)(uU, {
          href: pU.c,
          text: eU("shaderPackListing:docsLinkText")
        }, jU) : (0, KU.jsx)(nU.Fragment, {
          children: UU
        }, jU)))
      })
    }
  },
  10361: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      ShaderPackPublishForm: () => HU
    });
    var nU = eU(70),
      FU = eU(8079),
      OU = eU(417),
      pU = eU(5865),
      KU = eU(1899),
      TU = eU(1979),
      wU = eU(2351),
      qU = eU(1468),
      uU = eU(10365),
      AU = eU(10374),
      lU = eU(2020),
      JU = eU(1527),
      WU = eU(10387),
      aU = eU(10410),
      zU = eU(8070),
      fU = eU(10432),
      tU = eU(1435);

    function HU(UU) {
      var jU, eU, uU;
      let {
        existing: HU,
        onPublished: RU
      } = UU;
      const {
        t: LU
      } = (0, JU.P)(), {
        userContext: SU,
        isUserContextUpdating: cU
      } = (0, qU.b)(), [NU, XU] = (0, nU.useState)(null), [oU, EU] = (0, nU.useState)(0), [BU, ZU] = (0, nU.useState)(null !== (jU = null === HU || void 0 === HU ? void 0 : HU.name) && void 0 !== jU ? jU : ""), rU = (0, nU.useRef)(BU), YU = (0, nU.useRef)(""), IU = UU => {
        rU.current = UU, ZU(UU)
      }, [GU, hU] = (0, nU.useState)(null !== (eU = null === HU || void 0 === HU ? void 0 : HU.description) && void 0 !== eU ? eU : ""), VU = (0, nU.useRef)(GU), yU = (0, nU.useRef)(""), iU = UU => {
        VU.current = UU, hU(UU)
      }, [gU, QU] = (0, nU.useState)(!1), {
        loading: CU,
        error: mU,
        setError: kU,
        onFiles: sU
      } = (0, AU.d)((async UU => {
        const jU = await (0, WU.loadPageShaderPackCompiler)();
        if (!jU) return void kU(LU("shaderPack:compilerUnavailable"));
        const eU = await (0, aU.f)(jU, UU.files);
        if (XU({
            pack: UU,
            validation: eU,
            sourceBytes: (0, pU.z)(UU.files)
          }), !HU) {
          var nU;
          if ("" !== rU.current.trim() && rU.current !== YU.current || (YU.current = (0, FU.S)(UU.manifest.name.trim(), FU.x), IU(YU.current)), "" === VU.current.trim() || VU.current === yU.current) yU.current = (0, FU.S)((null !== (nU = UU.manifest.description) && void 0 !== nU ? nU : "").trim(), FU.p), iU(yU.current);
          EU((UU => UU + 1))
        }
      })), bU = !cU && !SU.isLoggedIn() && !OU.b.offlineMode, MU = BU.trim(), xU = MU.length < FU.A, vU = null !== NU && !1 !== (null === (uU = NU.validation) || void 0 === uU ? void 0 : uU.ok) && !CU && !xU && !bU && !cU;
      return (0, tU.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, tU.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: HU ? LU("shaderPackListing:uploadIntro", {
            minutes: String(FU.G / 6e4)
          }) : LU("shaderPackListing:publishIntro")
        }), (0, tU.jsx)(fU.d, {
          className: "ShaderPackPublishIntro"
        }), bU && (0, tU.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: LU("shaderPackListing:publishNeedsLogin")
        }), (0, tU.jsx)(AU.b, {
          busy: CU,
          disabled: CU || gU,
          onFiles: UU => {
            XU(null), sU(UU)
          }
        }), NU && (0, tU.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, tU.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: NU.pack.manifest.name
          }), (0, tU.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [LU("shaderPackListing:sizeValue", {
              kilobytes: String((0, zU.Q)(NU.sourceBytes))
            }), " \xb7", " ", LU("shaderPackListing:filesValue", {
              files: String(NU.pack.files.length)
            })]
          }), (0, tU.jsx)(DU, {
            picked: NU
          })]
        }), !HU && (0, tU.jsxs)(tU.Fragment, {
          children: [(0, tU.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, tU.jsx)("span", {
              children: LU("general:name")
            }), (0, tU.jsx)(wU.c, {
              className: "ShaderPackPublishInput",
              defaultValue: BU,
              maxLength: FU.x,
              onValueChange: IU
            }, oU), NU && xU && (0, tU.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: LU("shaderPackListing:nameTooShort", {
                min: String(FU.A)
              })
            })]
          }), (0, tU.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, tU.jsx)("span", {
              children: LU("general:description")
            }), (0, tU.jsx)(wU.c, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: GU,
              maxLength: FU.p,
              onValueChange: iU,
              useTextarea: !0
            }, oU)]
          })]
        }), mU && (0, tU.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: mU
        }), (0, tU.jsxs)(TU.o, {
          className: "ShaderPackPublishButton",
          disabled: !vU,
          loading: gU,
          onClick: () => {
            !async function() {
              var UU;
              if (!NU) return;
              const {
                name: jU,
                description: eU
              } = null !== HU && void 0 !== HU ? HU : {
                name: MU,
                description: GU.trim()
              }, nU = {
                packId: null !== (UU = null === HU || void 0 === HU ? void 0 : HU.packId) && void 0 !== UU ? UU : null,
                name: jU,
                description: eU,
                apiVersion: NU.pack.manifest.apiVersion,
                files: (0, pU.x)(NU.pack.files),
                keepCircleShadows: !0 === NU.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(nU)).byteLength > 1024 * FU.O) kU(LU("shaderPackListing:publishTooBig", {
                kilobytes: String(FU.O)
              }));
              else {
                QU(!0), kU(null);
                try {
                  RU(await lU.e.publishShaderPack(SU, nU))
                } catch (OU) {
                  console.error("Failed to publish the shader pack", OU), kU((0, zU.z)(OU, LU, "shaderPackListing:publishFailed"))
                } finally {
                  QU(!1)
                }
              }
            }()
          },
          children: [(0, tU.jsx)(KU.c, {
            name: "upload"
          }), " ", LU(HU ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function DU(UU) {
      var jU;
      let {
        picked: eU
      } = UU;
      const {
        t: nU
      } = (0, JU.P)(), {
        validation: FU
      } = eU;
      if (null === FU) return (0, tU.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: nU("shaderPackListing:publishUnchecked")
      });
      if (!FU.ok) {
        const {
          forWarnings: UU,
          errors: jU,
          warnings: eU
        } = (0, aU.b)(FU);
        return (0, tU.jsxs)(tU.Fragment, {
          children: [(0, tU.jsxs)("div", {
            className: "ShaderPackPublishNote Error",
            children: [(0, tU.jsx)(KU.c, {
              name: "triangle-exclamation"
            }), " ", nU(UU ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
          }), (0, tU.jsx)(uU.b, {
            diagnostics: jU,
            more: FU.moreErrors,
            t: nU
          }), (0, tU.jsx)(uU.c, {
            className: "ShaderPackPublishNote Warning",
            label: "shaderPack:notEveryBrowser",
            diagnostics: eU,
            t: nU
          })]
        })
      }
      return (0, tU.jsxs)(tU.Fragment, {
        children: [(0, tU.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, tU.jsx)(KU.c, {
            name: "circle-check"
          }), " ", nU("shaderPackListing:publishReady")]
        }), (0, tU.jsx)(uU.c, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:offInStrict",
          diagnostics: FU.offInStrict,
          t: nU
        }), (0, tU.jsx)(uU.c, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:notEveryBrowser",
          diagnostics: null !== (jU = FU.warnings) && void 0 !== jU ? jU : [],
          t: nU
        })]
      })
    }
  },
  10410: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => qU,
      d: () => lU,
      f: () => uU
    });
    var nU = eU(5835),
      FU = eU(10417),
      OU = eU(10423),
      pU = eU(5899),
      KU = eU(823);
    const TU = 100,
      wU = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function qU(UU) {
      var jU;
      const eU = null !== (jU = UU.warnings) && void 0 !== jU ? jU : [],
        nU = UU.errors.length > 0 && 0 === UU.moreErrors && UU.errors.every((UU => null !== UU.file && wU.some((jU => UU.message.includes(jU))) && eU.some((jU => jU.file === UU.file && jU.line === UU.line))));
      return nU ? {
        forWarnings: nU,
        errors: eU,
        warnings: []
      } : {
        forWarnings: nU,
        errors: UU.errors,
        warnings: eU
      }
    }

    function uU(UU, jU, eU) {
      let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, KU.C)();
      return AU(UU, UU.IG(jU, (0, pU.shaderPackTextures)()), eU, nU)
    }
    async function AU(UU, jU, eU, FU) {
      if (jU.errors.length > 0) return JU(UU, jU.errors, jU);
      const OU = await
      function(UU) {
        return (0, KU.d)(UU, "validate the shader pack")
      }(FU);
      if (!OU) return null;
      if (void 0 !== eU && (0, nU.r)(eU)) return JU(UU, [], jU);
      const pU = await async function(UU) {
        try {
          return await UU.requestDevice()
        } catch (jU) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", jU), null
        }
      }(OU);
      if (!pU) return null;
      let TU = !1;
      pU.lost.then((() => {
        TU = !0
      }));
      try {
        const eU = await Promise.all(jU.validationModules.map((jU => async function(UU, jU, eU) {
          jU.pushErrorScope("validation");
          const nU = jU.createShaderModule({
              code: eU.code
            }),
            FU = jU.popErrorScope(),
            {
              messages: OU
            } = await nU.getCompilationInfo(),
            pU = OU.filter((UU => "error" === UU.type)).map((jU => UU.mapValidationMessage(eU, jU))),
            KU = await FU;
          KU && 0 === pU.length && pU.push({
            file: null,
            line: 0,
            message: KU.message,
            variants: [eU.key]
          });
          return pU
        }(UU, pU, jU))));
        return TU ? null : JU(UU, UU.iG(eU.flat()), jU)
      } catch (wU) {
        return console.error("Couldn't validate the shader pack on WebGPU.", wU), null
      } finally {
        pU.destroy()
      }
    }
    async function lU(UU, jU) {
      var eU, nU;
      let TU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => jU.IG((0, OU.storedShaderPackFiles)(UU), (0, pU.shaderPackTextures)());
      if (!(0, OU.shaderPackNeedsCheck)(UU, jU) || (0, OU.isOtherApiVersion)(UU) || null !== (eU = UU.validation) && void 0 !== eU && eU.failedInGame) return UU;
      const wU = await AU(jU, TU(), (0, FU.shippedPresetOf)(UU), (0, KU.C)());
      if (!wU) return UU;
      const qU = !1 === (null === (nU = UU.validation) || void 0 === nU ? void 0 : nU.ok) && !UU.validation.fromRecheck,
        uU = {
          ...UU,
          validation: qU ? wU : {
            ...wU,
            fromRecheck: !0
          }
        };
      return await (0, OU.replaceShaderPack)(UU, uU, jU) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), uU
    }

    function JU(UU, jU, eU) {
      return {
        headerVersion: (0, OU.pageShaderPackValidationVersion)(UU),
        ok: 0 === jU.length,
        errors: jU.slice(0, TU),
        moreErrors: Math.max(0, jU.length - TU),
        offInStrict: eU.offInStrict,
        warnings: eU.warnings
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);