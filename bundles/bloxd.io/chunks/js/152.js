export const id = 152;
export const ids = [152];
export const modules = {
  7491: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => QO,
      c: () => HO
    });
    var kO = EO(58),
      LO = EO(1768),
      zO = EO(1358),
      nO = EO(92),
      dO = EO(5651),
      BO = EO(1265);

    function HO() {
      return !(0, nO.isMobile)()
    }

    function QO(OO) {
      let {
        disabled: yO,
        openFolderPicker: EO,
        onFiles: nO
      } = OO;
      const {
        t: QO
      } = (0, zO.B)(), hO = (0, kO.useRef)(null);
      return (0, BO.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, BO.jsx)("input", {
          ref: hO,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(OO) {
            const yO = Array.from(OO.target.files);
            OO.target.value = "", nO(yO)
          }
        }), HO() && (0, BO.jsx)(LO.d, {
          disabled: yO,
          onClick: EO,
          children: QO("general:chooseFolder")
        }), (0, BO.jsx)(LO.d, {
          disabled: yO,
          onClick: () => {
            (0, dO.f)(hO.current)
          },
          children: QO("general:chooseZip")
        })]
      })
    }
  },
  9147: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => dO,
      i: () => BO
    });
    var kO = EO(1674),
      LO = EO(7483),
      zO = EO(1265);
    const nO = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function dO(OO) {
      let {
        diagnostics: yO,
        more: EO = 0,
        t: kO
      } = OO;
      return (0, zO.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [yO.map(((OO, yO) => {
          const EO = (0, LO.f)(OO),
            dO = function(OO, yO) {
              const EO = (0, LO.e)(null !== OO && void 0 !== OO ? OO : []);
              if (0 === EO.length) return null;
              return EO.map((OO => OO.map((OO => yO(nO[OO]))).join(", "))).join("; ")
            }(OO.variants, kO);
          return (0, zO.jsxs)("li", {
            children: [EO && (0, zO.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: EO
            }), OO.message, dO && (0, zO.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: kO("shaderPack:onlyIn", {
                variants: dO
              })
            })]
          }, yO)
        })), EO > 0 && (0, zO.jsx)("li", {
          children: kO("shaderPack:moreErrors", {
            count: String(EO)
          })
        })]
      })
    }

    function BO(OO) {
      let {
        className: yO,
        label: EO,
        diagnostics: LO,
        t: nO
      } = OO;
      return 0 === LO.length ? null : (0, zO.jsxs)(zO.Fragment, {
        children: [(0, zO.jsxs)("div", {
          className: yO,
          children: [(0, zO.jsx)(kO.c, {
            name: "triangle-exclamation"
          }), " ", nO(EO)]
        }), (0, zO.jsx)(dO, {
          diagnostics: LO,
          t: nO
        })]
      })
    }
  },
  9151: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => wO,
      e: () => bO
    });
    var kO = EO(58),
      LO = EO(1230),
      zO = EO.n(LO),
      nO = EO(7438),
      dO = EO(1772),
      BO = EO(1674),
      HO = EO(1358),
      QO = EO(9156),
      hO = EO(5700),
      VO = EO(7483),
      tO = EO(7491),
      gO = EO(1265);

    function wO(OO) {
      let {
        busy: yO,
        disabled: EO,
        onFiles: kO
      } = OO;
      const {
        t: LO
      } = (0, HO.B)(), {
        getRootProps: QO,
        getInputProps: hO,
        isDragActive: VO,
        open: wO
      } = (0, nO.b)({
        onDrop: kO,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: EO
      });
      return (0, gO.jsxs)("div", {
        ...QO({
          className: zO()("ShaderPackDropZone", {
            ActiveDrag: VO,
            Disabled: EO
          })
        }),
        children: [(0, gO.jsx)("input", {
          ...hO({
            webkitdirectory: "true"
          })
        }), yO && (0, gO.jsx)(dO.d, {}), !yO && (0, gO.jsxs)(gO.Fragment, {
          children: [(0, gO.jsx)("div", {
            className: "ShaderPackDropZoneIcon",
            children: (0, gO.jsx)(BO.c, {
              name: "up-from-bracket"
            })
          }), (0, gO.jsx)("div", {
            className: "ShaderPackDropZoneInstructions",
            children: LO((0, tO.c)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
          }), (0, gO.jsx)(tO.b, {
            disabled: EO,
            openFolderPicker: wO,
            onFiles: kO
          })]
        })]
      })
    }

    function bO(OO) {
      const {
        t: yO
      } = (0, HO.B)(), [EO, LO] = (0, kO.useState)(!1), [zO, nO] = (0, kO.useState)(null), dO = (0, kO.useRef)(!1);
      return {
        loading: EO,
        error: zO,
        setError: nO,
        onFiles: async function(EO) {
          if (!dO.current) {
            dO.current = !0, LO(!0), nO(null);
            try {
              await OO(await (0, QO.c)(EO))
            } catch (kO) {
              kO instanceof hO.d ? nO((0, VO.i)(yO, kO.translationKey, kO.params)) : (console.error("Failed to load the shader pack", kO), nO(yO("shaderPack:unexpectedError")))
            } finally {
              dO.current = !1, LO(!1)
            }
          }
        }
      }
    }
  },
  7483: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => dO,
      f: () => nO,
      i: () => zO
    });
    var kO = EO(5394);
    const LO = [OO => OO.strict ? "strict" : "nonStrict", OO => OO.program];

    function zO(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const kO = {};
      for (const LO in EO) kO[LO] = `\0${LO}\0`;
      return OO(yO, kO).replace(/\0(\w+)\0/g, ((OO, yO) => EO[yO]))
    }

    function nO(OO) {
      return null === OO.file ? null : OO.line > 0 ? `${OO.file}:${OO.line}` : OO.file
    }

    function dO(OO) {
      const yO = new Map(OO.map((OO => [BO(OO).join("."), OO])));
      if (0 === yO.size) return [];
      const EO = QO([...yO.values()]);
      return 0 === EO[0].length ? [] : EO
    }

    function BO(OO) {
      return LO.map((yO => yO(OO)))
    }
    const HO = LO.map((OO => new Set(kO.f.map(OO)).size));

    function QO(OO) {
      const yO = LO.map((yO => new Set(OO.map(yO)))),
        EO = yO.reduce(((OO, yO) => OO * yO.size), 1),
        kO = yO.every(((OO, yO) => 1 === OO.size || OO.size === HO[yO]));
      if (EO === OO.length && kO) return [LO.filter(((OO, EO) => 1 === yO[EO].size)).map((yO => yO(OO[0])))];
      let zO = null;
      for (let nO = 0; nO < LO.length; nO++) {
        if (1 === yO[nO].size) continue;
        const EO = hO(OO, LO[nO]).flatMap(QO);
        (null === zO || EO.length < zO.length) && (zO = EO)
      }
      return zO
    }

    function hO(OO, yO) {
      const EO = new Map;
      for (const LO of OO) {
        var kO;
        const OO = yO(LO);
        EO.set(OO, [...null !== (kO = EO.get(OO)) && void 0 !== kO ? kO : [], LO])
      }
      return [...EO.values()]
    }
  },
  9144: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      ShaderPackPublishForm: () => KO
    });
    var kO = EO(58),
      LO = EO(9106),
      zO = EO(371),
      nO = EO(5400),
      dO = EO(1674),
      BO = EO(1768),
      HO = EO(2086),
      QO = EO(1284),
      hO = EO(9147),
      VO = EO(9151),
      tO = EO(1812),
      gO = EO(1358),
      wO = EO(2094),
      bO = EO(9164),
      DO = EO(9186),
      UO = EO(9098),
      RO = EO(1265);

    function KO(OO) {
      var yO, EO, hO;
      let {
        existing: wO,
        onPublished: KO
      } = OO;
      const {
        t: fO
      } = (0, gO.B)(), {
        userContext: GO,
        isUserContextUpdating: ZO
      } = (0, QO.d)(), [vO, JO] = (0, kO.useState)(null), [pO, mO] = (0, kO.useState)(0), [jO, sO] = (0, kO.useState)(null !== (yO = null === wO || void 0 === wO ? void 0 : wO.name) && void 0 !== yO ? yO : ""), oO = (0, kO.useRef)(jO), iO = (0, kO.useRef)(""), lO = OO => {
        oO.current = OO, sO(OO)
      }, [TO, uO] = (0, kO.useState)(null !== (EO = null === wO || void 0 === wO ? void 0 : wO.description) && void 0 !== EO ? EO : ""), qO = (0, kO.useRef)(TO), xO = (0, kO.useRef)(""), NO = OO => {
        qO.current = OO, uO(OO)
      }, [IO, YO] = (0, kO.useState)(!1), {
        loading: XO,
        error: aO,
        setError: CO,
        onFiles: PO
      } = (0, VO.e)((async OO => {
        const yO = await (0, bO.loadPageShaderPackCompiler)();
        if (!yO) return void CO(fO("shaderPack:compilerUnavailable"));
        const EO = await (0, DO.j)(yO, OO.files);
        if (JO({
            pack: OO,
            validation: EO,
            sourceBytes: (0, nO.u)(OO.files)
          }), !wO) {
          var kO;
          if ("" !== oO.current.trim() && oO.current !== iO.current || (iO.current = (0, LO.W)(OO.manifest.name.trim(), LO.G), lO(iO.current)), "" === qO.current.trim() || qO.current === xO.current) xO.current = (0, LO.W)((null !== (kO = OO.manifest.description) && void 0 !== kO ? kO : "").trim(), LO.w), NO(xO.current);
          mO((OO => OO + 1))
        }
      })), rO = !ZO && !GO.isLoggedIn() && !zO.e.offlineMode, WO = jO.trim(), AO = WO.length < LO.I, eO = null !== vO && !1 !== (null === (hO = vO.validation) || void 0 === hO ? void 0 : hO.ok) && !XO && !AO && !rO && !ZO;
      return (0, RO.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, RO.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: wO ? fO("shaderPackListing:uploadIntro", {
            minutes: String(LO.N / 6e4)
          }) : fO("shaderPackListing:publishIntro")
        }), (0, RO.jsx)(FO, {}), rO && (0, RO.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: fO("shaderPackListing:publishNeedsLogin")
        }), (0, RO.jsx)(VO.d, {
          busy: XO,
          disabled: XO || IO,
          onFiles: OO => {
            JO(null), PO(OO)
          }
        }), vO && (0, RO.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, RO.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: vO.pack.manifest.name
          }), (0, RO.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [fO("shaderPackListing:sizeValue", {
              kilobytes: String((0, UO.N)(vO.sourceBytes))
            }), " \xb7", " ", fO("shaderPackListing:filesValue", {
              files: String(vO.pack.files.length)
            })]
          }), (0, RO.jsx)(cO, {
            picked: vO
          })]
        }), !wO && (0, RO.jsxs)(RO.Fragment, {
          children: [(0, RO.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, RO.jsx)("span", {
              children: fO("general:name")
            }), (0, RO.jsx)(HO.d, {
              className: "ShaderPackPublishInput",
              defaultValue: jO,
              maxLength: LO.G,
              onValueChange: lO
            }, pO), vO && AO && (0, RO.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: fO("shaderPackListing:nameTooShort", {
                min: String(LO.I)
              })
            })]
          }), (0, RO.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, RO.jsx)("span", {
              children: fO("general:description")
            }), (0, RO.jsx)(HO.d, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: TO,
              maxLength: LO.w,
              onValueChange: NO,
              useTextarea: !0
            }, pO)]
          })]
        }), aO && (0, RO.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: aO
        }), (0, RO.jsxs)(BO.j, {
          className: "ShaderPackPublishButton",
          disabled: !eO,
          loading: IO,
          onClick: () => {
            !async function() {
              var OO;
              if (!vO) return;
              const {
                name: yO,
                description: EO
              } = null !== wO && void 0 !== wO ? wO : {
                name: WO,
                description: TO.trim()
              }, kO = {
                packId: null !== (OO = null === wO || void 0 === wO ? void 0 : wO.packId) && void 0 !== OO ? OO : null,
                name: yO,
                description: EO,
                apiVersion: vO.pack.manifest.apiVersion,
                files: (0, nO.q)(vO.pack.files),
                keepCircleShadows: !0 === vO.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(kO)).byteLength > 1024 * LO.S) CO(fO("shaderPackListing:publishTooBig", {
                kilobytes: String(LO.S)
              }));
              else {
                YO(!0), CO(null);
                try {
                  KO(await tO.d.publishShaderPack(GO, kO))
                } catch (zO) {
                  console.error("Failed to publish the shader pack", zO), CO((0, UO.z)(zO, fO, "shaderPackListing:publishFailed"))
                } finally {
                  YO(!1)
                }
              }
            }()
          },
          children: [(0, RO.jsx)(dO.c, {
            name: "upload"
          }), " ", fO(wO ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function cO(OO) {
      var yO;
      let {
        picked: EO
      } = OO;
      const {
        t: kO
      } = (0, gO.B)(), {
        validation: LO
      } = EO;
      if (null === LO) return (0, RO.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: kO("shaderPackListing:publishUnchecked")
      });
      if (!LO.ok) {
        const {
          forWarnings: OO,
          errors: yO,
          warnings: EO
        } = (0, DO.e)(LO);
        return (0, RO.jsxs)(RO.Fragment, {
          children: [(0, RO.jsxs)("div", {
            className: "ShaderPackPublishNote Error",
            children: [(0, RO.jsx)(dO.c, {
              name: "triangle-exclamation"
            }), " ", kO(OO ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
          }), (0, RO.jsx)(hO.e, {
            diagnostics: yO,
            more: LO.moreErrors,
            t: kO
          }), (0, RO.jsx)(hO.i, {
            className: "ShaderPackPublishNote Warning",
            label: "shaderPack:notEveryBrowser",
            diagnostics: EO,
            t: kO
          })]
        })
      }
      return (0, RO.jsxs)(RO.Fragment, {
        children: [(0, RO.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, RO.jsx)(dO.c, {
            name: "circle-check"
          }), " ", kO("shaderPackListing:publishReady")]
        }), (0, RO.jsx)(hO.i, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:offInStrict",
          diagnostics: LO.offInStrict,
          t: kO
        }), (0, RO.jsx)(hO.i, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:notEveryBrowser",
          diagnostics: null !== (yO = LO.warnings) && void 0 !== yO ? yO : [],
          t: kO
        })]
      })
    }

    function FO() {
      const {
        t: OO
      } = (0, gO.B)(), [yO, EO] = (0, wO.b)(OO, "shaderPackListing:bloxdhubHelp", "site");
      return (0, RO.jsxs)("p", {
        className: "ShaderPackPublishIntro",
        children: [yO, (0, RO.jsx)("a", {
          className: "ShaderPackPublishLink",
          href: LO.g,
          target: "_blank",
          rel: "noopener noreferrer",
          children: LO.c
        }), EO]
      })
    }
  },
  9186: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => QO,
      f: () => tO,
      j: () => hO
    });
    var kO = EO(5354),
      LO = EO(9195),
      zO = EO(9204),
      nO = EO(5425),
      dO = EO(725);
    const BO = 100,
      HO = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function QO(OO) {
      var yO;
      const EO = null !== (yO = OO.warnings) && void 0 !== yO ? yO : [],
        kO = OO.errors.length > 0 && 0 === OO.moreErrors && OO.errors.every((OO => null !== OO.file && HO.some((yO => OO.message.includes(yO))) && EO.some((yO => yO.file === OO.file && yO.line === OO.line))));
      return kO ? {
        forWarnings: kO,
        errors: EO,
        warnings: []
      } : {
        forWarnings: kO,
        errors: OO.errors,
        warnings: EO
      }
    }

    function hO(OO, yO, EO) {
      let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, dO.q)();
      return VO(OO, OO.Cx(yO, (0, nO.shaderPackTextures)()), EO, kO)
    }
    async function VO(OO, yO, EO, LO) {
      if (yO.errors.length > 0) return gO(OO, yO.errors, yO);
      const zO = await
      function(OO) {
        return (0, dO.d)(OO, "validate the shader pack")
      }(LO);
      if (!zO) return null;
      if (void 0 !== EO && (0, kO.o)(EO)) return gO(OO, [], yO);
      const nO = await async function(OO) {
        try {
          return await OO.requestDevice()
        } catch (yO) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", yO), null
        }
      }(zO);
      if (!nO) return null;
      let BO = !1;
      nO.lost.then((() => {
        BO = !0
      }));
      try {
        const EO = await Promise.all(yO.validationModules.map((yO => async function(OO, yO, EO) {
          yO.pushErrorScope("validation");
          const kO = yO.createShaderModule({
              code: EO.code
            }),
            LO = yO.popErrorScope(),
            {
              messages: zO
            } = await kO.getCompilationInfo(),
            nO = zO.filter((OO => "error" === OO.type)).map((yO => OO.mapValidationMessage(EO, yO))),
            dO = await LO;
          dO && 0 === nO.length && nO.push({
            file: null,
            line: 0,
            message: dO.message,
            variants: [EO.key]
          });
          return nO
        }(OO, nO, yO))));
        return BO ? null : gO(OO, OO.kN(EO.flat()), yO)
      } catch (HO) {
        return console.error("Couldn't validate the shader pack on WebGPU.", HO), null
      } finally {
        nO.destroy()
      }
    }
    async function tO(OO, yO) {
      var EO, kO;
      let BO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => yO.Cx((0, zO.storedShaderPackFiles)(OO), (0, nO.shaderPackTextures)());
      if (!(0, zO.shaderPackNeedsCheck)(OO, yO) || (0, zO.isOtherApiVersion)(OO) || null !== (EO = OO.validation) && void 0 !== EO && EO.failedInGame) return OO;
      const HO = await VO(yO, BO(), (0, LO.shippedPresetOf)(OO), (0, dO.q)());
      if (!HO) return OO;
      const QO = !1 === (null === (kO = OO.validation) || void 0 === kO ? void 0 : kO.ok) && !OO.validation.fromRecheck,
        hO = {
          ...OO,
          validation: QO ? HO : {
            ...HO,
            fromRecheck: !0
          }
        };
      return await (0, zO.replaceShaderPack)(OO, hO, yO) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), hO
    }

    function gO(OO, yO, EO) {
      return {
        headerVersion: (0, zO.pageShaderPackValidationVersion)(OO),
        ok: 0 === yO.length,
        errors: yO.slice(0, BO),
        moreErrors: Math.max(0, yO.length - BO),
        offInStrict: EO.offInStrict,
        warnings: EO.warnings
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);