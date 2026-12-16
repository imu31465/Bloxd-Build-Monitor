export const id = 163;
export const ids = [163];
export const modules = {
  8010: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Kw,
      h: () => Lw
    });
    var Fw = Uw(76),
      Dw = Uw(1943),
      uw = Uw(1527),
      jw = Uw(127),
      pw = Uw(6022),
      ow = Uw(1428);

    function Lw() {
      return !(0, jw.isMobile)()
    }

    function Kw(ww) {
      let {
        disabled: Pw,
        openFolderPicker: Uw,
        onFiles: jw
      } = ww;
      const {
        t: Kw
      } = (0, uw.F)(), tw = (0, Fw.useRef)(null);
      return (0, ow.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, ow.jsx)("input", {
          ref: tw,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(ww) {
            const Pw = Array.from(ww.target.files);
            ww.target.value = "", jw(Pw)
          }
        }), Lw() && (0, ow.jsx)(Dw.g, {
          disabled: Pw,
          onClick: Uw,
          children: Kw("general:chooseFolder")
        }), (0, ow.jsx)(Dw.g, {
          disabled: Pw,
          onClick: () => {
            (0, pw.f)(tw.current)
          },
          children: Kw("general:chooseZip")
        })]
      })
    }
  },
  9616: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => pw,
      i: () => ow
    });
    var Fw = Uw(1853),
      Dw = Uw(8007),
      uw = Uw(1428);
    const jw = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function pw(ww) {
      let {
        diagnostics: Pw,
        more: Uw = 0,
        t: Fw
      } = ww;
      return (0, uw.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [Pw.map(((ww, Pw) => {
          const Uw = (0, Dw.g)(ww),
            pw = function(ww, Pw) {
              const Uw = (0, Dw.c)(null !== ww && void 0 !== ww ? ww : []);
              if (0 === Uw.length) return null;
              return Uw.map((ww => ww.map((ww => Pw(jw[ww]))).join(", "))).join("; ")
            }(ww.variants, Fw);
          return (0, uw.jsxs)("li", {
            children: [Uw && (0, uw.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: Uw
            }), ww.message, pw && (0, uw.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: Fw("shaderPack:onlyIn", {
                variants: pw
              })
            })]
          }, Pw)
        })), Uw > 0 && (0, uw.jsx)("li", {
          children: Fw("shaderPack:moreErrors", {
            count: String(Uw)
          })
        })]
      })
    }

    function ow(ww) {
      let {
        className: Pw,
        label: Uw,
        diagnostics: Dw,
        t: jw
      } = ww;
      return 0 === Dw.length ? null : (0, uw.jsxs)(uw.Fragment, {
        children: [(0, uw.jsxs)("div", {
          className: Pw,
          children: [(0, uw.jsx)(Fw.b, {
            name: "triangle-exclamation"
          }), " ", jw(Uw)]
        }), (0, uw.jsx)(pw, {
          diagnostics: Dw,
          t: jw
        })]
      })
    }
  },
  9624: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Ew,
      g: () => Zw
    });
    var Fw = Uw(76),
      Dw = Uw(1390),
      uw = Uw.n(Dw),
      jw = Uw(7963),
      pw = Uw(1951),
      ow = Uw(1853),
      Lw = Uw(1527),
      Kw = Uw(9632),
      tw = Uw(6067),
      ew = Uw(8007),
      Qw = Uw(8010),
      hw = Uw(1428);

    function Ew(ww) {
      let {
        busy: Pw,
        disabled: Uw,
        onFiles: Fw,
        footer: Dw
      } = ww;
      const {
        t: Kw
      } = (0, Lw.F)(), {
        getRootProps: tw,
        getInputProps: ew,
        isDragActive: Ew,
        open: Zw
      } = (0, jw.b)({
        onDrop: Fw,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Uw
      });
      return (0, hw.jsxs)("div", {
        ...tw({
          className: uw()("ShaderPackDropZone", {
            ActiveDrag: Ew,
            Disabled: Uw
          })
        }),
        children: [(0, hw.jsx)("input", {
          ...ew({
            webkitdirectory: "true"
          })
        }), (0, hw.jsxs)("div", {
          className: "ShaderPackDropZoneBody",
          children: [Pw && (0, hw.jsx)(pw.d, {}), !Pw && (0, hw.jsxs)(hw.Fragment, {
            children: [(0, hw.jsx)("div", {
              className: "ShaderPackDropZoneIcon",
              children: (0, hw.jsx)(ow.b, {
                name: "up-from-bracket"
              })
            }), (0, hw.jsx)("div", {
              className: "ShaderPackDropZoneInstructions",
              children: Kw((0, Qw.h)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
            }), (0, hw.jsx)(Qw.e, {
              disabled: Uw,
              openFolderPicker: Zw,
              onFiles: Fw
            })]
          })]
        }), Dw && (0, hw.jsx)("div", {
          className: "ShaderPackDropZoneFooter",
          onDrop: ww => {
            ww.preventDefault()
          },
          children: Dw
        })]
      })
    }

    function Zw(ww) {
      const {
        t: Pw
      } = (0, Lw.F)(), [Uw, Dw] = (0, Fw.useState)(!1), [uw, jw] = (0, Fw.useState)(null), pw = (0, Fw.useRef)(!1);
      return {
        loading: Uw,
        error: uw,
        setError: jw,
        onFiles: async function(Uw) {
          if (!pw.current) {
            pw.current = !0, Dw(!0), jw(null);
            try {
              await ww(await (0, Kw.c)(Uw))
            } catch (Fw) {
              Fw instanceof tw.c ? jw((0, ew.j)(Pw, Fw.translationKey, Fw.params)) : (console.error("Failed to load the shader pack", Fw), jw(Pw("shaderPack:unexpectedError")))
            } finally {
              pw.current = !1, Dw(!1)
            }
          }
        }
      }
    }
  },
  8007: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => pw,
      g: () => jw,
      j: () => uw
    });
    var Fw = Uw(5732);
    const Dw = [ww => ww.strict ? "strict" : "nonStrict", ww => ww.program];

    function uw(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Fw = {};
      for (const Dw in Uw) Fw[Dw] = `\0${Dw}\0`;
      return ww(Pw, Fw).replace(/\0(\w+)\0/g, ((ww, Pw) => Uw[Pw]))
    }

    function jw(ww) {
      return null === ww.file ? null : ww.line > 0 ? `${ww.file}:${ww.line}` : ww.file
    }

    function pw(ww) {
      const Pw = new Map(ww.map((ww => [ow(ww).join("."), ww])));
      if (0 === Pw.size) return [];
      const Uw = Kw([...Pw.values()]);
      return 0 === Uw[0].length ? [] : Uw
    }

    function ow(ww) {
      return Dw.map((Pw => Pw(ww)))
    }
    const Lw = Dw.map((ww => new Set(Fw.f.map(ww)).size));

    function Kw(ww) {
      const Pw = Dw.map((Pw => new Set(ww.map(Pw)))),
        Uw = Pw.reduce(((ww, Pw) => ww * Pw.size), 1),
        Fw = Pw.every(((ww, Pw) => 1 === ww.size || ww.size === Lw[Pw]));
      if (Uw === ww.length && Fw) return [Dw.filter(((ww, Uw) => 1 === Pw[Uw].size)).map((Pw => Pw(ww[0])))];
      let uw = null;
      for (let jw = 0; jw < Dw.length; jw++) {
        if (1 === Pw[jw].size) continue;
        const Uw = tw(ww, Dw[jw]).flatMap(Kw);
        (null === uw || Uw.length < uw.length) && (uw = Uw)
      }
      return uw
    }

    function tw(ww, Pw) {
      const Uw = new Map;
      for (const Dw of ww) {
        var Fw;
        const ww = Pw(Dw);
        Uw.set(ww, [...null !== (Fw = Uw.get(ww)) && void 0 !== Fw ? Fw : [], Dw])
      }
      return [...Uw.values()]
    }
  },
  9671: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => ew
    });
    var Fw = Uw(76),
      Dw = Uw(7877),
      uw = Uw(1527),
      jw = Uw(7875),
      pw = Uw(1428);
    const ow = "\ue000",
      Lw = "\ue001",
      Kw = new RegExp(`([${ow}${Lw}])`);

    function tw(ww) {
      let {
        href: Pw,
        text: Uw
      } = ww;
      return (0, pw.jsx)("a", {
        className: "ShaderPackHelpLink",
        href: Pw,
        target: "_blank",
        rel: "noopener noreferrer",
        children: Uw
      })
    }

    function ew(ww) {
      let {
        className: Pw
      } = ww;
      const {
        t: Uw
      } = (0, uw.F)(), ew = Uw("shaderPackListing:bloxdhubHelp", {
        site: ow,
        docs: Lw
      }).split(Kw);
      return (0, pw.jsx)("p", {
        className: Pw,
        children: ew.map(((ww, Pw) => ww === ow ? (0, pw.jsx)(tw, {
          href: Dw.k,
          text: Dw.e
        }, Pw) : ww === Lw ? (0, pw.jsx)(tw, {
          href: jw.b,
          text: Uw("shaderPackListing:docsLinkText")
        }, Pw) : (0, pw.jsx)(Fw.Fragment, {
          children: ww
        }, Pw)))
      })
    }
  },
  9609: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      ShaderPackPublishForm: () => sw
    });
    var Fw = Uw(76),
      Dw = Uw(7877),
      uw = Uw(417),
      jw = Uw(5739),
      pw = Uw(1853),
      ow = Uw(1943),
      Lw = Uw(2289),
      Kw = Uw(1455),
      tw = Uw(9616),
      ew = Uw(9624),
      Qw = Uw(1998),
      hw = Uw(1527),
      Ew = Uw(9641),
      Zw = Uw(9657),
      gw = Uw(7875),
      Ww = Uw(9671),
      nw = Uw(1428);

    function sw(ww) {
      var Pw, Uw, tw;
      let {
        existing: sw,
        onPublished: Aw
      } = ww;
      const {
        t: lw
      } = (0, hw.F)(), {
        userContext: dw,
        isUserContextUpdating: Hw
      } = (0, Kw.b)(), [qw, Mw] = (0, Fw.useState)(null), [mw, fw] = (0, Fw.useState)(0), [Bw, zw] = (0, Fw.useState)(null !== (Pw = null === sw || void 0 === sw ? void 0 : sw.name) && void 0 !== Pw ? Pw : ""), Yw = (0, Fw.useRef)(Bw), Sw = (0, Fw.useRef)(""), iw = ww => {
        Yw.current = ww, zw(ww)
      }, [kw, xw] = (0, Fw.useState)(null !== (Uw = null === sw || void 0 === sw ? void 0 : sw.description) && void 0 !== Uw ? Uw : ""), Gw = (0, Fw.useRef)(kw), vw = (0, Fw.useRef)(""), Cw = ww => {
        Gw.current = ww, xw(ww)
      }, [yw, Rw] = (0, Fw.useState)(!1), {
        loading: Ow,
        error: Tw,
        setError: Jw,
        onFiles: Vw
      } = (0, ew.g)((async ww => {
        const Pw = await (0, Ew.loadPageShaderPackCompiler)();
        if (!Pw) return void Jw(lw("shaderPack:compilerUnavailable"));
        const Uw = await (0, Zw.k)(Pw, ww.files);
        if (Mw({
            pack: ww,
            validation: Uw,
            sourceBytes: (0, jw.s)(ww.files)
          }), !sw) {
          var Fw;
          if ("" !== Yw.current.trim() && Yw.current !== Sw.current || (Sw.current = (0, Dw.Q)(ww.manifest.name.trim(), Dw.E), iw(Sw.current)), "" === Gw.current.trim() || Gw.current === vw.current) vw.current = (0, Dw.Q)((null !== (Fw = ww.manifest.description) && void 0 !== Fw ? Fw : "").trim(), Dw.u), Cw(vw.current);
          fw((ww => ww + 1))
        }
      })), rw = !Hw && !dw.isLoggedIn() && !uw.c.offlineMode, Iw = Bw.trim(), Xw = Iw.length < Dw.F, Nw = null !== qw && !1 !== (null === (tw = qw.validation) || void 0 === tw ? void 0 : tw.ok) && !Ow && !Xw && !rw && !Hw;
      return (0, nw.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, nw.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: sw ? lw("shaderPackListing:uploadIntro", {
            minutes: String(Dw.H / 6e4)
          }) : lw("shaderPackListing:publishIntro")
        }), (0, nw.jsx)(Ww.b, {
          className: "ShaderPackPublishIntro"
        }), rw && (0, nw.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: lw("shaderPackListing:publishNeedsLogin")
        }), (0, nw.jsx)(ew.e, {
          busy: Ow,
          disabled: Ow || yw,
          onFiles: ww => {
            Mw(null), Vw(ww)
          }
        }), qw && (0, nw.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, nw.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: qw.pack.manifest.name
          }), (0, nw.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [lw("shaderPackListing:sizeValue", {
              kilobytes: String((0, gw.T)(qw.sourceBytes))
            }), " \xb7", " ", lw("shaderPackListing:filesValue", {
              files: String(qw.pack.files.length)
            })]
          }), (0, nw.jsx)(aw, {
            picked: qw
          })]
        }), !sw && (0, nw.jsxs)(nw.Fragment, {
          children: [(0, nw.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, nw.jsx)("span", {
              children: lw("general:name")
            }), (0, nw.jsx)(Lw.e, {
              className: "ShaderPackPublishInput",
              defaultValue: Bw,
              maxLength: Dw.E,
              onValueChange: iw
            }, mw), qw && Xw && (0, nw.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: lw("shaderPackListing:nameTooShort", {
                min: String(Dw.F)
              })
            })]
          }), (0, nw.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, nw.jsx)("span", {
              children: lw("general:description")
            }), (0, nw.jsx)(Lw.e, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: kw,
              maxLength: Dw.u,
              onValueChange: Cw,
              useTextarea: !0
            }, mw)]
          })]
        }), Tw && (0, nw.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: Tw
        }), (0, nw.jsxs)(ow.n, {
          className: "ShaderPackPublishButton",
          disabled: !Nw,
          loading: yw,
          onClick: () => {
            !async function() {
              var ww;
              if (!qw) return;
              const {
                name: Pw,
                description: Uw
              } = null !== sw && void 0 !== sw ? sw : {
                name: Iw,
                description: kw.trim()
              }, Fw = {
                packId: null !== (ww = null === sw || void 0 === sw ? void 0 : sw.packId) && void 0 !== ww ? ww : null,
                name: Pw,
                description: Uw,
                apiVersion: qw.pack.manifest.apiVersion,
                files: (0, jw.r)(qw.pack.files),
                keepCircleShadows: !0 === qw.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(Fw)).byteLength > 1024 * Dw.O) Jw(lw("shaderPackListing:publishTooBig", {
                kilobytes: String(Dw.O)
              }));
              else {
                Rw(!0), Jw(null);
                try {
                  Aw(await Qw.e.publishShaderPack(dw, Fw))
                } catch (uw) {
                  console.error("Failed to publish the shader pack", uw), Jw((0, gw.C)(uw, lw, "shaderPackListing:publishFailed"))
                } finally {
                  Rw(!1)
                }
              }
            }()
          },
          children: [(0, nw.jsx)(pw.b, {
            name: "upload"
          }), " ", lw(sw ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function aw(ww) {
      var Pw;
      let {
        picked: Uw
      } = ww;
      const {
        t: Fw
      } = (0, hw.F)(), {
        validation: Dw
      } = Uw;
      if (null === Dw) return (0, nw.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: Fw("shaderPackListing:publishUnchecked")
      });
      if (!Dw.ok) {
        const {
          forWarnings: ww,
          errors: Pw,
          warnings: Uw
        } = (0, Zw.e)(Dw);
        return (0, nw.jsxs)(nw.Fragment, {
          children: [(0, nw.jsxs)("div", {
            className: "ShaderPackPublishNote Error",
            children: [(0, nw.jsx)(pw.b, {
              name: "triangle-exclamation"
            }), " ", Fw(ww ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
          }), (0, nw.jsx)(tw.e, {
            diagnostics: Pw,
            more: Dw.moreErrors,
            t: Fw
          }), (0, nw.jsx)(tw.i, {
            className: "ShaderPackPublishNote Warning",
            label: "shaderPack:notEveryBrowser",
            diagnostics: Uw,
            t: Fw
          })]
        })
      }
      return (0, nw.jsxs)(nw.Fragment, {
        children: [(0, nw.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, nw.jsx)(pw.b, {
            name: "circle-check"
          }), " ", Fw("shaderPackListing:publishReady")]
        }), (0, nw.jsx)(tw.i, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:offInStrict",
          diagnostics: Dw.offInStrict,
          t: Fw
        }), (0, nw.jsx)(tw.i, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:notEveryBrowser",
          diagnostics: null !== (Pw = Dw.warnings) && void 0 !== Pw ? Pw : [],
          t: Fw
        })]
      })
    }
  },
  9657: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Kw,
      i: () => Qw,
      k: () => tw
    });
    var Fw = Uw(5696),
      Dw = Uw(9659),
      uw = Uw(9664),
      jw = Uw(5770),
      pw = Uw(836);
    const ow = 100,
      Lw = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function Kw(ww) {
      var Pw;
      const Uw = null !== (Pw = ww.warnings) && void 0 !== Pw ? Pw : [],
        Fw = ww.errors.length > 0 && 0 === ww.moreErrors && ww.errors.every((ww => null !== ww.file && Lw.some((Pw => ww.message.includes(Pw))) && Uw.some((Pw => Pw.file === ww.file && Pw.line === ww.line))));
      return Fw ? {
        forWarnings: Fw,
        errors: Uw,
        warnings: []
      } : {
        forWarnings: Fw,
        errors: ww.errors,
        warnings: Uw
      }
    }

    function tw(ww, Pw, Uw) {
      let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, pw.A)();
      return ew(ww, ww.fC(Pw, (0, jw.shaderPackTextures)()), Uw, Fw)
    }
    async function ew(ww, Pw, Uw, Dw) {
      if (Pw.errors.length > 0) return hw(ww, Pw.errors, Pw);
      const uw = await
      function(ww) {
        return (0, pw.c)(ww, "validate the shader pack")
      }(Dw);
      if (!uw) return null;
      if (void 0 !== Uw && (0, Fw.n)(Uw)) return hw(ww, [], Pw);
      const jw = await async function(ww) {
        try {
          return await ww.requestDevice()
        } catch (Pw) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", Pw), null
        }
      }(uw);
      if (!jw) return null;
      let ow = !1;
      jw.lost.then((() => {
        ow = !0
      }));
      try {
        const Uw = await Promise.all(Pw.validationModules.map((Pw => async function(ww, Pw, Uw) {
          Pw.pushErrorScope("validation");
          const Fw = Pw.createShaderModule({
              code: Uw.code
            }),
            Dw = Pw.popErrorScope(),
            {
              messages: uw
            } = await Fw.getCompilationInfo(),
            jw = uw.filter((ww => "error" === ww.type)).map((Pw => ww.mapValidationMessage(Uw, Pw))),
            pw = await Dw;
          pw && 0 === jw.length && jw.push({
            file: null,
            line: 0,
            message: pw.message,
            variants: [Uw.key]
          });
          return jw
        }(ww, jw, Pw))));
        return ow ? null : hw(ww, ww.zC(Uw.flat()), Pw)
      } catch (Lw) {
        return console.error("Couldn't validate the shader pack on WebGPU.", Lw), null
      } finally {
        jw.destroy()
      }
    }
    async function Qw(ww, Pw) {
      var Uw, Fw;
      let ow = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => Pw.fC((0, uw.storedShaderPackFiles)(ww), (0, jw.shaderPackTextures)());
      if (!(0, uw.shaderPackNeedsCheck)(ww, Pw) || (0, uw.isOtherApiVersion)(ww) || null !== (Uw = ww.validation) && void 0 !== Uw && Uw.failedInGame) return ww;
      const Lw = await ew(Pw, ow(), (0, Dw.shippedPresetOf)(ww), (0, pw.A)());
      if (!Lw) return ww;
      const Kw = !1 === (null === (Fw = ww.validation) || void 0 === Fw ? void 0 : Fw.ok) && !ww.validation.fromRecheck,
        tw = {
          ...ww,
          validation: Kw ? Lw : {
            ...Lw,
            fromRecheck: !0
          }
        };
      return await (0, uw.replaceShaderPack)(ww, tw, Pw) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), tw
    }

    function hw(ww, Pw, Uw) {
      return {
        headerVersion: (0, uw.pageShaderPackValidationVersion)(ww),
        ok: 0 === Pw.length,
        errors: Pw.slice(0, ow),
        moreErrors: Math.max(0, Pw.length - ow),
        offInStrict: Uw.offInStrict,
        warnings: Uw.warnings
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);