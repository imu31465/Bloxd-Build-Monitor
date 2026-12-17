export const id = 165;
export const ids = [165];
export const modules = {
  7944: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => QO,
      d: () => aO
    });
    var TO = MO(63),
      SO = MO(1940),
      HO = MO(1489),
      IO = MO(96),
      uO = MO(6020),
      kO = MO(1386);

    function aO() {
      return !(0, IO.isMobile)()
    }

    function QO(OO) {
      let {
        disabled: DO,
        openFolderPicker: MO,
        onFiles: IO
      } = OO;
      const {
        t: QO
      } = (0, HO.E)(), LO = (0, TO.useRef)(null);
      return (0, kO.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, kO.jsx)("input", {
          ref: LO,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(OO) {
            const DO = Array.from(OO.target.files);
            OO.target.value = "", IO(DO)
          }
        }), aO() && (0, kO.jsx)(SO.f, {
          disabled: DO,
          onClick: MO,
          children: QO("general:chooseFolder")
        }), (0, kO.jsx)(SO.f, {
          disabled: DO,
          onClick: () => {
            (0, uO.e)(LO.current)
          },
          children: QO("general:chooseZip")
        })]
      })
    }
  },
  10042: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => uO,
      g: () => kO
    });
    var TO = MO(1844),
      SO = MO(7937),
      HO = MO(1386);
    const IO = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function uO(OO) {
      let {
        diagnostics: DO,
        more: MO = 0,
        t: TO
      } = OO;
      return (0, HO.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [DO.map(((OO, DO) => {
          const MO = (0, SO.d)(OO),
            uO = function(OO, DO) {
              const MO = (0, SO.c)(null !== OO && void 0 !== OO ? OO : []);
              if (0 === MO.length) return null;
              return MO.map((OO => OO.map((OO => DO(IO[OO]))).join(", "))).join("; ")
            }(OO.variants, TO);
          return (0, HO.jsxs)("li", {
            children: [MO && (0, HO.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: MO
            }), OO.message, uO && (0, HO.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: TO("shaderPack:onlyIn", {
                variants: uO
              })
            })]
          }, DO)
        })), MO > 0 && (0, HO.jsx)("li", {
          children: TO("shaderPack:moreErrors", {
            count: String(MO)
          })
        })]
      })
    }

    function kO(OO) {
      let {
        className: DO,
        label: MO,
        diagnostics: SO,
        t: IO
      } = OO;
      return 0 === SO.length ? null : (0, HO.jsxs)(HO.Fragment, {
        children: [(0, HO.jsxs)("div", {
          className: DO,
          children: [(0, HO.jsx)(TO.b, {
            name: "triangle-exclamation"
          }), " ", IO(MO)]
        }), (0, HO.jsx)(uO, {
          diagnostics: SO,
          t: IO
        })]
      })
    }
  },
  10051: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => PO,
      d: () => xO
    });
    var TO = MO(63),
      SO = MO(1348),
      HO = MO.n(SO),
      IO = MO(7900),
      uO = MO(1951),
      kO = MO(1844),
      aO = MO(1489),
      QO = MO(10053),
      LO = MO(6073),
      gO = MO(7937),
      zO = MO(7944),
      EO = MO(1386);

    function PO(OO) {
      let {
        busy: DO,
        disabled: MO,
        onFiles: TO,
        footer: SO
      } = OO;
      const {
        t: QO
      } = (0, aO.E)(), {
        getRootProps: LO,
        getInputProps: gO,
        isDragActive: PO,
        open: xO
      } = (0, IO.c)({
        onDrop: TO,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: MO
      });
      return (0, EO.jsxs)("div", {
        ...LO({
          className: HO()("ShaderPackDropZone", {
            ActiveDrag: PO,
            Disabled: MO
          })
        }),
        children: [(0, EO.jsx)("input", {
          ...gO({
            webkitdirectory: "true"
          })
        }), (0, EO.jsxs)("div", {
          className: "ShaderPackDropZoneBody",
          children: [DO && (0, EO.jsx)(uO.c, {}), !DO && (0, EO.jsxs)(EO.Fragment, {
            children: [(0, EO.jsx)("div", {
              className: "ShaderPackDropZoneIcon",
              children: (0, EO.jsx)(kO.b, {
                name: "up-from-bracket"
              })
            }), (0, EO.jsx)("div", {
              className: "ShaderPackDropZoneInstructions",
              children: QO((0, zO.d)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
            }), (0, EO.jsx)(zO.b, {
              disabled: MO,
              openFolderPicker: xO,
              onFiles: TO
            })]
          })]
        }), SO && (0, EO.jsx)("div", {
          className: "ShaderPackDropZoneFooter",
          onDrop: OO => {
            OO.preventDefault()
          },
          children: SO
        })]
      })
    }

    function xO(OO) {
      const {
        t: DO
      } = (0, aO.E)(), [MO, SO] = (0, TO.useState)(!1), [HO, IO] = (0, TO.useState)(null), uO = (0, TO.useRef)(!1);
      return {
        loading: MO,
        error: HO,
        setError: IO,
        onFiles: async function(MO) {
          if (!uO.current) {
            uO.current = !0, SO(!0), IO(null);
            try {
              await OO(await (0, QO.c)(MO))
            } catch (TO) {
              TO instanceof LO.b ? IO((0, gO.g)(DO, TO.translationKey, TO.params)) : (console.error("Failed to load the shader pack", TO), IO(DO("shaderPack:unexpectedError")))
            } finally {
              uO.current = !1, SO(!1)
            }
          }
        }
      }
    }
  },
  7937: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => uO,
      d: () => IO,
      g: () => HO
    });
    var TO = MO(5672);
    const SO = [OO => OO.strict ? "strict" : "nonStrict", OO => OO.program];

    function HO(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const TO = {};
      for (const SO in MO) TO[SO] = `\0${SO}\0`;
      return OO(DO, TO).replace(/\0(\w+)\0/g, ((OO, DO) => MO[DO]))
    }

    function IO(OO) {
      return null === OO.file ? null : OO.line > 0 ? `${OO.file}:${OO.line}` : OO.file
    }

    function uO(OO) {
      const DO = new Map(OO.map((OO => [kO(OO).join("."), OO])));
      if (0 === DO.size) return [];
      const MO = QO([...DO.values()]);
      return 0 === MO[0].length ? [] : MO
    }

    function kO(OO) {
      return SO.map((DO => DO(OO)))
    }
    const aO = SO.map((OO => new Set(TO.g.map(OO)).size));

    function QO(OO) {
      const DO = SO.map((DO => new Set(OO.map(DO)))),
        MO = DO.reduce(((OO, DO) => OO * DO.size), 1),
        TO = DO.every(((OO, DO) => 1 === OO.size || OO.size === aO[DO]));
      if (MO === OO.length && TO) return [SO.filter(((OO, MO) => 1 === DO[MO].size)).map((DO => DO(OO[0])))];
      let HO = null;
      for (let IO = 0; IO < SO.length; IO++) {
        if (1 === DO[IO].size) continue;
        const MO = LO(OO, SO[IO]).flatMap(QO);
        (null === HO || MO.length < HO.length) && (HO = MO)
      }
      return HO
    }

    function LO(OO, DO) {
      const MO = new Map;
      for (const SO of OO) {
        var TO;
        const OO = DO(SO);
        MO.set(OO, [...null !== (TO = MO.get(OO)) && void 0 !== TO ? TO : [], SO])
      }
      return [...MO.values()]
    }
  },
  10098: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => gO
    });
    var TO = MO(63),
      SO = MO(7822),
      HO = MO(1489),
      IO = MO(7815),
      uO = MO(1386);
    const kO = "\ue000",
      aO = "\ue001",
      QO = new RegExp(`([${kO}${aO}])`);

    function LO(OO) {
      let {
        href: DO,
        text: MO
      } = OO;
      return (0, uO.jsx)("a", {
        className: "ShaderPackHelpLink",
        href: DO,
        target: "_blank",
        rel: "noopener noreferrer",
        children: MO
      })
    }

    function gO(OO) {
      let {
        className: DO
      } = OO;
      const {
        t: MO
      } = (0, HO.E)(), gO = MO("shaderPackListing:bloxdhubHelp", {
        site: kO,
        docs: aO
      }).split(QO);
      return (0, uO.jsx)("p", {
        className: DO,
        children: gO.map(((OO, DO) => OO === kO ? (0, uO.jsx)(LO, {
          href: SO.j,
          text: SO.e
        }, DO) : OO === aO ? (0, uO.jsx)(LO, {
          href: IO.b,
          text: MO("shaderPackListing:docsLinkText")
        }, DO) : (0, uO.jsx)(TO.Fragment, {
          children: OO
        }, DO)))
      })
    }
  },
  10039: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      ShaderPackPublishForm: () => CO
    });
    var TO = MO(63),
      SO = MO(7822),
      HO = MO(348),
      IO = MO(5677),
      uO = MO(1844),
      kO = MO(1940),
      aO = MO(2236),
      QO = MO(1410),
      LO = MO(10042),
      gO = MO(10051),
      zO = MO(1989),
      EO = MO(1489),
      PO = MO(10060),
      xO = MO(10081),
      XO = MO(7815),
      pO = MO(10098),
      wO = MO(1386);

    function CO(OO) {
      var DO, MO, LO;
      let {
        existing: CO,
        onPublished: KO
      } = OO;
      const {
        t: UO
      } = (0, EO.E)(), {
        userContext: sO,
        isUserContextUpdating: AO
      } = (0, QO.d)(), [RO, jO] = (0, TO.useState)(null), [eO, yO] = (0, TO.useState)(0), [iO, YO] = (0, TO.useState)(null !== (DO = null === CO || void 0 === CO ? void 0 : CO.name) && void 0 !== DO ? DO : ""), WO = (0, TO.useRef)(iO), fO = (0, TO.useRef)(""), NO = OO => {
        WO.current = OO, YO(OO)
      }, [lO, dO] = (0, TO.useState)(null !== (MO = null === CO || void 0 === CO ? void 0 : CO.description) && void 0 !== MO ? MO : ""), qO = (0, TO.useRef)(lO), hO = (0, TO.useRef)(""), rO = OO => {
        qO.current = OO, dO(OO)
      }, [cO, JO] = (0, TO.useState)(!1), {
        loading: BO,
        error: mO,
        setError: FO,
        onFiles: tO
      } = (0, gO.d)((async OO => {
        const DO = await (0, PO.loadPageShaderPackCompiler)();
        if (!DO) return void FO(UO("shaderPack:compilerUnavailable"));
        const MO = await (0, xO.i)(DO, OO.files);
        if (jO({
            pack: OO,
            validation: MO,
            sourceBytes: (0, IO.y)(OO.files)
          }), !CO) {
          var TO;
          if ("" !== WO.current.trim() && WO.current !== fO.current || (fO.current = (0, SO.O)(OO.manifest.name.trim(), SO.D), NO(fO.current)), "" === qO.current.trim() || qO.current === hO.current) hO.current = (0, SO.O)((null !== (TO = OO.manifest.description) && void 0 !== TO ? TO : "").trim(), SO.w), rO(hO.current);
          yO((OO => OO + 1))
        }
      })), oO = !AO && !sO.isLoggedIn() && !HO.e.offlineMode, vO = iO.trim(), VO = vO.length < SO.F, bO = null !== RO && !1 !== (null === (LO = RO.validation) || void 0 === LO ? void 0 : LO.ok) && !BO && !VO && !oO && !AO;
      return (0, wO.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, wO.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: CO ? UO("shaderPackListing:uploadIntro", {
            minutes: String(SO.K / 6e4)
          }) : UO("shaderPackListing:publishIntro")
        }), (0, wO.jsx)(pO.d, {
          className: "ShaderPackPublishIntro"
        }), oO && (0, wO.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: UO("shaderPackListing:publishNeedsLogin")
        }), (0, wO.jsx)(gO.b, {
          busy: BO,
          disabled: BO || cO,
          onFiles: OO => {
            jO(null), tO(OO)
          }
        }), RO && (0, wO.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, wO.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: RO.pack.manifest.name
          }), (0, wO.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [UO("shaderPackListing:sizeValue", {
              kilobytes: String((0, XO.R)(RO.sourceBytes))
            }), " \xb7", " ", UO("shaderPackListing:filesValue", {
              files: String(RO.pack.files.length)
            })]
          }), (0, wO.jsx)(ZO, {
            picked: RO
          })]
        }), !CO && (0, wO.jsxs)(wO.Fragment, {
          children: [(0, wO.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, wO.jsx)("span", {
              children: UO("general:name")
            }), (0, wO.jsx)(aO.b, {
              className: "ShaderPackPublishInput",
              defaultValue: iO,
              maxLength: SO.D,
              onValueChange: NO
            }, eO), RO && VO && (0, wO.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: UO("shaderPackListing:nameTooShort", {
                min: String(SO.F)
              })
            })]
          }), (0, wO.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, wO.jsx)("span", {
              children: UO("general:description")
            }), (0, wO.jsx)(aO.b, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: lO,
              maxLength: SO.w,
              onValueChange: rO,
              useTextarea: !0
            }, eO)]
          })]
        }), mO && (0, wO.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: mO
        }), (0, wO.jsxs)(kO.m, {
          className: "ShaderPackPublishButton",
          disabled: !bO,
          loading: cO,
          onClick: () => {
            !async function() {
              var OO;
              if (!RO) return;
              const {
                name: DO,
                description: MO
              } = null !== CO && void 0 !== CO ? CO : {
                name: vO,
                description: lO.trim()
              }, TO = {
                packId: null !== (OO = null === CO || void 0 === CO ? void 0 : CO.packId) && void 0 !== OO ? OO : null,
                name: DO,
                description: MO,
                apiVersion: RO.pack.manifest.apiVersion,
                files: (0, IO.v)(RO.pack.files),
                keepCircleShadows: !0 === RO.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(TO)).byteLength > 1024 * SO.N) FO(UO("shaderPackListing:publishTooBig", {
                kilobytes: String(SO.N)
              }));
              else {
                JO(!0), FO(null);
                try {
                  KO(await zO.d.publishShaderPack(sO, TO))
                } catch (HO) {
                  console.error("Failed to publish the shader pack", HO), FO((0, XO.y)(HO, UO, "shaderPackListing:publishFailed"))
                } finally {
                  JO(!1)
                }
              }
            }()
          },
          children: [(0, wO.jsx)(uO.b, {
            name: "upload"
          }), " ", UO(CO ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function ZO(OO) {
      var DO;
      let {
        picked: MO
      } = OO;
      const {
        t: TO
      } = (0, EO.E)(), {
        validation: SO
      } = MO;
      if (null === SO) return (0, wO.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: TO("shaderPackListing:publishUnchecked")
      });
      if (!SO.ok) {
        const {
          forWarnings: OO,
          errors: DO,
          warnings: MO
        } = (0, xO.c)(SO);
        return (0, wO.jsxs)(wO.Fragment, {
          children: [(0, wO.jsxs)("div", {
            className: "ShaderPackPublishNote Error",
            children: [(0, wO.jsx)(uO.b, {
              name: "triangle-exclamation"
            }), " ", TO(OO ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
          }), (0, wO.jsx)(LO.d, {
            diagnostics: DO,
            more: SO.moreErrors,
            t: TO
          }), (0, wO.jsx)(LO.g, {
            className: "ShaderPackPublishNote Warning",
            label: "shaderPack:notEveryBrowser",
            diagnostics: MO,
            t: TO
          })]
        })
      }
      return (0, wO.jsxs)(wO.Fragment, {
        children: [(0, wO.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, wO.jsx)(uO.b, {
            name: "circle-check"
          }), " ", TO("shaderPackListing:publishReady")]
        }), (0, wO.jsx)(LO.g, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:offInStrict",
          diagnostics: SO.offInStrict,
          t: TO
        }), (0, wO.jsx)(LO.g, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:notEveryBrowser",
          diagnostics: null !== (DO = SO.warnings) && void 0 !== DO ? DO : [],
          t: TO
        })]
      })
    }
  },
  10081: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => QO,
      g: () => zO,
      i: () => LO
    });
    var TO = MO(5641),
      SO = MO(10088),
      HO = MO(10096),
      IO = MO(5714),
      uO = MO(720);
    const kO = 100,
      aO = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function QO(OO) {
      var DO;
      const MO = null !== (DO = OO.warnings) && void 0 !== DO ? DO : [],
        TO = OO.errors.length > 0 && 0 === OO.moreErrors && OO.errors.every((OO => null !== OO.file && aO.some((DO => OO.message.includes(DO))) && MO.some((DO => DO.file === OO.file && DO.line === OO.line))));
      return TO ? {
        forWarnings: TO,
        errors: MO,
        warnings: []
      } : {
        forWarnings: TO,
        errors: OO.errors,
        warnings: MO
      }
    }

    function LO(OO, DO, MO) {
      let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, uO.z)();
      return gO(OO, OO.UW(DO, (0, IO.shaderPackTextures)()), MO, TO)
    }
    async function gO(OO, DO, MO, SO) {
      if (DO.errors.length > 0) return EO(OO, DO.errors, DO);
      const HO = await
      function(OO) {
        return (0, uO.e)(OO, "validate the shader pack")
      }(SO);
      if (!HO) return null;
      if (void 0 !== MO && (0, TO.s)(MO)) return EO(OO, [], DO);
      const IO = await async function(OO) {
        try {
          return await OO.requestDevice()
        } catch (DO) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", DO), null
        }
      }(HO);
      if (!IO) return null;
      let kO = !1;
      IO.lost.then((() => {
        kO = !0
      }));
      try {
        const MO = await Promise.all(DO.validationModules.map((DO => async function(OO, DO, MO) {
          DO.pushErrorScope("validation");
          const TO = DO.createShaderModule({
              code: MO.code
            }),
            SO = DO.popErrorScope(),
            {
              messages: HO
            } = await TO.getCompilationInfo(),
            IO = HO.filter((OO => "error" === OO.type)).map((DO => OO.mapValidationMessage(MO, DO))),
            uO = await SO;
          uO && 0 === IO.length && IO.push({
            file: null,
            line: 0,
            message: uO.message,
            variants: [MO.key]
          });
          return IO
        }(OO, IO, DO))));
        return kO ? null : EO(OO, OO.jW(MO.flat()), DO)
      } catch (aO) {
        return console.error("Couldn't validate the shader pack on WebGPU.", aO), null
      } finally {
        IO.destroy()
      }
    }
    async function zO(OO, DO) {
      var MO, TO;
      let kO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => DO.UW((0, HO.storedShaderPackFiles)(OO), (0, IO.shaderPackTextures)());
      if (!(0, HO.shaderPackNeedsCheck)(OO, DO) || (0, HO.isOtherApiVersion)(OO) || null !== (MO = OO.validation) && void 0 !== MO && MO.failedInGame) return OO;
      const aO = await gO(DO, kO(), (0, SO.shippedPresetOf)(OO), (0, uO.z)());
      if (!aO) return OO;
      const QO = !1 === (null === (TO = OO.validation) || void 0 === TO ? void 0 : TO.ok) && !OO.validation.fromRecheck,
        LO = {
          ...OO,
          validation: QO ? aO : {
            ...aO,
            fromRecheck: !0
          }
        };
      return await (0, HO.replaceShaderPack)(OO, LO, DO) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), LO
    }

    function EO(OO, DO, MO) {
      return {
        headerVersion: (0, HO.pageShaderPackValidationVersion)(OO),
        ok: 0 === DO.length,
        errors: DO.slice(0, kO),
        moreErrors: Math.max(0, DO.length - kO),
        offInStrict: MO.offInStrict,
        warnings: MO.warnings
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);