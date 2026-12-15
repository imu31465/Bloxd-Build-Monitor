export const id = 160;
export const ids = [160];
export const modules = {
  7781: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => zD,
      f: () => pD
    });
    var kD = FD(66),
      sD = FD(1862),
      UD = FD(1447),
      xD = FD(105),
      dD = FD(5864),
      uD = FD(1349);

    function pD() {
      return !(0, xD.isMobile)()
    }

    function zD(DD) {
      let {
        disabled: JD,
        openFolderPicker: FD,
        onFiles: xD
      } = DD;
      const {
        t: zD
      } = (0, UD.I)(), jD = (0, kD.useRef)(null);
      return (0, uD.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, uD.jsx)("input", {
          ref: jD,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(DD) {
            const JD = Array.from(DD.target.files);
            DD.target.value = "", xD(JD)
          }
        }), pD() && (0, uD.jsx)(sD.h, {
          disabled: JD,
          onClick: FD,
          children: zD("general:chooseFolder")
        }), (0, uD.jsx)(sD.h, {
          disabled: JD,
          onClick: () => {
            (0, dD.e)(jD.current)
          },
          children: zD("general:chooseZip")
        })]
      })
    }
  },
  9466: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => dD,
      g: () => uD
    });
    var kD = FD(1788),
      sD = FD(7772),
      UD = FD(1349);
    const xD = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function dD(DD) {
      let {
        diagnostics: JD,
        more: FD = 0,
        t: kD
      } = DD;
      return (0, UD.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [JD.map(((DD, JD) => {
          const FD = (0, sD.d)(DD),
            dD = function(DD, JD) {
              const FD = (0, sD.c)(null !== DD && void 0 !== DD ? DD : []);
              if (0 === FD.length) return null;
              return FD.map((DD => DD.map((DD => JD(xD[DD]))).join(", "))).join("; ")
            }(DD.variants, kD);
          return (0, UD.jsxs)("li", {
            children: [FD && (0, UD.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: FD
            }), DD.message, dD && (0, UD.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: kD("shaderPack:onlyIn", {
                variants: dD
              })
            })]
          }, JD)
        })), FD > 0 && (0, UD.jsx)("li", {
          children: kD("shaderPack:moreErrors", {
            count: String(FD)
          })
        })]
      })
    }

    function uD(DD) {
      let {
        className: JD,
        label: FD,
        diagnostics: sD,
        t: xD
      } = DD;
      return 0 === sD.length ? null : (0, UD.jsxs)(UD.Fragment, {
        children: [(0, UD.jsxs)("div", {
          className: JD,
          children: [(0, UD.jsx)(kD.e, {
            name: "triangle-exclamation"
          }), " ", xD(FD)]
        }), (0, UD.jsx)(dD, {
          diagnostics: sD,
          t: xD
        })]
      })
    }
  },
  9471: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => hD,
      e: () => rD
    });
    var kD = FD(66),
      sD = FD(1319),
      UD = FD.n(sD),
      xD = FD(7723),
      dD = FD(1875),
      uD = FD(1788),
      pD = FD(1447),
      zD = FD(9476),
      jD = FD(5924),
      tD = FD(7772),
      eD = FD(7781),
      yD = FD(1349);

    function hD(DD) {
      let {
        busy: JD,
        disabled: FD,
        onFiles: kD,
        footer: sD
      } = DD;
      const {
        t: zD
      } = (0, pD.I)(), {
        getRootProps: jD,
        getInputProps: tD,
        isDragActive: hD,
        open: rD
      } = (0, xD.d)({
        onDrop: kD,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: FD
      });
      return (0, yD.jsxs)("div", {
        ...jD({
          className: UD()("ShaderPackDropZone", {
            ActiveDrag: hD,
            Disabled: FD
          })
        }),
        children: [(0, yD.jsx)("input", {
          ...tD({
            webkitdirectory: "true"
          })
        }), (0, yD.jsxs)("div", {
          className: "ShaderPackDropZoneBody",
          children: [JD && (0, yD.jsx)(dD.c, {}), !JD && (0, yD.jsxs)(yD.Fragment, {
            children: [(0, yD.jsx)("div", {
              className: "ShaderPackDropZoneIcon",
              children: (0, yD.jsx)(uD.e, {
                name: "up-from-bracket"
              })
            }), (0, yD.jsx)("div", {
              className: "ShaderPackDropZoneInstructions",
              children: zD((0, eD.f)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
            }), (0, yD.jsx)(eD.e, {
              disabled: FD,
              openFolderPicker: rD,
              onFiles: kD
            })]
          })]
        }), sD && (0, yD.jsx)("div", {
          className: "ShaderPackDropZoneFooter",
          onDrop: DD => {
            DD.preventDefault()
          },
          children: sD
        })]
      })
    }

    function rD(DD) {
      const {
        t: JD
      } = (0, pD.I)(), [FD, sD] = (0, kD.useState)(!1), [UD, xD] = (0, kD.useState)(null), dD = (0, kD.useRef)(!1);
      return {
        loading: FD,
        error: UD,
        setError: xD,
        onFiles: async function(FD) {
          if (!dD.current) {
            dD.current = !0, sD(!0), xD(null);
            try {
              await DD(await (0, zD.d)(FD))
            } catch (kD) {
              kD instanceof jD.d ? xD((0, tD.f)(JD, kD.translationKey, kD.params)) : (console.error("Failed to load the shader pack", kD), xD(JD("shaderPack:unexpectedError")))
            } finally {
              dD.current = !1, sD(!1)
            }
          }
        }
      }
    }
  },
  7772: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => dD,
      d: () => xD,
      f: () => UD
    });
    var kD = FD(5579);
    const sD = [DD => DD.strict ? "strict" : "nonStrict", DD => DD.program];

    function UD(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const kD = {};
      for (const sD in FD) kD[sD] = `\0${sD}\0`;
      return DD(JD, kD).replace(/\0(\w+)\0/g, ((DD, JD) => FD[JD]))
    }

    function xD(DD) {
      return null === DD.file ? null : DD.line > 0 ? `${DD.file}:${DD.line}` : DD.file
    }

    function dD(DD) {
      const JD = new Map(DD.map((DD => [uD(DD).join("."), DD])));
      if (0 === JD.size) return [];
      const FD = zD([...JD.values()]);
      return 0 === FD[0].length ? [] : FD
    }

    function uD(DD) {
      return sD.map((JD => JD(DD)))
    }
    const pD = sD.map((DD => new Set(kD.e.map(DD)).size));

    function zD(DD) {
      const JD = sD.map((JD => new Set(DD.map(JD)))),
        FD = JD.reduce(((DD, JD) => DD * JD.size), 1),
        kD = JD.every(((DD, JD) => 1 === DD.size || DD.size === pD[JD]));
      if (FD === DD.length && kD) return [sD.filter(((DD, FD) => 1 === JD[FD].size)).map((JD => JD(DD[0])))];
      let UD = null;
      for (let xD = 0; xD < sD.length; xD++) {
        if (1 === JD[xD].size) continue;
        const FD = jD(DD, sD[xD]).flatMap(zD);
        (null === UD || FD.length < UD.length) && (UD = FD)
      }
      return UD
    }

    function jD(DD, JD) {
      const FD = new Map;
      for (const sD of DD) {
        var kD;
        const DD = JD(sD);
        FD.set(DD, [...null !== (kD = FD.get(DD)) && void 0 !== kD ? kD : [], sD])
      }
      return [...FD.values()]
    }
  },
  9526: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => tD
    });
    var kD = FD(66),
      sD = FD(7637),
      UD = FD(1447),
      xD = FD(7630),
      dD = FD(1349);
    const uD = "\ue000",
      pD = "\ue001",
      zD = new RegExp(`([${uD}${pD}])`);

    function jD(DD) {
      let {
        href: JD,
        text: FD
      } = DD;
      return (0, dD.jsx)("a", {
        className: "ShaderPackHelpLink",
        href: JD,
        target: "_blank",
        rel: "noopener noreferrer",
        children: FD
      })
    }

    function tD(DD) {
      let {
        className: JD
      } = DD;
      const {
        t: FD
      } = (0, UD.I)(), tD = FD("shaderPackListing:bloxdhubHelp", {
        site: uD,
        docs: pD
      }).split(zD);
      return (0, dD.jsx)("p", {
        className: JD,
        children: tD.map(((DD, JD) => DD === uD ? (0, dD.jsx)(jD, {
          href: sD.j,
          text: sD.c
        }, JD) : DD === pD ? (0, dD.jsx)(jD, {
          href: xD.e,
          text: FD("shaderPackListing:docsLinkText")
        }, JD) : (0, dD.jsx)(kD.Fragment, {
          children: DD
        }, JD)))
      })
    }
  },
  9462: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      ShaderPackPublishForm: () => SD
    });
    var kD = FD(66),
      sD = FD(7637),
      UD = FD(378),
      xD = FD(5586),
      dD = FD(1788),
      uD = FD(1862),
      pD = FD(2204),
      zD = FD(1385),
      jD = FD(9466),
      tD = FD(9471),
      eD = FD(1927),
      yD = FD(1447),
      hD = FD(9478),
      rD = FD(9502),
      GD = FD(7630),
      BD = FD(9526),
      LD = FD(1349);

    function SD(DD) {
      var JD, FD, jD;
      let {
        existing: SD,
        onPublished: nD
      } = DD;
      const {
        t: qD
      } = (0, yD.I)(), {
        userContext: ID,
        isUserContextUpdating: cD
      } = (0, zD.b)(), [CD, ZD] = (0, kD.useState)(null), [VD, bD] = (0, kD.useState)(0), [TD, iD] = (0, kD.useState)(null !== (JD = null === SD || void 0 === SD ? void 0 : SD.name) && void 0 !== JD ? JD : ""), mD = (0, kD.useRef)(TD), KD = (0, kD.useRef)(""), ED = DD => {
        mD.current = DD, iD(DD)
      }, [YD, MD] = (0, kD.useState)(null !== (FD = null === SD || void 0 === SD ? void 0 : SD.description) && void 0 !== FD ? FD : ""), ND = (0, kD.useRef)(YD), aD = (0, kD.useRef)(""), RD = DD => {
        ND.current = DD, MD(DD)
      }, [HD, oD] = (0, kD.useState)(!1), {
        loading: gD,
        error: vD,
        setError: PD,
        onFiles: lD
      } = (0, tD.e)((async DD => {
        const JD = await (0, hD.loadPageShaderPackCompiler)();
        if (!JD) return void PD(qD("shaderPack:compilerUnavailable"));
        const FD = await (0, rD.l)(JD, DD.files);
        if (ZD({
            pack: DD,
            validation: FD,
            sourceBytes: (0, xD.E)(DD.files)
          }), !SD) {
          var kD;
          if ("" !== mD.current.trim() && mD.current !== KD.current || (KD.current = (0, sD.X)(DD.manifest.name.trim(), sD.G), ED(KD.current)), "" === ND.current.trim() || ND.current === aD.current) aD.current = (0, sD.X)((null !== (kD = DD.manifest.description) && void 0 !== kD ? kD : "").trim(), sD.t), RD(aD.current);
          bD((DD => DD + 1))
        }
      })), OD = !cD && !ID.isLoggedIn() && !UD.e.offlineMode, QD = TD.trim(), XD = QD.length < sD.I, wD = null !== CD && !1 !== (null === (jD = CD.validation) || void 0 === jD ? void 0 : jD.ok) && !gD && !XD && !OD && !cD;
      return (0, LD.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, LD.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: SD ? qD("shaderPackListing:uploadIntro", {
            minutes: String(sD.O / 6e4)
          }) : qD("shaderPackListing:publishIntro")
        }), (0, LD.jsx)(BD.b, {
          className: "ShaderPackPublishIntro"
        }), OD && (0, LD.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: qD("shaderPackListing:publishNeedsLogin")
        }), (0, LD.jsx)(tD.c, {
          busy: gD,
          disabled: gD || HD,
          onFiles: DD => {
            ZD(null), lD(DD)
          }
        }), CD && (0, LD.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, LD.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: CD.pack.manifest.name
          }), (0, LD.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [qD("shaderPackListing:sizeValue", {
              kilobytes: String((0, GD.T)(CD.sourceBytes))
            }), " \xb7", " ", qD("shaderPackListing:filesValue", {
              files: String(CD.pack.files.length)
            })]
          }), (0, LD.jsx)(fD, {
            picked: CD
          })]
        }), !SD && (0, LD.jsxs)(LD.Fragment, {
          children: [(0, LD.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, LD.jsx)("span", {
              children: qD("general:name")
            }), (0, LD.jsx)(pD.b, {
              className: "ShaderPackPublishInput",
              defaultValue: TD,
              maxLength: sD.G,
              onValueChange: ED
            }, VD), CD && XD && (0, LD.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: qD("shaderPackListing:nameTooShort", {
                min: String(sD.I)
              })
            })]
          }), (0, LD.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, LD.jsx)("span", {
              children: qD("general:description")
            }), (0, LD.jsx)(pD.b, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: YD,
              maxLength: sD.t,
              onValueChange: RD,
              useTextarea: !0
            }, VD)]
          })]
        }), vD && (0, LD.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: vD
        }), (0, LD.jsxs)(uD.q, {
          className: "ShaderPackPublishButton",
          disabled: !wD,
          loading: HD,
          onClick: () => {
            !async function() {
              var DD;
              if (!CD) return;
              const {
                name: JD,
                description: FD
              } = null !== SD && void 0 !== SD ? SD : {
                name: QD,
                description: YD.trim()
              }, kD = {
                packId: null !== (DD = null === SD || void 0 === SD ? void 0 : SD.packId) && void 0 !== DD ? DD : null,
                name: JD,
                description: FD,
                apiVersion: CD.pack.manifest.apiVersion,
                files: (0, xD.B)(CD.pack.files),
                keepCircleShadows: !0 === CD.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(kD)).byteLength > 1024 * sD.W) PD(qD("shaderPackListing:publishTooBig", {
                kilobytes: String(sD.W)
              }));
              else {
                oD(!0), PD(null);
                try {
                  nD(await eD.b.publishShaderPack(ID, kD))
                } catch (UD) {
                  console.error("Failed to publish the shader pack", UD), PD((0, GD.C)(UD, qD, "shaderPackListing:publishFailed"))
                } finally {
                  oD(!1)
                }
              }
            }()
          },
          children: [(0, LD.jsx)(dD.e, {
            name: "upload"
          }), " ", qD(SD ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function fD(DD) {
      var JD;
      let {
        picked: FD
      } = DD;
      const {
        t: kD
      } = (0, yD.I)(), {
        validation: sD
      } = FD;
      if (null === sD) return (0, LD.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: kD("shaderPackListing:publishUnchecked")
      });
      if (!sD.ok) {
        const {
          forWarnings: DD,
          errors: JD,
          warnings: FD
        } = (0, rD.d)(sD);
        return (0, LD.jsxs)(LD.Fragment, {
          children: [(0, LD.jsxs)("div", {
            className: "ShaderPackPublishNote Error",
            children: [(0, LD.jsx)(dD.e, {
              name: "triangle-exclamation"
            }), " ", kD(DD ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
          }), (0, LD.jsx)(jD.d, {
            diagnostics: JD,
            more: sD.moreErrors,
            t: kD
          }), (0, LD.jsx)(jD.g, {
            className: "ShaderPackPublishNote Warning",
            label: "shaderPack:notEveryBrowser",
            diagnostics: FD,
            t: kD
          })]
        })
      }
      return (0, LD.jsxs)(LD.Fragment, {
        children: [(0, LD.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, LD.jsx)(dD.e, {
            name: "circle-check"
          }), " ", kD("shaderPackListing:publishReady")]
        }), (0, LD.jsx)(jD.g, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:offInStrict",
          diagnostics: sD.offInStrict,
          t: kD
        }), (0, LD.jsx)(jD.g, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:notEveryBrowser",
          diagnostics: null !== (JD = sD.warnings) && void 0 !== JD ? JD : [],
          t: kD
        })]
      })
    }
  },
  9502: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => zD,
      h: () => eD,
      l: () => jD
    });
    var kD = FD(5564),
      sD = FD(9509),
      UD = FD(9517),
      xD = FD(5606),
      dD = FD(773);
    const uD = 100,
      pD = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function zD(DD) {
      var JD;
      const FD = null !== (JD = DD.warnings) && void 0 !== JD ? JD : [],
        kD = DD.errors.length > 0 && 0 === DD.moreErrors && DD.errors.every((DD => null !== DD.file && pD.some((JD => DD.message.includes(JD))) && FD.some((JD => JD.file === DD.file && JD.line === DD.line))));
      return kD ? {
        forWarnings: kD,
        errors: FD,
        warnings: []
      } : {
        forWarnings: kD,
        errors: DD.errors,
        warnings: FD
      }
    }

    function jD(DD, JD, FD) {
      let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, dD.p)();
      return tD(DD, DD.rY(JD, (0, xD.shaderPackTextures)()), FD, kD)
    }
    async function tD(DD, JD, FD, sD) {
      if (JD.errors.length > 0) return yD(DD, JD.errors, JD);
      const UD = await
      function(DD) {
        return (0, dD.b)(DD, "validate the shader pack")
      }(sD);
      if (!UD) return null;
      if (void 0 !== FD && (0, kD.r)(FD)) return yD(DD, [], JD);
      const xD = await async function(DD) {
        try {
          return await DD.requestDevice()
        } catch (JD) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", JD), null
        }
      }(UD);
      if (!xD) return null;
      let uD = !1;
      xD.lost.then((() => {
        uD = !0
      }));
      try {
        const FD = await Promise.all(JD.validationModules.map((JD => async function(DD, JD, FD) {
          JD.pushErrorScope("validation");
          const kD = JD.createShaderModule({
              code: FD.code
            }),
            sD = JD.popErrorScope(),
            {
              messages: UD
            } = await kD.getCompilationInfo(),
            xD = UD.filter((DD => "error" === DD.type)).map((JD => DD.mapValidationMessage(FD, JD))),
            dD = await sD;
          dD && 0 === xD.length && xD.push({
            file: null,
            line: 0,
            message: dD.message,
            variants: [FD.key]
          });
          return xD
        }(DD, xD, JD))));
        return uD ? null : yD(DD, DD.fY(FD.flat()), JD)
      } catch (pD) {
        return console.error("Couldn't validate the shader pack on WebGPU.", pD), null
      } finally {
        xD.destroy()
      }
    }
    async function eD(DD, JD) {
      var FD, kD;
      let uD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => JD.rY((0, UD.storedShaderPackFiles)(DD), (0, xD.shaderPackTextures)());
      if (!(0, UD.shaderPackNeedsCheck)(DD, JD) || (0, UD.isOtherApiVersion)(DD) || null !== (FD = DD.validation) && void 0 !== FD && FD.failedInGame) return DD;
      const pD = await tD(JD, uD(), (0, sD.shippedPresetOf)(DD), (0, dD.p)());
      if (!pD) return DD;
      const zD = !1 === (null === (kD = DD.validation) || void 0 === kD ? void 0 : kD.ok) && !DD.validation.fromRecheck,
        jD = {
          ...DD,
          validation: zD ? pD : {
            ...pD,
            fromRecheck: !0
          }
        };
      return await (0, UD.replaceShaderPack)(DD, jD, JD) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), jD
    }

    function yD(DD, JD, FD) {
      return {
        headerVersion: (0, UD.pageShaderPackValidationVersion)(DD),
        ok: 0 === JD.length,
        errors: JD.slice(0, uD),
        moreErrors: Math.max(0, JD.length - uD),
        offInStrict: FD.offInStrict,
        warnings: FD.warnings
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);