export const id = 165;
export const ids = [165];
export const modules = {
  8048: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Uk,
      e: () => yk
    });
    var rk = jk(76),
      Yk = jk(1970),
      Qk = jk(1528),
      wk = jk(117),
      Tk = jk(6111),
      ck = jk(1413);

    function yk() {
      return !(0, wk.isMobile)()
    }

    function Uk(kk) {
      let {
        disabled: Rk,
        openFolderPicker: jk,
        onFiles: wk
      } = kk;
      const {
        t: Uk
      } = (0, Qk.D)(), Ak = (0, rk.useRef)(null);
      return (0, ck.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, ck.jsx)("input", {
          ref: Ak,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(kk) {
            const Rk = Array.from(kk.target.files);
            kk.target.value = "", wk(Rk)
          }
        }), yk() && (0, ck.jsx)(Yk.d, {
          disabled: Rk,
          onClick: jk,
          children: Uk("general:chooseFolder")
        }), (0, ck.jsx)(Yk.d, {
          disabled: Rk,
          onClick: () => {
            (0, Tk.e)(Ak.current)
          },
          children: Uk("general:chooseZip")
        })]
      })
    }
  },
  10093: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Tk,
      i: () => ck
    });
    var rk = jk(1867),
      Yk = jk(8041),
      Qk = jk(1413);
    const wk = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function Tk(kk) {
      let {
        diagnostics: Rk,
        more: jk = 0,
        t: rk
      } = kk;
      return (0, Qk.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [Rk.map(((kk, Rk) => {
          const jk = (0, Yk.h)(kk),
            Tk = function(kk, Rk) {
              const jk = (0, Yk.d)(null !== kk && void 0 !== kk ? kk : []);
              if (0 === jk.length) return null;
              return jk.map((kk => kk.map((kk => Rk(wk[kk]))).join(", "))).join("; ")
            }(kk.variants, rk);
          return (0, Qk.jsxs)("li", {
            children: [jk && (0, Qk.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: jk
            }), kk.message, Tk && (0, Qk.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: rk("shaderPack:onlyIn", {
                variants: Tk
              })
            })]
          }, Rk)
        })), jk > 0 && (0, Qk.jsx)("li", {
          children: rk("shaderPack:moreErrors", {
            count: String(jk)
          })
        })]
      })
    }

    function ck(kk) {
      let {
        className: Rk,
        label: jk,
        diagnostics: Yk,
        t: wk
      } = kk;
      return 0 === Yk.length ? null : (0, Qk.jsxs)(Qk.Fragment, {
        children: [(0, Qk.jsxs)("div", {
          className: Rk,
          children: [(0, Qk.jsx)(rk.e, {
            name: "triangle-exclamation"
          }), " ", wk(jk)]
        }), (0, Qk.jsx)(Tk, {
          diagnostics: Yk,
          t: wk
        })]
      })
    }
  },
  10102: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Lk,
      h: () => Dk
    });
    var rk = jk(76),
      Yk = jk(1383),
      Qk = jk.n(Yk),
      wk = jk(7986),
      Tk = jk(1982),
      ck = jk(1867),
      yk = jk(1528),
      Uk = jk(10109),
      Ak = jk(6178),
      Ck = jk(8041),
      Ek = jk(8048),
      Gk = jk(1413);

    function Lk(kk) {
      let {
        busy: Rk,
        disabled: jk,
        onFiles: rk,
        footer: Yk
      } = kk;
      const {
        t: Uk
      } = (0, yk.D)(), {
        getRootProps: Ak,
        getInputProps: Ck,
        isDragActive: Lk,
        open: Dk
      } = (0, wk.e)({
        onDrop: rk,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: jk
      });
      return (0, Gk.jsxs)("div", {
        ...Ak({
          className: Qk()("ShaderPackDropZone", {
            ActiveDrag: Lk,
            Disabled: jk
          })
        }),
        children: [(0, Gk.jsx)("input", {
          ...Ck({
            webkitdirectory: "true"
          })
        }), (0, Gk.jsxs)("div", {
          className: "ShaderPackDropZoneBody",
          children: [Rk && (0, Gk.jsx)(Tk.c, {}), !Rk && (0, Gk.jsxs)(Gk.Fragment, {
            children: [(0, Gk.jsx)("div", {
              className: "ShaderPackDropZoneIcon",
              children: (0, Gk.jsx)(ck.e, {
                name: "up-from-bracket"
              })
            }), (0, Gk.jsx)("div", {
              className: "ShaderPackDropZoneInstructions",
              children: Uk((0, Ek.e)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
            }), (0, Gk.jsx)(Ek.c, {
              disabled: jk,
              openFolderPicker: Dk,
              onFiles: rk
            })]
          })]
        }), Yk && (0, Gk.jsx)("div", {
          className: "ShaderPackDropZoneFooter",
          onDrop: kk => {
            kk.preventDefault()
          },
          children: Yk
        })]
      })
    }

    function Dk(kk) {
      const {
        t: Rk
      } = (0, yk.D)(), [jk, Yk] = (0, rk.useState)(!1), [Qk, wk] = (0, rk.useState)(null), Tk = (0, rk.useRef)(!1);
      return {
        loading: jk,
        error: Qk,
        setError: wk,
        onFiles: async function(jk) {
          if (!Tk.current) {
            Tk.current = !0, Yk(!0), wk(null);
            try {
              await kk(await (0, Uk.c)(jk))
            } catch (rk) {
              rk instanceof Ak.b ? wk((0, Ck.k)(Rk, rk.translationKey, rk.params)) : (console.error("Failed to load the shader pack", rk), wk(Rk("shaderPack:unexpectedError")))
            } finally {
              Tk.current = !1, Yk(!1)
            }
          }
        }
      }
    }
  },
  8041: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Tk,
      h: () => wk,
      k: () => Qk
    });
    var rk = jk(5754);
    const Yk = [kk => kk.strict ? "strict" : "nonStrict", kk => kk.program];

    function Qk(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const rk = {};
      for (const Yk in jk) rk[Yk] = `\0${Yk}\0`;
      return kk(Rk, rk).replace(/\0(\w+)\0/g, ((kk, Rk) => jk[Rk]))
    }

    function wk(kk) {
      return null === kk.file ? null : kk.line > 0 ? `${kk.file}:${kk.line}` : kk.file
    }

    function Tk(kk) {
      const Rk = new Map(kk.map((kk => [ck(kk).join("."), kk])));
      if (0 === Rk.size) return [];
      const jk = Uk([...Rk.values()]);
      return 0 === jk[0].length ? [] : jk
    }

    function ck(kk) {
      return Yk.map((Rk => Rk(kk)))
    }
    const yk = Yk.map((kk => new Set(rk.i.map(kk)).size));

    function Uk(kk) {
      const Rk = Yk.map((Rk => new Set(kk.map(Rk)))),
        jk = Rk.reduce(((kk, Rk) => kk * Rk.size), 1),
        rk = Rk.every(((kk, Rk) => 1 === kk.size || kk.size === yk[Rk]));
      if (jk === kk.length && rk) return [Yk.filter(((kk, jk) => 1 === Rk[jk].size)).map((Rk => Rk(kk[0])))];
      let Qk = null;
      for (let wk = 0; wk < Yk.length; wk++) {
        if (1 === Rk[wk].size) continue;
        const jk = Ak(kk, Yk[wk]).flatMap(Uk);
        (null === Qk || jk.length < Qk.length) && (Qk = jk)
      }
      return Qk
    }

    function Ak(kk, Rk) {
      const jk = new Map;
      for (const Yk of kk) {
        var rk;
        const kk = Rk(Yk);
        jk.set(kk, [...null !== (rk = jk.get(kk)) && void 0 !== rk ? rk : [], Yk])
      }
      return [...jk.values()]
    }
  },
  10150: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Ck
    });
    var rk = jk(76),
      Yk = jk(7891),
      Qk = jk(1528),
      wk = jk(7887),
      Tk = jk(1413);
    const ck = "\ue000",
      yk = "\ue001",
      Uk = new RegExp(`([${ck}${yk}])`);

    function Ak(kk) {
      let {
        href: Rk,
        text: jk
      } = kk;
      return (0, Tk.jsx)("a", {
        className: "ShaderPackHelpLink",
        href: Rk,
        target: "_blank",
        rel: "noopener noreferrer",
        children: jk
      })
    }

    function Ck(kk) {
      let {
        className: Rk
      } = kk;
      const {
        t: jk
      } = (0, Qk.D)(), Ck = jk("shaderPackListing:bloxdhubHelp", {
        site: ck,
        docs: yk
      }).split(Uk);
      return (0, Tk.jsx)("p", {
        className: Rk,
        children: Ck.map(((kk, Rk) => kk === ck ? (0, Tk.jsx)(Ak, {
          href: Yk.i,
          text: Yk.c
        }, Rk) : kk === yk ? (0, Tk.jsx)(Ak, {
          href: wk.e,
          text: jk("shaderPackListing:docsLinkText")
        }, Rk) : (0, Tk.jsx)(rk.Fragment, {
          children: kk
        }, Rk)))
      })
    }
  },
  10088: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      ShaderPackPublishForm: () => dk
    });
    var rk = jk(76),
      Yk = jk(7891),
      Qk = jk(429),
      wk = jk(5760),
      Tk = jk(1867),
      ck = jk(1970),
      yk = jk(2307),
      Uk = jk(1454),
      Ak = jk(10093),
      Ck = jk(10102),
      Ek = jk(2015),
      Gk = jk(1528),
      Lk = jk(10111),
      Dk = jk(10133),
      bk = jk(7887),
      Bk = jk(10150),
      Ik = jk(1413);

    function dk(kk) {
      var Rk, jk, Ak;
      let {
        existing: dk,
        onPublished: Sk
      } = kk;
      const {
        t: qk
      } = (0, Gk.D)(), {
        userContext: nk,
        isUserContextUpdating: Kk
      } = (0, Uk.d)(), [ak, pk] = (0, rk.useState)(null), [zk, Fk] = (0, rk.useState)(0), [Hk, Zk] = (0, rk.useState)(null !== (Rk = null === dk || void 0 === dk ? void 0 : dk.name) && void 0 !== Rk ? Rk : ""), tk = (0, rk.useRef)(Hk), Xk = (0, rk.useRef)(""), xk = kk => {
        tk.current = kk, Zk(kk)
      }, [Jk, Nk] = (0, rk.useState)(null !== (jk = null === dk || void 0 === dk ? void 0 : dk.description) && void 0 !== jk ? jk : ""), vk = (0, rk.useRef)(Jk), fk = (0, rk.useRef)(""), ik = kk => {
        vk.current = kk, Nk(kk)
      }, [Vk, sk] = (0, rk.useState)(!1), {
        loading: uk,
        error: Pk,
        setError: mk,
        onFiles: hk
      } = (0, Ck.h)((async kk => {
        const Rk = await (0, Lk.loadPageShaderPackCompiler)();
        if (!Rk) return void mk(qk("shaderPack:compilerUnavailable"));
        const jk = await (0, Dk.j)(Rk, kk.files);
        if (pk({
            pack: kk,
            validation: jk,
            sourceBytes: (0, wk.y)(kk.files)
          }), !dk) {
          var rk;
          if ("" !== tk.current.trim() && tk.current !== Xk.current || (Xk.current = (0, Yk.ab)(kk.manifest.name.trim(), Yk.F), xk(Xk.current)), "" === vk.current.trim() || vk.current === fk.current) fk.current = (0, Yk.ab)((null !== (rk = kk.manifest.description) && void 0 !== rk ? rk : "").trim(), Yk.x), ik(fk.current);
          Fk((kk => kk + 1))
        }
      })), gk = !Kk && !nk.isLoggedIn() && !Qk.b.offlineMode, ek = Hk.trim(), Wk = ek.length < Yk.I, Ok = null !== ak && !1 !== (null === (Ak = ak.validation) || void 0 === Ak ? void 0 : Ak.ok) && !uk && !Wk && !gk && !Kk;
      return (0, Ik.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, Ik.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: dk ? qk("shaderPackListing:uploadIntro", {
            minutes: String(Yk.P / 6e4)
          }) : qk("shaderPackListing:publishIntro")
        }), (0, Ik.jsx)(Bk.d, {
          className: "ShaderPackPublishIntro"
        }), gk && (0, Ik.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: qk("shaderPackListing:publishNeedsLogin")
        }), (0, Ik.jsx)(Ck.e, {
          busy: uk,
          disabled: uk || Vk,
          onFiles: kk => {
            pk(null), hk(kk)
          }
        }), ak && (0, Ik.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, Ik.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: ak.pack.manifest.name
          }), (0, Ik.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [qk("shaderPackListing:sizeValue", {
              kilobytes: String((0, bk.U)(ak.sourceBytes))
            }), " \xb7", " ", qk("shaderPackListing:filesValue", {
              files: String(ak.pack.files.length)
            })]
          }), (0, Ik.jsx)(lk, {
            picked: ak
          })]
        }), !dk && (0, Ik.jsxs)(Ik.Fragment, {
          children: [(0, Ik.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, Ik.jsx)("span", {
              children: qk("general:name")
            }), (0, Ik.jsx)(yk.d, {
              className: "ShaderPackPublishInput",
              defaultValue: Hk,
              maxLength: Yk.F,
              onValueChange: xk
            }, zk), ak && Wk && (0, Ik.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: qk("shaderPackListing:nameTooShort", {
                min: String(Yk.I)
              })
            })]
          }), (0, Ik.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, Ik.jsx)("span", {
              children: qk("general:description")
            }), (0, Ik.jsx)(yk.d, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: Jk,
              maxLength: Yk.x,
              onValueChange: ik,
              useTextarea: !0
            }, zk)]
          })]
        }), Pk && (0, Ik.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: Pk
        }), (0, Ik.jsxs)(ck.j, {
          className: "ShaderPackPublishButton",
          disabled: !Ok,
          loading: Vk,
          onClick: () => {
            !async function() {
              var kk;
              if (!ak) return;
              const {
                name: Rk,
                description: jk
              } = null !== dk && void 0 !== dk ? dk : {
                name: ek,
                description: Jk.trim()
              }, rk = {
                packId: null !== (kk = null === dk || void 0 === dk ? void 0 : dk.packId) && void 0 !== kk ? kk : null,
                name: Rk,
                description: jk,
                apiVersion: ak.pack.manifest.apiVersion,
                files: (0, wk.x)(ak.pack.files),
                keepCircleShadows: !0 === ak.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(rk)).byteLength > 1024 * Yk.Y) mk(qk("shaderPackListing:publishTooBig", {
                kilobytes: String(Yk.Y)
              }));
              else {
                sk(!0), mk(null);
                try {
                  Sk(await Ek.d.publishShaderPack(nk, rk))
                } catch (Qk) {
                  console.error("Failed to publish the shader pack", Qk), mk((0, bk.D)(Qk, qk, "shaderPackListing:publishFailed"))
                } finally {
                  sk(!1)
                }
              }
            }()
          },
          children: [(0, Ik.jsx)(Tk.e, {
            name: "upload"
          }), " ", qk(dk ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function lk(kk) {
      var Rk;
      let {
        picked: jk
      } = kk;
      const {
        t: rk
      } = (0, Gk.D)(), {
        validation: Yk
      } = jk;
      if (null === Yk) return (0, Ik.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: rk("shaderPackListing:publishUnchecked")
      });
      if (!Yk.ok) {
        const {
          forWarnings: kk,
          errors: Rk,
          warnings: jk
        } = (0, Dk.b)(Yk);
        return (0, Ik.jsxs)(Ik.Fragment, {
          children: [(0, Ik.jsxs)("div", {
            className: "ShaderPackPublishNote Error",
            children: [(0, Ik.jsx)(Tk.e, {
              name: "triangle-exclamation"
            }), " ", rk(kk ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
          }), (0, Ik.jsx)(Ak.e, {
            diagnostics: Rk,
            more: Yk.moreErrors,
            t: rk
          }), (0, Ik.jsx)(Ak.i, {
            className: "ShaderPackPublishNote Warning",
            label: "shaderPack:notEveryBrowser",
            diagnostics: jk,
            t: rk
          })]
        })
      }
      return (0, Ik.jsxs)(Ik.Fragment, {
        children: [(0, Ik.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, Ik.jsx)(Tk.e, {
            name: "circle-check"
          }), " ", rk("shaderPackListing:publishReady")]
        }), (0, Ik.jsx)(Ak.i, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:offInStrict",
          diagnostics: Yk.offInStrict,
          t: rk
        }), (0, Ik.jsx)(Ak.i, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:notEveryBrowser",
          diagnostics: null !== (Rk = Yk.warnings) && void 0 !== Rk ? Rk : [],
          t: rk
        })]
      })
    }
  },
  10133: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Uk,
      f: () => Ek,
      j: () => Ak
    });
    var rk = jk(5727),
      Yk = jk(10138),
      Qk = jk(10144),
      wk = jk(5810),
      Tk = jk(798);
    const ck = 100,
      yk = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function Uk(kk) {
      var Rk;
      const jk = null !== (Rk = kk.warnings) && void 0 !== Rk ? Rk : [],
        rk = kk.errors.length > 0 && 0 === kk.moreErrors && kk.errors.every((kk => null !== kk.file && yk.some((Rk => kk.message.includes(Rk))) && jk.some((Rk => Rk.file === kk.file && Rk.line === kk.line))));
      return rk ? {
        forWarnings: rk,
        errors: jk,
        warnings: []
      } : {
        forWarnings: rk,
        errors: kk.errors,
        warnings: jk
      }
    }

    function Ak(kk, Rk, jk) {
      let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Tk.F)();
      return Ck(kk, kk.lN(Rk, (0, wk.shaderPackTextures)()), jk, rk)
    }
    async function Ck(kk, Rk, jk, Yk) {
      if (Rk.errors.length > 0) return Gk(kk, Rk.errors, Rk);
      const Qk = await
      function(kk) {
        return (0, Tk.d)(kk, "validate the shader pack")
      }(Yk);
      if (!Qk) return null;
      if (void 0 !== jk && (0, rk.r)(jk)) return Gk(kk, [], Rk);
      const wk = await async function(kk) {
        try {
          return await kk.requestDevice()
        } catch (Rk) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", Rk), null
        }
      }(Qk);
      if (!wk) return null;
      let ck = !1;
      wk.lost.then((() => {
        ck = !0
      }));
      try {
        const jk = await Promise.all(Rk.validationModules.map((Rk => async function(kk, Rk, jk) {
          Rk.pushErrorScope("validation");
          const rk = Rk.createShaderModule({
              code: jk.code
            }),
            Yk = Rk.popErrorScope(),
            {
              messages: Qk
            } = await rk.getCompilationInfo(),
            wk = Qk.filter((kk => "error" === kk.type)).map((Rk => kk.mapValidationMessage(jk, Rk))),
            Tk = await Yk;
          Tk && 0 === wk.length && wk.push({
            file: null,
            line: 0,
            message: Tk.message,
            variants: [jk.key]
          });
          return wk
        }(kk, wk, Rk))));
        return ck ? null : Gk(kk, kk.qN(jk.flat()), Rk)
      } catch (yk) {
        return console.error("Couldn't validate the shader pack on WebGPU.", yk), null
      } finally {
        wk.destroy()
      }
    }
    async function Ek(kk, Rk) {
      var jk, rk;
      let ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => Rk.lN((0, Qk.storedShaderPackFiles)(kk), (0, wk.shaderPackTextures)());
      if (!(0, Qk.shaderPackNeedsCheck)(kk, Rk) || (0, Qk.isOtherApiVersion)(kk) || null !== (jk = kk.validation) && void 0 !== jk && jk.failedInGame) return kk;
      const yk = await Ck(Rk, ck(), (0, Yk.shippedPresetOf)(kk), (0, Tk.F)());
      if (!yk) return kk;
      const Uk = !1 === (null === (rk = kk.validation) || void 0 === rk ? void 0 : rk.ok) && !kk.validation.fromRecheck,
        Ak = {
          ...kk,
          validation: Uk ? yk : {
            ...yk,
            fromRecheck: !0
          }
        };
      return await (0, Qk.replaceShaderPack)(kk, Ak, Rk) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), Ak
    }

    function Gk(kk, Rk, jk) {
      return {
        headerVersion: (0, Qk.pageShaderPackValidationVersion)(kk),
        ok: 0 === Rk.length,
        errors: Rk.slice(0, ck),
        moreErrors: Math.max(0, Rk.length - ck),
        offInStrict: jk.offInStrict,
        warnings: jk.warnings
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);