export const id = 152;
export const ids = [152];
export const modules = {
  7642: (pp, op, gp) => {
    gp.d(op, {
      b: () => Ip,
      d: () => Bp
    });
    var Zp = gp(64),
      Tp = gp(1954),
      zp = gp(1521),
      Op = gp(106),
      Dp = gp(5889),
      ap = gp(1620);

    function Bp() {
      return !(0, Op.isMobile)()
    }

    function Ip(pp) {
      let {
        disabled: op,
        openFolderPicker: gp,
        onFiles: Op
      } = pp;
      const {
        t: Ip
      } = (0, zp.D)(), lp = (0, Zp.useRef)(null);
      return (0, ap.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, ap.jsx)("input", {
          ref: lp,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(pp) {
            const op = Array.from(pp.target.files);
            pp.target.value = "", Op(op)
          }
        }), Bp() && (0, ap.jsx)(Tp.d, {
          disabled: op,
          onClick: gp,
          children: Ip("general:chooseFolder")
        }), (0, ap.jsx)(Tp.d, {
          disabled: op,
          onClick: () => {
            (0, Dp.f)(lp.current)
          },
          children: Ip("general:chooseZip")
        })]
      })
    }
  },
  9269: (pp, op, gp) => {
    gp.d(op, {
      e: () => Dp,
      h: () => ap
    });
    var Zp = gp(1875),
      Tp = gp(7634),
      zp = gp(1620);
    const Op = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function Dp(pp) {
      let {
        diagnostics: op,
        more: gp = 0,
        t: Zp
      } = pp;
      return (0, zp.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [op.map(((pp, op) => {
          const gp = (0, Tp.i)(pp),
            Dp = function(pp, op) {
              const gp = (0, Tp.e)(null !== pp && void 0 !== pp ? pp : []);
              if (0 === gp.length) return null;
              return gp.map((pp => pp.map((pp => op(Op[pp]))).join(", "))).join("; ")
            }(pp.variants, Zp);
          return (0, zp.jsxs)("li", {
            children: [gp && (0, zp.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: gp
            }), pp.message, Dp && (0, zp.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: Zp("shaderPack:onlyIn", {
                variants: Dp
              })
            })]
          }, op)
        })), gp > 0 && (0, zp.jsx)("li", {
          children: Zp("shaderPack:moreErrors", {
            count: String(gp)
          })
        })]
      })
    }

    function ap(pp) {
      let {
        className: op,
        label: gp,
        diagnostics: Tp,
        t: Op
      } = pp;
      return 0 === Tp.length ? null : (0, zp.jsxs)(zp.Fragment, {
        children: [(0, zp.jsxs)("div", {
          className: op,
          children: [(0, zp.jsx)(Zp.e, {
            name: "triangle-exclamation"
          }), " ", Op(gp)]
        }), (0, zp.jsx)(Dp, {
          diagnostics: Tp,
          t: Op
        })]
      })
    }
  },
  9278: (pp, op, gp) => {
    gp.d(op, {
      d: () => Cp,
      f: () => ip
    });
    var Zp = gp(64),
      Tp = gp(1396),
      zp = gp.n(Tp),
      Op = gp(7593),
      Dp = gp(1962),
      ap = gp(1875),
      Bp = gp(1521),
      Ip = gp(9281),
      lp = gp(5942),
      bp = gp(7634),
      jp = gp(7642),
      qp = gp(1620);

    function Cp(pp) {
      let {
        busy: op,
        disabled: gp,
        onFiles: Zp
      } = pp;
      const {
        t: Tp
      } = (0, Bp.D)(), {
        getRootProps: Ip,
        getInputProps: lp,
        isDragActive: bp,
        open: Cp
      } = (0, Op.d)({
        onDrop: Zp,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: gp
      });
      return (0, qp.jsxs)("div", {
        ...Ip({
          className: zp()("ShaderPackDropZone", {
            ActiveDrag: bp,
            Disabled: gp
          })
        }),
        children: [(0, qp.jsx)("input", {
          ...lp({
            webkitdirectory: "true"
          })
        }), op && (0, qp.jsx)(Dp.d, {}), !op && (0, qp.jsxs)(qp.Fragment, {
          children: [(0, qp.jsx)("div", {
            className: "ShaderPackDropZoneIcon",
            children: (0, qp.jsx)(ap.e, {
              name: "up-from-bracket"
            })
          }), (0, qp.jsx)("div", {
            className: "ShaderPackDropZoneInstructions",
            children: Tp((0, jp.d)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
          }), (0, qp.jsx)(jp.b, {
            disabled: gp,
            openFolderPicker: Cp,
            onFiles: Zp
          })]
        })]
      })
    }

    function ip(pp) {
      const {
        t: op
      } = (0, Bp.D)(), [gp, Tp] = (0, Zp.useState)(!1), [zp, Op] = (0, Zp.useState)(null), Dp = (0, Zp.useRef)(!1);
      return {
        loading: gp,
        error: zp,
        setError: Op,
        onFiles: async function(gp) {
          if (!Dp.current) {
            Dp.current = !0, Tp(!0), Op(null);
            try {
              await pp(await (0, Ip.e)(gp))
            } catch (Zp) {
              Zp instanceof lp.d ? Op((0, bp.m)(op, Zp.translationKey, Zp.params)) : (console.error("Failed to load the shader pack", Zp), Op(op("shaderPack:unexpectedError")))
            } finally {
              Dp.current = !1, Tp(!1)
            }
          }
        }
      }
    }
  },
  7634: (pp, op, gp) => {
    gp.d(op, {
      e: () => Dp,
      i: () => Op,
      m: () => zp
    });
    var Zp = gp(5607);
    const Tp = [pp => pp.strict ? "strict" : "nonStrict", pp => pp.program];

    function zp(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Zp = {};
      for (const Tp in gp) Zp[Tp] = `\0${Tp}\0`;
      return pp(op, Zp).replace(/\0(\w+)\0/g, ((pp, op) => gp[op]))
    }

    function Op(pp) {
      return null === pp.file ? null : pp.line > 0 ? `${pp.file}:${pp.line}` : pp.file
    }

    function Dp(pp) {
      const op = new Map(pp.map((pp => [ap(pp).join("."), pp])));
      if (0 === op.size) return [];
      const gp = Ip([...op.values()]);
      return 0 === gp[0].length ? [] : gp
    }

    function ap(pp) {
      return Tp.map((op => op(pp)))
    }
    const Bp = Tp.map((pp => new Set(Zp.d.map(pp)).size));

    function Ip(pp) {
      const op = Tp.map((op => new Set(pp.map(op)))),
        gp = op.reduce(((pp, op) => pp * op.size), 1),
        Zp = op.every(((pp, op) => 1 === pp.size || pp.size === Bp[op]));
      if (gp === pp.length && Zp) return [Tp.filter(((pp, gp) => 1 === op[gp].size)).map((op => op(pp[0])))];
      let zp = null;
      for (let Op = 0; Op < Tp.length; Op++) {
        if (1 === op[Op].size) continue;
        const gp = lp(pp, Tp[Op]).flatMap(Ip);
        (null === zp || gp.length < zp.length) && (zp = gp)
      }
      return zp
    }

    function lp(pp, op) {
      const gp = new Map;
      for (const Tp of pp) {
        var Zp;
        const pp = op(Tp);
        gp.set(pp, [...null !== (Zp = gp.get(pp)) && void 0 !== Zp ? Zp : [], Tp])
      }
      return [...gp.values()]
    }
  },
  9264: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      ShaderPackPublishForm: () => Vp
    });
    var Zp = gp(64),
      Tp = gp(9230),
      zp = gp(397),
      Op = gp(5610),
      Dp = gp(1875),
      ap = gp(1954),
      Bp = gp(2279),
      Ip = gp(1437),
      lp = gp(9269),
      bp = gp(9278),
      jp = gp(2011),
      qp = gp(1521),
      Cp = gp(2284),
      ip = gp(9287),
      Up = gp(9303),
      rp = gp(9224),
      dp = gp(1620);

    function Vp(pp) {
      var op, gp, lp;
      let {
        existing: Cp,
        onPublished: Vp
      } = pp;
      const {
        t: Rp
      } = (0, qp.D)(), {
        userContext: Fp,
        isUserContextUpdating: Ap
      } = (0, Ip.d)(), [yp, sp] = (0, Zp.useState)(null), [Jp, Lp] = (0, Zp.useState)(0), [kp, Mp] = (0, Zp.useState)(null !== (op = null === Cp || void 0 === Cp ? void 0 : Cp.name) && void 0 !== op ? op : ""), np = (0, Zp.useRef)(kp), Xp = (0, Zp.useRef)(""), mp = pp => {
        np.current = pp, Mp(pp)
      }, [Wp, cp] = (0, Zp.useState)(null !== (gp = null === Cp || void 0 === Cp ? void 0 : Cp.description) && void 0 !== gp ? gp : ""), Gp = (0, Zp.useRef)(Wp), wp = (0, Zp.useRef)(""), Pp = pp => {
        Gp.current = pp, cp(pp)
      }, [Hp, Yp] = (0, Zp.useState)(!1), {
        loading: xp,
        error: Qp,
        setError: Ep,
        onFiles: hp
      } = (0, bp.f)((async pp => {
        const op = await (0, ip.loadPageShaderPackCompiler)();
        if (!op) return void Ep(Rp("shaderPack:compilerUnavailable"));
        const gp = await (0, Up.f)(op, pp.files);
        if (sp({
            pack: pp,
            validation: gp,
            sourceBytes: (0, Op.D)(pp.files)
          }), !Cp) {
          var Zp;
          if ("" !== np.current.trim() && np.current !== Xp.current || (Xp.current = (0, Tp.T)(pp.manifest.name.trim(), Tp.A), mp(Xp.current)), "" === Gp.current.trim() || Gp.current === wp.current) wp.current = (0, Tp.T)((null !== (Zp = pp.manifest.description) && void 0 !== Zp ? Zp : "").trim(), Tp.r), Pp(wp.current);
          Lp((pp => pp + 1))
        }
      })), tp = !Ap && !Fp.isLoggedIn() && !zp.d.offlineMode, ep = kp.trim(), fp = ep.length < Tp.B, Kp = null !== yp && !1 !== (null === (lp = yp.validation) || void 0 === lp ? void 0 : lp.ok) && !xp && !fp && !tp && !Ap;
      return (0, dp.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, dp.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: Cp ? Rp("shaderPackListing:uploadIntro", {
            minutes: String(Tp.I / 6e4)
          }) : Rp("shaderPackListing:publishIntro")
        }), (0, dp.jsx)(Sp, {}), tp && (0, dp.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: Rp("shaderPackListing:publishNeedsLogin")
        }), (0, dp.jsx)(bp.d, {
          busy: xp,
          disabled: xp || Hp,
          onFiles: pp => {
            sp(null), hp(pp)
          }
        }), yp && (0, dp.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, dp.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: yp.pack.manifest.name
          }), (0, dp.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [Rp("shaderPackListing:sizeValue", {
              kilobytes: String((0, rp.K)(yp.sourceBytes))
            }), " \xb7", " ", Rp("shaderPackListing:filesValue", {
              files: String(yp.pack.files.length)
            })]
          }), (0, dp.jsx)(vp, {
            picked: yp
          })]
        }), !Cp && (0, dp.jsxs)(dp.Fragment, {
          children: [(0, dp.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, dp.jsx)("span", {
              children: Rp("general:name")
            }), (0, dp.jsx)(Bp.b, {
              className: "ShaderPackPublishInput",
              defaultValue: kp,
              maxLength: Tp.A,
              onValueChange: mp
            }, Jp), yp && fp && (0, dp.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: Rp("shaderPackListing:nameTooShort", {
                min: String(Tp.B)
              })
            })]
          }), (0, dp.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, dp.jsx)("span", {
              children: Rp("general:description")
            }), (0, dp.jsx)(Bp.b, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: Wp,
              maxLength: Tp.r,
              onValueChange: Pp,
              useTextarea: !0
            }, Jp)]
          })]
        }), Qp && (0, dp.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: Qp
        }), (0, dp.jsxs)(ap.m, {
          className: "ShaderPackPublishButton",
          disabled: !Kp,
          loading: Hp,
          onClick: () => {
            !async function() {
              var pp;
              if (!yp) return;
              const {
                name: op,
                description: gp
              } = null !== Cp && void 0 !== Cp ? Cp : {
                name: ep,
                description: Wp.trim()
              }, Zp = {
                packId: null !== (pp = null === Cp || void 0 === Cp ? void 0 : Cp.packId) && void 0 !== pp ? pp : null,
                name: op,
                description: gp,
                apiVersion: yp.pack.manifest.apiVersion,
                files: (0, Op.C)(yp.pack.files),
                keepCircleShadows: !0 === yp.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(Zp)).byteLength > 1024 * Tp.Q) Ep(Rp("shaderPackListing:publishTooBig", {
                kilobytes: String(Tp.Q)
              }));
              else {
                Yp(!0), Ep(null);
                try {
                  Vp(await jp.d.publishShaderPack(Fp, Zp))
                } catch (zp) {
                  console.error("Failed to publish the shader pack", zp), Ep((0, rp.u)(zp, Rp, "shaderPackListing:publishFailed"))
                } finally {
                  Yp(!1)
                }
              }
            }()
          },
          children: [(0, dp.jsx)(Dp.e, {
            name: "upload"
          }), " ", Rp(Cp ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function vp(pp) {
      var op;
      let {
        picked: gp
      } = pp;
      const {
        t: Zp
      } = (0, qp.D)(), {
        validation: Tp
      } = gp;
      if (null === Tp) return (0, dp.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: Zp("shaderPackListing:publishUnchecked")
      });
      if (!Tp.ok) {
        const {
          forWarnings: pp,
          errors: op,
          warnings: gp
        } = (0, Up.d)(Tp);
        return (0, dp.jsxs)(dp.Fragment, {
          children: [(0, dp.jsxs)("div", {
            className: "ShaderPackPublishNote Error",
            children: [(0, dp.jsx)(Dp.e, {
              name: "triangle-exclamation"
            }), " ", Zp(pp ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
          }), (0, dp.jsx)(lp.e, {
            diagnostics: op,
            more: Tp.moreErrors,
            t: Zp
          }), (0, dp.jsx)(lp.h, {
            className: "ShaderPackPublishNote Warning",
            label: "shaderPack:notEveryBrowser",
            diagnostics: gp,
            t: Zp
          })]
        })
      }
      return (0, dp.jsxs)(dp.Fragment, {
        children: [(0, dp.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, dp.jsx)(Dp.e, {
            name: "circle-check"
          }), " ", Zp("shaderPackListing:publishReady")]
        }), (0, dp.jsx)(lp.h, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:offInStrict",
          diagnostics: Tp.offInStrict,
          t: Zp
        }), (0, dp.jsx)(lp.h, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:notEveryBrowser",
          diagnostics: null !== (op = Tp.warnings) && void 0 !== op ? op : [],
          t: Zp
        })]
      })
    }

    function Sp() {
      const {
        t: pp
      } = (0, qp.D)(), [op, gp] = (0, Cp.b)(pp, "shaderPackListing:bloxdhubHelp", "site");
      return (0, dp.jsxs)("p", {
        className: "ShaderPackPublishIntro",
        children: [op, (0, dp.jsx)("a", {
          className: "ShaderPackPublishLink",
          href: Tp.e,
          target: "_blank",
          rel: "noopener noreferrer",
          children: Tp.b
        }), gp]
      })
    }
  },
  9303: (pp, op, gp) => {
    gp.d(op, {
      d: () => Ip,
      e: () => jp,
      f: () => lp
    });
    var Zp = gp(5583),
      Tp = gp(9309),
      zp = gp(9314),
      Op = gp(5635),
      Dp = gp(834);
    const ap = 100,
      Bp = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function Ip(pp) {
      var op;
      const gp = null !== (op = pp.warnings) && void 0 !== op ? op : [],
        Zp = pp.errors.length > 0 && 0 === pp.moreErrors && pp.errors.every((pp => null !== pp.file && Bp.some((op => pp.message.includes(op))) && gp.some((op => op.file === pp.file && op.line === pp.line))));
      return Zp ? {
        forWarnings: Zp,
        errors: gp,
        warnings: []
      } : {
        forWarnings: Zp,
        errors: pp.errors,
        warnings: gp
      }
    }

    function lp(pp, op, gp) {
      let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Dp.x)();
      return bp(pp, pp.FW(op, (0, Op.shaderPackTextures)()), gp, Zp)
    }
    async function bp(pp, op, gp, Tp) {
      if (op.errors.length > 0) return qp(pp, op.errors, op);
      const zp = await
      function(pp) {
        return (0, Dp.c)(pp, "validate the shader pack")
      }(Tp);
      if (!zp) return null;
      if (void 0 !== gp && (0, Zp.n)(gp)) return qp(pp, [], op);
      const Op = await async function(pp) {
        try {
          return await pp.requestDevice()
        } catch (op) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", op), null
        }
      }(zp);
      if (!Op) return null;
      let ap = !1;
      Op.lost.then((() => {
        ap = !0
      }));
      try {
        const gp = await Promise.all(op.validationModules.map((op => async function(pp, op, gp) {
          op.pushErrorScope("validation");
          const Zp = op.createShaderModule({
              code: gp.code
            }),
            Tp = op.popErrorScope(),
            {
              messages: zp
            } = await Zp.getCompilationInfo(),
            Op = zp.filter((pp => "error" === pp.type)).map((op => pp.mapValidationMessage(gp, op))),
            Dp = await Tp;
          Dp && 0 === Op.length && Op.push({
            file: null,
            line: 0,
            message: Dp.message,
            variants: [gp.key]
          });
          return Op
        }(pp, Op, op))));
        return ap ? null : qp(pp, pp.wW(gp.flat()), op)
      } catch (Bp) {
        return console.error("Couldn't validate the shader pack on WebGPU.", Bp), null
      } finally {
        Op.destroy()
      }
    }
    async function jp(pp, op) {
      var gp, Zp;
      let ap = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => op.FW((0, zp.storedShaderPackFiles)(pp), (0, Op.shaderPackTextures)());
      if (!(0, zp.shaderPackNeedsCheck)(pp, op) || (0, zp.isOtherApiVersion)(pp) || null !== (gp = pp.validation) && void 0 !== gp && gp.failedInGame) return pp;
      const Bp = await bp(op, ap(), (0, Tp.shippedPresetOf)(pp), (0, Dp.x)());
      if (!Bp) return pp;
      const Ip = !1 === (null === (Zp = pp.validation) || void 0 === Zp ? void 0 : Zp.ok) && !pp.validation.fromRecheck,
        lp = {
          ...pp,
          validation: Ip ? Bp : {
            ...Bp,
            fromRecheck: !0
          }
        };
      return await (0, zp.replaceShaderPack)(pp, lp, op) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), lp
    }

    function qp(pp, op, gp) {
      return {
        headerVersion: (0, zp.pageShaderPackValidationVersion)(pp),
        ok: 0 === op.length,
        errors: op.slice(0, ap),
        moreErrors: Math.max(0, op.length - ap),
        offInStrict: gp.offInStrict,
        warnings: gp.warnings
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);