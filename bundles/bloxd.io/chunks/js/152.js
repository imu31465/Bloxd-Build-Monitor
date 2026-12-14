export const id = 152;
export const ids = [152];
export const modules = {
  7670: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => pY,
      f: () => yY
    });
    var lY = bY(64),
      HY = bY(1900),
      vY = bY(1517),
      qY = bY(105),
      BY = bY(5767),
      VY = bY(1418);

    function yY() {
      return !(0, qY.isMobile)()
    }

    function pY(YY) {
      let {
        disabled: QY,
        openFolderPicker: bY,
        onFiles: qY
      } = YY;
      const {
        t: pY
      } = (0, vY.B)(), ZY = (0, lY.useRef)(null);
      return (0, VY.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, VY.jsx)("input", {
          ref: ZY,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(YY) {
            const QY = Array.from(YY.target.files);
            YY.target.value = "", qY(QY)
          }
        }), yY() && (0, VY.jsx)(HY.e, {
          disabled: QY,
          onClick: bY,
          children: pY("general:chooseFolder")
        }), (0, VY.jsx)(HY.e, {
          disabled: QY,
          onClick: () => {
            (0, BY.e)(ZY.current)
          },
          children: pY("general:chooseZip")
        })]
      })
    }
  },
  9422: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => BY,
      g: () => VY
    });
    var lY = bY(1813),
      HY = bY(7667),
      vY = bY(1418);
    const qY = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function BY(YY) {
      let {
        diagnostics: QY,
        more: bY = 0,
        t: lY
      } = YY;
      return (0, vY.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [QY.map(((YY, QY) => {
          const bY = (0, HY.e)(YY),
            BY = function(YY, QY) {
              const bY = (0, HY.d)(null !== YY && void 0 !== YY ? YY : []);
              if (0 === bY.length) return null;
              return bY.map((YY => YY.map((YY => QY(qY[YY]))).join(", "))).join("; ")
            }(YY.variants, lY);
          return (0, vY.jsxs)("li", {
            children: [bY && (0, vY.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: bY
            }), YY.message, BY && (0, vY.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: lY("shaderPack:onlyIn", {
                variants: BY
              })
            })]
          }, QY)
        })), bY > 0 && (0, vY.jsx)("li", {
          children: lY("shaderPack:moreErrors", {
            count: String(bY)
          })
        })]
      })
    }

    function VY(YY) {
      let {
        className: QY,
        label: bY,
        diagnostics: HY,
        t: qY
      } = YY;
      return 0 === HY.length ? null : (0, vY.jsxs)(vY.Fragment, {
        children: [(0, vY.jsxs)("div", {
          className: QY,
          children: [(0, vY.jsx)(lY.e, {
            name: "triangle-exclamation"
          }), " ", qY(bY)]
        }), (0, vY.jsx)(BY, {
          diagnostics: HY,
          t: qY
        })]
      })
    }
  },
  9424: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => FY,
      f: () => xY
    });
    var lY = bY(64),
      HY = bY(1391),
      vY = bY.n(HY),
      qY = bY(7630),
      BY = bY(1914),
      VY = bY(1813),
      yY = bY(1517),
      pY = bY(9426),
      ZY = bY(5811),
      fY = bY(7667),
      CY = bY(7670),
      oY = bY(1418);

    function FY(YY) {
      let {
        busy: QY,
        disabled: bY,
        onFiles: lY
      } = YY;
      const {
        t: HY
      } = (0, yY.B)(), {
        getRootProps: pY,
        getInputProps: ZY,
        isDragActive: fY,
        open: FY
      } = (0, qY.e)({
        onDrop: lY,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: bY
      });
      return (0, oY.jsxs)("div", {
        ...pY({
          className: vY()("ShaderPackDropZone", {
            ActiveDrag: fY,
            Disabled: bY
          })
        }),
        children: [(0, oY.jsx)("input", {
          ...ZY({
            webkitdirectory: "true"
          })
        }), QY && (0, oY.jsx)(BY.d, {}), !QY && (0, oY.jsxs)(oY.Fragment, {
          children: [(0, oY.jsx)("div", {
            className: "ShaderPackDropZoneIcon",
            children: (0, oY.jsx)(VY.e, {
              name: "up-from-bracket"
            })
          }), (0, oY.jsx)("div", {
            className: "ShaderPackDropZoneInstructions",
            children: HY((0, CY.f)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
          }), (0, oY.jsx)(CY.d, {
            disabled: bY,
            openFolderPicker: FY,
            onFiles: lY
          })]
        })]
      })
    }

    function xY(YY) {
      const {
        t: QY
      } = (0, yY.B)(), [bY, HY] = (0, lY.useState)(!1), [vY, qY] = (0, lY.useState)(null), BY = (0, lY.useRef)(!1);
      return {
        loading: bY,
        error: vY,
        setError: qY,
        onFiles: async function(bY) {
          if (!BY.current) {
            BY.current = !0, HY(!0), qY(null);
            try {
              await YY(await (0, pY.d)(bY))
            } catch (lY) {
              lY instanceof ZY.e ? qY((0, fY.h)(QY, lY.translationKey, lY.params)) : (console.error("Failed to load the shader pack", lY), qY(QY("shaderPack:unexpectedError")))
            } finally {
              BY.current = !1, HY(!1)
            }
          }
        }
      }
    }
  },
  7667: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => BY,
      e: () => qY,
      h: () => vY
    });
    var lY = bY(5517);
    const HY = [YY => YY.strict ? "strict" : "nonStrict", YY => YY.program];

    function vY(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const lY = {};
      for (const HY in bY) lY[HY] = `\0${HY}\0`;
      return YY(QY, lY).replace(/\0(\w+)\0/g, ((YY, QY) => bY[QY]))
    }

    function qY(YY) {
      return null === YY.file ? null : YY.line > 0 ? `${YY.file}:${YY.line}` : YY.file
    }

    function BY(YY) {
      const QY = new Map(YY.map((YY => [VY(YY).join("."), YY])));
      if (0 === QY.size) return [];
      const bY = pY([...QY.values()]);
      return 0 === bY[0].length ? [] : bY
    }

    function VY(YY) {
      return HY.map((QY => QY(YY)))
    }
    const yY = HY.map((YY => new Set(lY.g.map(YY)).size));

    function pY(YY) {
      const QY = HY.map((QY => new Set(YY.map(QY)))),
        bY = QY.reduce(((YY, QY) => YY * QY.size), 1),
        lY = QY.every(((YY, QY) => 1 === YY.size || YY.size === yY[QY]));
      if (bY === YY.length && lY) return [HY.filter(((YY, bY) => 1 === QY[bY].size)).map((QY => QY(YY[0])))];
      let vY = null;
      for (let qY = 0; qY < HY.length; qY++) {
        if (1 === QY[qY].size) continue;
        const bY = ZY(YY, HY[qY]).flatMap(pY);
        (null === vY || bY.length < vY.length) && (vY = bY)
      }
      return vY
    }

    function ZY(YY, QY) {
      const bY = new Map;
      for (const HY of YY) {
        var lY;
        const YY = QY(HY);
        bY.set(YY, [...null !== (lY = bY.get(YY)) && void 0 !== lY ? lY : [], HY])
      }
      return [...bY.values()]
    }
  },
  9419: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      ShaderPackPublishForm: () => GY
    });
    var lY = bY(64),
      HY = bY(9387),
      vY = bY(403),
      qY = bY(5525),
      BY = bY(1813),
      VY = bY(1900),
      yY = bY(2213),
      pY = bY(1440),
      ZY = bY(9422),
      fY = bY(9424),
      CY = bY(1956),
      oY = bY(1517),
      FY = bY(2229),
      xY = bY(9432),
      KY = bY(9456),
      eY = bY(9379),
      DY = bY(1418);

    function GY(YY) {
      var QY, bY, ZY;
      let {
        existing: FY,
        onPublished: GY
      } = YY;
      const {
        t: mY
      } = (0, oY.B)(), {
        userContext: PY,
        isUserContextUpdating: rY
      } = (0, pY.c)(), [jY, cY] = (0, lY.useState)(null), [hY, wY] = (0, lY.useState)(0), [dY, gY] = (0, lY.useState)(null !== (QY = null === FY || void 0 === FY ? void 0 : FY.name) && void 0 !== QY ? QY : ""), zY = (0, lY.useRef)(dY), iY = (0, lY.useRef)(""), uY = YY => {
        zY.current = YY, gY(YY)
      }, [OY, WY] = (0, lY.useState)(null !== (bY = null === FY || void 0 === FY ? void 0 : FY.description) && void 0 !== bY ? bY : ""), tY = (0, lY.useRef)(OY), EY = (0, lY.useRef)(""), UY = YY => {
        tY.current = YY, WY(YY)
      }, [NY, IY] = (0, lY.useState)(!1), {
        loading: sY,
        error: nY,
        setError: MY,
        onFiles: aY
      } = (0, fY.f)((async YY => {
        const QY = await (0, xY.loadPageShaderPackCompiler)();
        if (!QY) return void MY(mY("shaderPack:compilerUnavailable"));
        const bY = await (0, KY.j)(QY, YY.files);
        if (cY({
            pack: YY,
            validation: bY,
            sourceBytes: (0, qY.w)(YY.files)
          }), !FY) {
          var lY;
          if ("" !== zY.current.trim() && zY.current !== iY.current || (iY.current = (0, HY.X)(YY.manifest.name.trim(), HY.F), uY(iY.current)), "" === tY.current.trim() || tY.current === EY.current) EY.current = (0, HY.X)((null !== (lY = YY.manifest.description) && void 0 !== lY ? lY : "").trim(), HY.s), UY(EY.current);
          wY((YY => YY + 1))
        }
      })), XY = !rY && !PY.isLoggedIn() && !vY.e.offlineMode, TY = dY.trim(), RY = TY.length < HY.H, SY = null !== jY && !1 !== (null === (ZY = jY.validation) || void 0 === ZY ? void 0 : ZY.ok) && !sY && !RY && !XY && !rY;
      return (0, DY.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, DY.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: FY ? mY("shaderPackListing:uploadIntro", {
            minutes: String(HY.M / 6e4)
          }) : mY("shaderPackListing:publishIntro")
        }), (0, DY.jsx)(LY, {}), XY && (0, DY.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: mY("shaderPackListing:publishNeedsLogin")
        }), (0, DY.jsx)(fY.e, {
          busy: sY,
          disabled: sY || NY,
          onFiles: YY => {
            cY(null), aY(YY)
          }
        }), jY && (0, DY.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, DY.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: jY.pack.manifest.name
          }), (0, DY.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [mY("shaderPackListing:sizeValue", {
              kilobytes: String((0, eY.M)(jY.sourceBytes))
            }), " \xb7", " ", mY("shaderPackListing:filesValue", {
              files: String(jY.pack.files.length)
            })]
          }), (0, DY.jsx)(AY, {
            picked: jY
          })]
        }), !FY && (0, DY.jsxs)(DY.Fragment, {
          children: [(0, DY.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, DY.jsx)("span", {
              children: mY("general:name")
            }), (0, DY.jsx)(yY.b, {
              className: "ShaderPackPublishInput",
              defaultValue: dY,
              maxLength: HY.F,
              onValueChange: uY
            }, hY), jY && RY && (0, DY.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: mY("shaderPackListing:nameTooShort", {
                min: String(HY.H)
              })
            })]
          }), (0, DY.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, DY.jsx)("span", {
              children: mY("general:description")
            }), (0, DY.jsx)(yY.b, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: OY,
              maxLength: HY.s,
              onValueChange: UY,
              useTextarea: !0
            }, hY)]
          })]
        }), nY && (0, DY.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: nY
        }), (0, DY.jsxs)(VY.n, {
          className: "ShaderPackPublishButton",
          disabled: !SY,
          loading: NY,
          onClick: () => {
            !async function() {
              var YY;
              if (!jY) return;
              const {
                name: QY,
                description: bY
              } = null !== FY && void 0 !== FY ? FY : {
                name: TY,
                description: OY.trim()
              }, lY = {
                packId: null !== (YY = null === FY || void 0 === FY ? void 0 : FY.packId) && void 0 !== YY ? YY : null,
                name: QY,
                description: bY,
                apiVersion: jY.pack.manifest.apiVersion,
                files: (0, qY.v)(jY.pack.files),
                keepCircleShadows: !0 === jY.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(lY)).byteLength > 1024 * HY.V) MY(mY("shaderPackListing:publishTooBig", {
                kilobytes: String(HY.V)
              }));
              else {
                IY(!0), MY(null);
                try {
                  GY(await CY.c.publishShaderPack(PY, lY))
                } catch (vY) {
                  console.error("Failed to publish the shader pack", vY), MY((0, eY.v)(vY, mY, "shaderPackListing:publishFailed"))
                } finally {
                  IY(!1)
                }
              }
            }()
          },
          children: [(0, DY.jsx)(BY.e, {
            name: "upload"
          }), " ", mY(FY ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function AY(YY) {
      var QY;
      let {
        picked: bY
      } = YY;
      const {
        t: lY
      } = (0, oY.B)(), {
        validation: HY
      } = bY;
      if (null === HY) return (0, DY.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: lY("shaderPackListing:publishUnchecked")
      });
      if (!HY.ok) {
        const {
          forWarnings: YY,
          errors: QY,
          warnings: bY
        } = (0, KY.d)(HY);
        return (0, DY.jsxs)(DY.Fragment, {
          children: [(0, DY.jsxs)("div", {
            className: "ShaderPackPublishNote Error",
            children: [(0, DY.jsx)(BY.e, {
              name: "triangle-exclamation"
            }), " ", lY(YY ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
          }), (0, DY.jsx)(ZY.e, {
            diagnostics: QY,
            more: HY.moreErrors,
            t: lY
          }), (0, DY.jsx)(ZY.g, {
            className: "ShaderPackPublishNote Warning",
            label: "shaderPack:notEveryBrowser",
            diagnostics: bY,
            t: lY
          })]
        })
      }
      return (0, DY.jsxs)(DY.Fragment, {
        children: [(0, DY.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, DY.jsx)(BY.e, {
            name: "circle-check"
          }), " ", lY("shaderPackListing:publishReady")]
        }), (0, DY.jsx)(ZY.g, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:offInStrict",
          diagnostics: HY.offInStrict,
          t: lY
        }), (0, DY.jsx)(ZY.g, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:notEveryBrowser",
          diagnostics: null !== (QY = HY.warnings) && void 0 !== QY ? QY : [],
          t: lY
        })]
      })
    }

    function LY() {
      const {
        t: YY
      } = (0, oY.B)(), [QY, bY] = (0, FY.e)(YY, "shaderPackListing:bloxdhubHelp", "site");
      return (0, DY.jsxs)("p", {
        className: "ShaderPackPublishIntro",
        children: [QY, (0, DY.jsx)("a", {
          className: "ShaderPackPublishLink",
          href: HY.f,
          target: "_blank",
          rel: "noopener noreferrer",
          children: HY.b
        }), bY]
      })
    }
  },
  9456: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => pY,
      f: () => CY,
      j: () => ZY
    });
    var lY = bY(5481),
      HY = bY(9465),
      vY = bY(9471),
      qY = bY(5552),
      BY = bY(789);
    const VY = 100,
      yY = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function pY(YY) {
      var QY;
      const bY = null !== (QY = YY.warnings) && void 0 !== QY ? QY : [],
        lY = YY.errors.length > 0 && 0 === YY.moreErrors && YY.errors.every((YY => null !== YY.file && yY.some((QY => YY.message.includes(QY))) && bY.some((QY => QY.file === YY.file && QY.line === YY.line))));
      return lY ? {
        forWarnings: lY,
        errors: bY,
        warnings: []
      } : {
        forWarnings: lY,
        errors: YY.errors,
        warnings: bY
      }
    }

    function ZY(YY, QY, bY) {
      let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, BY.w)();
      return fY(YY, YY.rM(QY, (0, qY.shaderPackTextures)()), bY, lY)
    }
    async function fY(YY, QY, bY, HY) {
      if (QY.errors.length > 0) return oY(YY, QY.errors, QY);
      const vY = await
      function(YY) {
        return (0, BY.d)(YY, "validate the shader pack")
      }(HY);
      if (!vY) return null;
      if (void 0 !== bY && (0, lY.n)(bY)) return oY(YY, [], QY);
      const qY = await async function(YY) {
        try {
          return await YY.requestDevice()
        } catch (QY) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", QY), null
        }
      }(vY);
      if (!qY) return null;
      let VY = !1;
      qY.lost.then((() => {
        VY = !0
      }));
      try {
        const bY = await Promise.all(QY.validationModules.map((QY => async function(YY, QY, bY) {
          QY.pushErrorScope("validation");
          const lY = QY.createShaderModule({
              code: bY.code
            }),
            HY = QY.popErrorScope(),
            {
              messages: vY
            } = await lY.getCompilationInfo(),
            qY = vY.filter((YY => "error" === YY.type)).map((QY => YY.mapValidationMessage(bY, QY))),
            BY = await HY;
          BY && 0 === qY.length && qY.push({
            file: null,
            line: 0,
            message: BY.message,
            variants: [bY.key]
          });
          return qY
        }(YY, qY, QY))));
        return VY ? null : oY(YY, YY.gM(bY.flat()), QY)
      } catch (yY) {
        return console.error("Couldn't validate the shader pack on WebGPU.", yY), null
      } finally {
        qY.destroy()
      }
    }
    async function CY(YY, QY) {
      var bY, lY;
      let VY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => QY.rM((0, vY.storedShaderPackFiles)(YY), (0, qY.shaderPackTextures)());
      if (!(0, vY.shaderPackNeedsCheck)(YY, QY) || (0, vY.isOtherApiVersion)(YY) || null !== (bY = YY.validation) && void 0 !== bY && bY.failedInGame) return YY;
      const yY = await fY(QY, VY(), (0, HY.shippedPresetOf)(YY), (0, BY.w)());
      if (!yY) return YY;
      const pY = !1 === (null === (lY = YY.validation) || void 0 === lY ? void 0 : lY.ok) && !YY.validation.fromRecheck,
        ZY = {
          ...YY,
          validation: pY ? yY : {
            ...yY,
            fromRecheck: !0
          }
        };
      return await (0, vY.replaceShaderPack)(YY, ZY, QY) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), ZY
    }

    function oY(YY, QY, bY) {
      return {
        headerVersion: (0, vY.pageShaderPackValidationVersion)(YY),
        ok: 0 === QY.length,
        errors: QY.slice(0, VY),
        moreErrors: Math.max(0, QY.length - VY),
        offInStrict: bY.offInStrict,
        warnings: bY.warnings
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);