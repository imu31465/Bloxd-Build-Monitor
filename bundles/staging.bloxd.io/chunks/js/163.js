export const id = 163;
export const ids = [163];
export const modules = {
  8083: (II, JI, iI) => {
    iI.d(JI, {
      c: () => uI,
      e: () => MI
    });
    var pI = iI(66),
      rI = iI(2008),
      mI = iI(1566),
      EI = iI(114),
      gI = iI(6138),
      wI = iI(1453);

    function MI() {
      return !(0, EI.isMobile)()
    }

    function uI(II) {
      let {
        disabled: JI,
        openFolderPicker: iI,
        onFiles: EI
      } = II;
      const {
        t: uI
      } = (0, mI.D)(), xI = (0, pI.useRef)(null);
      return (0, wI.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, wI.jsx)("input", {
          ref: xI,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(II) {
            const JI = Array.from(II.target.files);
            II.target.value = "", EI(JI)
          }
        }), MI() && (0, wI.jsx)(rI.g, {
          disabled: JI,
          onClick: iI,
          children: uI("general:chooseFolder")
        }), (0, wI.jsx)(rI.g, {
          disabled: JI,
          onClick: () => {
            (0, gI.f)(xI.current)
          },
          children: uI("general:chooseZip")
        })]
      })
    }
  },
  9848: (II, JI, iI) => {
    iI.d(JI, {
      d: () => gI,
      f: () => wI
    });
    var pI = iI(1908),
      rI = iI(8077),
      mI = iI(1453);
    const EI = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function gI(II) {
      let {
        diagnostics: JI,
        more: iI = 0,
        t: pI
      } = II;
      return (0, mI.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [JI.map(((II, JI) => {
          const iI = (0, rI.g)(II),
            gI = function(II, JI) {
              const iI = (0, rI.c)(null !== II && void 0 !== II ? II : []);
              if (0 === iI.length) return null;
              return iI.map((II => II.map((II => JI(EI[II]))).join(", "))).join("; ")
            }(II.variants, pI);
          return (0, mI.jsxs)("li", {
            children: [iI && (0, mI.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: iI
            }), II.message, gI && (0, mI.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: pI("shaderPack:onlyIn", {
                variants: gI
              })
            })]
          }, JI)
        })), iI > 0 && (0, mI.jsx)("li", {
          children: pI("shaderPack:moreErrors", {
            count: String(iI)
          })
        })]
      })
    }

    function wI(II) {
      let {
        className: JI,
        label: iI,
        diagnostics: rI,
        t: EI
      } = II;
      return 0 === rI.length ? null : (0, mI.jsxs)(mI.Fragment, {
        children: [(0, mI.jsxs)("div", {
          className: JI,
          children: [(0, mI.jsx)(pI.d, {
            name: "triangle-exclamation"
          }), " ", EI(iI)]
        }), (0, mI.jsx)(gI, {
          diagnostics: rI,
          t: EI
        })]
      })
    }
  },
  9853: (II, JI, iI) => {
    iI.d(JI, {
      d: () => DI,
      f: () => LI
    });
    var pI = iI(66),
      rI = iI(1427),
      mI = iI.n(rI),
      EI = iI(8028),
      gI = iI(2021),
      wI = iI(1908),
      MI = iI(1566),
      uI = iI(9857),
      xI = iI(6187),
      kI = iI(8077),
      eI = iI(8083),
      PI = iI(1453);

    function DI(II) {
      let {
        busy: JI,
        disabled: iI,
        onFiles: pI,
        footer: rI
      } = II;
      const {
        t: uI
      } = (0, MI.D)(), {
        getRootProps: xI,
        getInputProps: kI,
        isDragActive: DI,
        open: LI
      } = (0, EI.d)({
        onDrop: pI,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: iI
      });
      return (0, PI.jsxs)("div", {
        ...xI({
          className: mI()("ShaderPackDropZone", {
            ActiveDrag: DI,
            Disabled: iI
          })
        }),
        children: [(0, PI.jsx)("input", {
          ...kI({
            webkitdirectory: "true"
          })
        }), (0, PI.jsxs)("div", {
          className: "ShaderPackDropZoneBody",
          children: [JI && (0, PI.jsx)(gI.d, {}), !JI && (0, PI.jsxs)(PI.Fragment, {
            children: [(0, PI.jsx)("div", {
              className: "ShaderPackDropZoneIcon",
              children: (0, PI.jsx)(wI.d, {
                name: "up-from-bracket"
              })
            }), (0, PI.jsx)("div", {
              className: "ShaderPackDropZoneInstructions",
              children: uI((0, eI.e)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
            }), (0, PI.jsx)(eI.c, {
              disabled: iI,
              openFolderPicker: LI,
              onFiles: pI
            })]
          })]
        }), rI && (0, PI.jsx)("div", {
          className: "ShaderPackDropZoneFooter",
          onDrop: II => {
            II.preventDefault()
          },
          children: rI
        })]
      })
    }

    function LI(II) {
      const {
        t: JI
      } = (0, MI.D)(), [iI, rI] = (0, pI.useState)(!1), [mI, EI] = (0, pI.useState)(null), gI = (0, pI.useRef)(!1);
      return {
        loading: iI,
        error: mI,
        setError: EI,
        onFiles: async function(iI) {
          if (!gI.current) {
            gI.current = !0, rI(!0), EI(null);
            try {
              await II(await (0, uI.c)(iI))
            } catch (pI) {
              pI instanceof xI.e ? EI((0, kI.j)(JI, pI.translationKey, pI.params)) : (console.error("Failed to load the shader pack", pI), EI(JI("shaderPack:unexpectedError")))
            } finally {
              gI.current = !1, rI(!1)
            }
          }
        }
      }
    }
  },
  8077: (II, JI, iI) => {
    iI.d(JI, {
      c: () => gI,
      g: () => EI,
      j: () => mI
    });
    var pI = iI(5837);
    const rI = [II => II.strict ? "strict" : "nonStrict", II => II.program];

    function mI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const pI = {};
      for (const rI in iI) pI[rI] = `\0${rI}\0`;
      return II(JI, pI).replace(/\0(\w+)\0/g, ((II, JI) => iI[JI]))
    }

    function EI(II) {
      return null === II.file ? null : II.line > 0 ? `${II.file}:${II.line}` : II.file
    }

    function gI(II) {
      const JI = new Map(II.map((II => [wI(II).join("."), II])));
      if (0 === JI.size) return [];
      const iI = uI([...JI.values()]);
      return 0 === iI[0].length ? [] : iI
    }

    function wI(II) {
      return rI.map((JI => JI(II)))
    }
    const MI = rI.map((II => new Set(pI.g.map(II)).size));

    function uI(II) {
      const JI = rI.map((JI => new Set(II.map(JI)))),
        iI = JI.reduce(((II, JI) => II * JI.size), 1),
        pI = JI.every(((II, JI) => 1 === II.size || II.size === MI[JI]));
      if (iI === II.length && pI) return [rI.filter(((II, iI) => 1 === JI[iI].size)).map((JI => JI(II[0])))];
      let mI = null;
      for (let EI = 0; EI < rI.length; EI++) {
        if (1 === JI[EI].size) continue;
        const iI = xI(II, rI[EI]).flatMap(uI);
        (null === mI || iI.length < mI.length) && (mI = iI)
      }
      return mI
    }

    function xI(II, JI) {
      const iI = new Map;
      for (const rI of II) {
        var pI;
        const II = JI(rI);
        iI.set(II, [...null !== (pI = iI.get(II)) && void 0 !== pI ? pI : [], rI])
      }
      return [...iI.values()]
    }
  },
  9902: (II, JI, iI) => {
    iI.d(JI, {
      c: () => kI
    });
    var pI = iI(66),
      rI = iI(7943),
      mI = iI(1566),
      EI = iI(7938),
      gI = iI(1453);
    const wI = "\ue000",
      MI = "\ue001",
      uI = new RegExp(`([${wI}${MI}])`);

    function xI(II) {
      let {
        href: JI,
        text: iI
      } = II;
      return (0, gI.jsx)("a", {
        className: "ShaderPackHelpLink",
        href: JI,
        target: "_blank",
        rel: "noopener noreferrer",
        children: iI
      })
    }

    function kI(II) {
      let {
        className: JI
      } = II;
      const {
        t: iI
      } = (0, mI.D)(), kI = iI("shaderPackListing:bloxdhubHelp", {
        site: wI,
        docs: MI
      }).split(uI);
      return (0, gI.jsx)("p", {
        className: JI,
        children: kI.map(((II, JI) => II === wI ? (0, gI.jsx)(xI, {
          href: rI.f,
          text: rI.c
        }, JI) : II === MI ? (0, gI.jsx)(xI, {
          href: EI.c,
          text: iI("shaderPackListing:docsLinkText")
        }, JI) : (0, gI.jsx)(pI.Fragment, {
          children: II
        }, JI)))
      })
    }
  },
  9841: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      ShaderPackPublishForm: () => hI
    });
    var pI = iI(66),
      rI = iI(7943),
      mI = iI(411),
      EI = iI(5841),
      gI = iI(1908),
      wI = iI(2008),
      MI = iI(2346),
      uI = iI(1481),
      xI = iI(9848),
      kI = iI(9853),
      eI = iI(2066),
      PI = iI(1566),
      DI = iI(9864),
      LI = iI(9885),
      XI = iI(7938),
      HI = iI(9902),
      qI = iI(1453);

    function hI(II) {
      var JI, iI, xI;
      let {
        existing: hI,
        onPublished: KI
      } = II;
      const {
        t: yI
      } = (0, PI.D)(), {
        userContext: cI,
        isUserContextUpdating: nI
      } = (0, uI.b)(), [CI, FI] = (0, pI.useState)(null), [NI, AI] = (0, pI.useState)(0), [VI, bI] = (0, pI.useState)(null !== (JI = null === hI || void 0 === hI ? void 0 : hI.name) && void 0 !== JI ? JI : ""), WI = (0, pI.useRef)(VI), GI = (0, pI.useRef)(""), jI = II => {
        WI.current = II, bI(II)
      }, [oI, fI] = (0, pI.useState)(null !== (iI = null === hI || void 0 === hI ? void 0 : hI.description) && void 0 !== iI ? iI : ""), sI = (0, pI.useRef)(oI), tI = (0, pI.useRef)(""), SI = II => {
        sI.current = II, fI(II)
      }, [TI, dI] = (0, pI.useState)(!1), {
        loading: aI,
        error: OI,
        setError: YI,
        onFiles: RI
      } = (0, kI.f)((async II => {
        const JI = await (0, DI.loadPageShaderPackCompiler)();
        if (!JI) return void YI(yI("shaderPack:compilerUnavailable"));
        const iI = await (0, LI.i)(JI, II.files);
        if (FI({
            pack: II,
            validation: iI,
            sourceBytes: (0, EI.x)(II.files)
          }), !hI) {
          var pI;
          if ("" !== WI.current.trim() && WI.current !== GI.current || (GI.current = (0, rI.S)(II.manifest.name.trim(), rI.C), jI(GI.current)), "" === sI.current.trim() || sI.current === tI.current) tI.current = (0, rI.S)((null !== (pI = II.manifest.description) && void 0 !== pI ? pI : "").trim(), rI.q), SI(tI.current);
          AI((II => II + 1))
        }
      })), QI = !nI && !cI.isLoggedIn() && !mI.c.offlineMode, UI = VI.trim(), lI = UI.length < rI.E, vI = null !== CI && !1 !== (null === (xI = CI.validation) || void 0 === xI ? void 0 : xI.ok) && !aI && !lI && !QI && !nI;
      return (0, qI.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, qI.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: hI ? yI("shaderPackListing:uploadIntro", {
            minutes: String(rI.H / 6e4)
          }) : yI("shaderPackListing:publishIntro")
        }), (0, qI.jsx)(HI.c, {
          className: "ShaderPackPublishIntro"
        }), QI && (0, qI.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: yI("shaderPackListing:publishNeedsLogin")
        }), (0, qI.jsx)(kI.d, {
          busy: aI,
          disabled: aI || TI,
          onFiles: II => {
            FI(null), RI(II)
          }
        }), CI && (0, qI.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, qI.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: CI.pack.manifest.name
          }), (0, qI.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [yI("shaderPackListing:sizeValue", {
              kilobytes: String((0, XI.T)(CI.sourceBytes))
            }), " \xb7", " ", yI("shaderPackListing:filesValue", {
              files: String(CI.pack.files.length)
            })]
          }), (0, qI.jsx)(ZI, {
            picked: CI
          })]
        }), !hI && (0, qI.jsxs)(qI.Fragment, {
          children: [(0, qI.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, qI.jsx)("span", {
              children: yI("general:name")
            }), (0, qI.jsx)(MI.e, {
              className: "ShaderPackPublishInput",
              defaultValue: VI,
              maxLength: rI.C,
              onValueChange: jI
            }, NI), CI && lI && (0, qI.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: yI("shaderPackListing:nameTooShort", {
                min: String(rI.E)
              })
            })]
          }), (0, qI.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, qI.jsx)("span", {
              children: yI("general:description")
            }), (0, qI.jsx)(MI.e, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: oI,
              maxLength: rI.q,
              onValueChange: SI,
              useTextarea: !0
            }, NI)]
          })]
        }), OI && (0, qI.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: OI
        }), (0, qI.jsxs)(wI.p, {
          className: "ShaderPackPublishButton",
          disabled: !vI,
          loading: TI,
          onClick: () => {
            !async function() {
              var II;
              if (!CI) return;
              const {
                name: JI,
                description: iI
              } = null !== hI && void 0 !== hI ? hI : {
                name: UI,
                description: oI.trim()
              }, pI = {
                packId: null !== (II = null === hI || void 0 === hI ? void 0 : hI.packId) && void 0 !== II ? II : null,
                name: JI,
                description: iI,
                apiVersion: CI.pack.manifest.apiVersion,
                files: (0, EI.t)(CI.pack.files),
                keepCircleShadows: !0 === CI.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(pI)).byteLength > 1024 * rI.P) YI(yI("shaderPackListing:publishTooBig", {
                kilobytes: String(rI.P)
              }));
              else {
                dI(!0), YI(null);
                try {
                  KI(await eI.e.publishShaderPack(cI, pI))
                } catch (mI) {
                  console.error("Failed to publish the shader pack", mI), YI((0, XI.B)(mI, yI, "shaderPackListing:publishFailed"))
                } finally {
                  dI(!1)
                }
              }
            }()
          },
          children: [(0, qI.jsx)(gI.d, {
            name: "upload"
          }), " ", yI(hI ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function ZI(II) {
      var JI;
      let {
        picked: iI
      } = II;
      const {
        t: pI
      } = (0, PI.D)(), {
        validation: rI
      } = iI;
      if (null === rI) return (0, qI.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: pI("shaderPackListing:publishUnchecked")
      });
      if (!rI.ok) {
        const {
          forWarnings: II,
          errors: JI,
          warnings: iI
        } = (0, LI.e)(rI);
        return (0, qI.jsxs)(qI.Fragment, {
          children: [(0, qI.jsxs)("div", {
            className: "ShaderPackPublishNote Error",
            children: [(0, qI.jsx)(gI.d, {
              name: "triangle-exclamation"
            }), " ", pI(II ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
          }), (0, qI.jsx)(xI.d, {
            diagnostics: JI,
            more: rI.moreErrors,
            t: pI
          }), (0, qI.jsx)(xI.f, {
            className: "ShaderPackPublishNote Warning",
            label: "shaderPack:notEveryBrowser",
            diagnostics: iI,
            t: pI
          })]
        })
      }
      return (0, qI.jsxs)(qI.Fragment, {
        children: [(0, qI.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, qI.jsx)(gI.d, {
            name: "circle-check"
          }), " ", pI("shaderPackListing:publishReady")]
        }), (0, qI.jsx)(xI.f, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:offInStrict",
          diagnostics: rI.offInStrict,
          t: pI
        }), (0, qI.jsx)(xI.f, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:notEveryBrowser",
          diagnostics: null !== (JI = rI.warnings) && void 0 !== JI ? JI : [],
          t: pI
        })]
      })
    }
  },
  9885: (II, JI, iI) => {
    iI.d(JI, {
      e: () => uI,
      f: () => eI,
      i: () => xI
    });
    var pI = iI(5809),
      rI = iI(9891),
      mI = iI(9895),
      EI = iI(5858),
      gI = iI(828);
    const wI = 100,
      MI = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function uI(II) {
      var JI;
      const iI = null !== (JI = II.warnings) && void 0 !== JI ? JI : [],
        pI = II.errors.length > 0 && 0 === II.moreErrors && II.errors.every((II => null !== II.file && MI.some((JI => II.message.includes(JI))) && iI.some((JI => JI.file === II.file && JI.line === II.line))));
      return pI ? {
        forWarnings: pI,
        errors: iI,
        warnings: []
      } : {
        forWarnings: pI,
        errors: II.errors,
        warnings: iI
      }
    }

    function xI(II, JI, iI) {
      let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, gI.y)();
      return kI(II, II.mG(JI, (0, EI.shaderPackTextures)()), iI, pI)
    }
    async function kI(II, JI, iI, rI) {
      if (JI.errors.length > 0) return PI(II, JI.errors, JI);
      const mI = await
      function(II) {
        return (0, gI.b)(II, "validate the shader pack")
      }(rI);
      if (!mI) return null;
      if (void 0 !== iI && (0, pI.n)(iI)) return PI(II, [], JI);
      const EI = await async function(II) {
        try {
          return await II.requestDevice()
        } catch (JI) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", JI), null
        }
      }(mI);
      if (!EI) return null;
      let wI = !1;
      EI.lost.then((() => {
        wI = !0
      }));
      try {
        const iI = await Promise.all(JI.validationModules.map((JI => async function(II, JI, iI) {
          JI.pushErrorScope("validation");
          const pI = JI.createShaderModule({
              code: iI.code
            }),
            rI = JI.popErrorScope(),
            {
              messages: mI
            } = await pI.getCompilationInfo(),
            EI = mI.filter((II => "error" === II.type)).map((JI => II.mapValidationMessage(iI, JI))),
            gI = await rI;
          gI && 0 === EI.length && EI.push({
            file: null,
            line: 0,
            message: gI.message,
            variants: [iI.key]
          });
          return EI
        }(II, EI, JI))));
        return wI ? null : PI(II, II.wG(iI.flat()), JI)
      } catch (MI) {
        return console.error("Couldn't validate the shader pack on WebGPU.", MI), null
      } finally {
        EI.destroy()
      }
    }
    async function eI(II, JI) {
      var iI, pI;
      let wI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => JI.mG((0, mI.storedShaderPackFiles)(II), (0, EI.shaderPackTextures)());
      if (!(0, mI.shaderPackNeedsCheck)(II, JI) || (0, mI.isOtherApiVersion)(II) || null !== (iI = II.validation) && void 0 !== iI && iI.failedInGame) return II;
      const MI = await kI(JI, wI(), (0, rI.shippedPresetOf)(II), (0, gI.y)());
      if (!MI) return II;
      const uI = !1 === (null === (pI = II.validation) || void 0 === pI ? void 0 : pI.ok) && !II.validation.fromRecheck,
        xI = {
          ...II,
          validation: uI ? MI : {
            ...MI,
            fromRecheck: !0
          }
        };
      return await (0, mI.replaceShaderPack)(II, xI, JI) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), xI
    }

    function PI(II, JI, iI) {
      return {
        headerVersion: (0, mI.pageShaderPackValidationVersion)(II),
        ok: 0 === JI.length,
        errors: JI.slice(0, wI),
        moreErrors: Math.max(0, JI.length - wI),
        offInStrict: iI.offInStrict,
        warnings: iI.warnings
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);