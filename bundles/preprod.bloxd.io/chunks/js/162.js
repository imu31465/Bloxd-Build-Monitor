export const id = 162;
export const ids = [162, 167, 206];
export const modules = {
  8867: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Yk,
      f: () => Vk
    });
    var Xk = Ck(62),
      Sk = Ck(2007),
      Tk = Ck(1510),
      wk = Ck(116),
      ik = Ck(6703),
      Gk = Ck(1402);

    function Vk() {
      return !(0, wk.isMobile)()
    }

    function Yk(kk) {
      let {
        disabled: ek,
        openFolderPicker: Ck,
        onFiles: wk
      } = kk;
      const {
        t: Yk
      } = (0, Tk.D)(), dk = (0, Xk.useRef)(null);
      return (0, Gk.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, Gk.jsx)("input", {
          ref: dk,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(kk) {
            const ek = Array.from(kk.target.files);
            kk.target.value = "", wk(ek)
          }
        }), Vk() && (0, Gk.jsx)(Sk.d, {
          disabled: ek,
          onClick: Ck,
          children: Yk("general:chooseFolder")
        }), (0, Gk.jsx)(Sk.d, {
          disabled: ek,
          onClick: () => {
            (0, ik.g)(dk.current)
          },
          children: Yk("general:chooseZip")
        })]
      })
    }
  },
  11154: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => ik,
      d: () => Gk
    });
    var Xk = Ck(1917),
      Sk = Ck(8853),
      Tk = Ck(1402);
    const wk = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function ik(kk) {
      let {
        diagnostics: ek,
        more: Ck = 0,
        t: Xk
      } = kk;
      return (0, Tk.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [ek.map(((kk, ek) => {
          const Ck = (0, Sk.f)(kk),
            ik = function(kk, ek) {
              const Ck = (0, Sk.b)(null !== kk && void 0 !== kk ? kk : []);
              if (0 === Ck.length) return null;
              return Ck.map((kk => kk.map((kk => ek(wk[kk]))).join(", "))).join("; ")
            }(kk.variants, Xk);
          return (0, Tk.jsxs)("li", {
            children: [Ck && (0, Tk.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: Ck
            }), kk.message, ik && (0, Tk.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: Xk("shaderPack:onlyIn", {
                variants: ik
              })
            })]
          }, ek)
        })), Ck > 0 && (0, Tk.jsx)("li", {
          children: Xk("shaderPack:moreErrors", {
            count: String(Ck)
          })
        })]
      })
    }

    function Gk(kk) {
      let {
        className: ek,
        label: Ck,
        diagnostics: Sk,
        t: wk
      } = kk;
      return 0 === Sk.length ? null : (0, Tk.jsxs)(Tk.Fragment, {
        children: [(0, Tk.jsxs)("div", {
          className: ek,
          children: [(0, Tk.jsx)(Xk.c, {
            name: "triangle-exclamation"
          }), " ", wk(Ck)]
        }), (0, Tk.jsx)(ik, {
          diagnostics: Sk,
          t: wk
        })]
      })
    }
  },
  11156: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Jk,
      d: () => Pk
    });
    var Xk = Ck(62),
      Sk = Ck(1363),
      Tk = Ck.n(Sk),
      wk = Ck(8803),
      ik = Ck(2019),
      Gk = Ck(1917),
      Vk = Ck(1510),
      Yk = Ck(11162),
      dk = Ck(6782),
      uk = Ck(8853),
      Kk = Ck(8867),
      Qk = Ck(1402);

    function Jk(kk) {
      let {
        busy: ek,
        disabled: Ck,
        onFiles: Xk,
        footer: Sk
      } = kk;
      const {
        t: Yk
      } = (0, Vk.D)(), {
        getRootProps: dk,
        getInputProps: uk,
        isDragActive: Jk,
        open: Pk
      } = (0, wk.c)({
        onDrop: Xk,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Ck
      });
      return (0, Qk.jsxs)("div", {
        ...dk({
          className: Tk()("ShaderPackDropZone", {
            ActiveDrag: Jk,
            Disabled: Ck
          })
        }),
        children: [(0, Qk.jsx)("input", {
          ...uk({
            webkitdirectory: "true"
          })
        }), (0, Qk.jsxs)("div", {
          className: "ShaderPackDropZoneBody",
          children: [ek && (0, Qk.jsx)(ik.b, {}), !ek && (0, Qk.jsxs)(Qk.Fragment, {
            children: [(0, Qk.jsx)("div", {
              className: "ShaderPackDropZoneIcon",
              children: (0, Qk.jsx)(Gk.c, {
                name: "up-from-bracket"
              })
            }), (0, Qk.jsx)("div", {
              className: "ShaderPackDropZoneInstructions",
              children: Yk((0, Kk.f)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
            }), (0, Qk.jsx)(Kk.e, {
              disabled: Ck,
              openFolderPicker: Pk,
              onFiles: Xk
            })]
          })]
        }), Sk && (0, Qk.jsx)("div", {
          className: "ShaderPackDropZoneFooter",
          onDrop: kk => {
            kk.preventDefault()
          },
          children: Sk
        })]
      })
    }

    function Pk(kk) {
      const {
        t: ek
      } = (0, Vk.D)(), [Ck, Sk] = (0, Xk.useState)(!1), [Tk, wk] = (0, Xk.useState)(null), ik = (0, Xk.useRef)(!1);
      return {
        loading: Ck,
        error: Tk,
        setError: wk,
        onFiles: async function(Ck) {
          if (!ik.current) {
            ik.current = !0, Sk(!0), wk(null);
            try {
              await kk(await (0, Yk.b)(Ck))
            } catch (Xk) {
              Xk instanceof dk.c ? wk((0, uk.i)(ek, Xk.translationKey, Xk.params)) : (console.error("Failed to load the shader pack", Xk), wk(ek("shaderPack:unexpectedError")))
            } finally {
              ik.current = !1, Sk(!1)
            }
          }
        }
      }
    }
  },
  8853: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => ik,
      f: () => wk,
      i: () => Tk
    });
    var Xk = Ck(8856);
    const Sk = [kk => kk.strict ? "strict" : "nonStrict", kk => kk.program];

    function Tk(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Xk = {};
      for (const Sk in Ck) Xk[Sk] = `\0${Sk}\0`;
      return kk(ek, Xk).replace(/\0(\w+)\0/g, ((kk, ek) => Ck[ek]))
    }

    function wk(kk) {
      return null === kk.file ? null : kk.line > 0 ? `${kk.file}:${kk.line}` : kk.file
    }

    function ik(kk) {
      const ek = new Map(kk.map((kk => [Gk(kk).join("."), kk])));
      if (0 === ek.size) return [];
      const Ck = Yk([...ek.values()]);
      return 0 === Ck[0].length ? [] : Ck
    }

    function Gk(kk) {
      return Sk.map((ek => ek(kk)))
    }
    const Vk = Sk.map((kk => new Set(Xk.c.map(kk)).size));

    function Yk(kk) {
      const ek = Sk.map((ek => new Set(kk.map(ek)))),
        Ck = ek.reduce(((kk, ek) => kk * ek.size), 1),
        Xk = ek.every(((kk, ek) => 1 === kk.size || kk.size === Vk[ek]));
      if (Ck === kk.length && Xk) return [Sk.filter(((kk, Ck) => 1 === ek[Ck].size)).map((ek => ek(kk[0])))];
      let Tk = null;
      for (let wk = 0; wk < Sk.length; wk++) {
        if (1 === ek[wk].size) continue;
        const Ck = dk(kk, Sk[wk]).flatMap(Yk);
        (null === Tk || Ck.length < Tk.length) && (Tk = Ck)
      }
      return Tk
    }

    function dk(kk, ek) {
      const Ck = new Map;
      for (const Sk of kk) {
        var Xk;
        const kk = ek(Sk);
        Ck.set(kk, [...null !== (Xk = Ck.get(kk)) && void 0 !== Xk ? Xk : [], Sk])
      }
      return [...Ck.values()]
    }
  },
  11211: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => uk
    });
    var Xk = Ck(62),
      Sk = Ck(11114),
      Tk = Ck(1510),
      wk = Ck(11109),
      ik = Ck(1402);
    const Gk = "\ue000",
      Vk = "\ue001",
      Yk = new RegExp(`([${Gk}${Vk}])`);

    function dk(kk) {
      let {
        href: ek,
        text: Ck
      } = kk;
      return (0, ik.jsx)("a", {
        className: "ShaderPackHelpLink",
        href: ek,
        target: "_blank",
        rel: "noopener noreferrer",
        children: Ck
      })
    }

    function uk(kk) {
      let {
        className: ek
      } = kk;
      const {
        t: Ck
      } = (0, Tk.D)(), uk = Ck("shaderPackListing:bloxdhubHelp", {
        site: Gk,
        docs: Vk
      }).split(Yk);
      return (0, ik.jsx)("p", {
        className: ek,
        children: uk.map(((kk, ek) => kk === Gk ? (0, ik.jsx)(dk, {
          href: Sk.i,
          text: Sk.e
        }, ek) : kk === Vk ? (0, ik.jsx)(dk, {
          href: wk.b,
          text: Ck("shaderPackListing:docsLinkText")
        }, ek) : (0, ik.jsx)(Xk.Fragment, {
          children: kk
        }, ek)))
      })
    }
  },
  11152: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      ShaderPackPublishForm: () => yk
    });
    var Xk = Ck(62),
      Sk = Ck(11114),
      Tk = Ck(733),
      wk = Ck(8863),
      ik = Ck(1917),
      Gk = Ck(2007),
      Vk = Ck(2391),
      Yk = Ck(1414),
      dk = Ck(11154),
      uk = Ck(11156),
      Kk = Ck(2058),
      Qk = Ck(1510),
      Jk = Ck(11167),
      Pk = Ck(11187),
      xk = Ck(11109),
      ck = Ck(11211),
      Ak = Ck(1402);

    function yk(kk) {
      var ek, Ck, dk;
      let {
        existing: yk,
        onPublished: Rk
      } = kk;
      const {
        t: lk
      } = (0, Qk.D)(), {
        userContext: pk,
        isUserContextUpdating: nk
      } = (0, Yk.b)(), [fk, Zk] = (0, Xk.useState)(null), [ak, qk] = (0, Xk.useState)(0), [bk, rk] = (0, Xk.useState)(null !== (ek = null === yk || void 0 === yk ? void 0 : yk.name) && void 0 !== ek ? ek : ""), Mk = (0, Xk.useRef)(bk), jk = (0, Xk.useRef)(""), Lk = kk => {
        Mk.current = kk, rk(kk)
      }, [zk, hk] = (0, Xk.useState)(null !== (Ck = null === yk || void 0 === yk ? void 0 : yk.description) && void 0 !== Ck ? Ck : ""), Dk = (0, Xk.useRef)(zk), Ek = (0, Xk.useRef)(""), sk = kk => {
        Dk.current = kk, hk(kk)
      }, [Ik, tk] = (0, Xk.useState)(!1), {
        loading: Wk,
        error: Hk,
        setError: vk,
        onFiles: mk
      } = (0, uk.d)((async kk => {
        const ek = await (0, Jk.loadPageShaderPackCompiler)();
        if (!ek) return void vk(lk("shaderPack:compilerUnavailable"));
        const Ck = await (0, Pk.j)(ek, kk.files);
        if (Zk({
            pack: kk,
            validation: Ck,
            sourceBytes: (0, wk.D)(kk.files)
          }), !yk) {
          var Xk;
          if ("" !== Mk.current.trim() && Mk.current !== jk.current || (jk.current = (0, Sk.bb)(kk.manifest.name.trim(), Sk.O), Lk(jk.current)), "" === Dk.current.trim() || Dk.current === Ek.current) Ek.current = (0, Sk.bb)((null !== (Xk = kk.manifest.description) && void 0 !== Xk ? Xk : "").trim(), Sk.C), sk(Ek.current);
          qk((kk => kk + 1))
        }
      })), Ok = !nk && !pk.isLoggedIn() && !Tk.c.offlineMode, gk = bk.trim(), Nk = gk.length < Sk.R, Bk = null !== fk && !1 !== (null === (dk = fk.validation) || void 0 === dk ? void 0 : dk.ok) && !Wk && !Nk && !Ok && !nk;
      return (0, Ak.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, Ak.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: yk ? lk("shaderPackListing:uploadIntro", {
            minutes: String(Sk.V / 6e4)
          }) : lk("shaderPackListing:publishIntro")
        }), (0, Ak.jsx)(ck.d, {
          className: "ShaderPackPublishIntro"
        }), Ok && (0, Ak.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: lk("shaderPackListing:publishNeedsLogin")
        }), (0, Ak.jsx)(uk.b, {
          busy: Wk,
          disabled: Wk || Ik,
          onFiles: kk => {
            Zk(null), mk(kk)
          }
        }), fk && (0, Ak.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, Ak.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: fk.pack.manifest.name
          }), (0, Ak.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [lk("shaderPackListing:sizeValue", {
              kilobytes: String((0, xk.I)(fk.sourceBytes))
            }), " \xb7", " ", lk("shaderPackListing:filesValue", {
              files: String(fk.pack.files.length)
            })]
          }), (0, Ak.jsx)(Uk, {
            picked: fk
          })]
        }), !yk && (0, Ak.jsxs)(Ak.Fragment, {
          children: [(0, Ak.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, Ak.jsx)("span", {
              children: lk("general:name")
            }), (0, Ak.jsx)(Vk.c, {
              className: "ShaderPackPublishInput",
              defaultValue: bk,
              maxLength: Sk.O,
              onValueChange: Lk
            }, ak), fk && Nk && (0, Ak.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: lk("shaderPackListing:nameTooShort", {
                min: String(Sk.R)
              })
            })]
          }), (0, Ak.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, Ak.jsx)("span", {
              children: lk("general:description")
            }), (0, Ak.jsx)(Vk.c, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: zk,
              maxLength: Sk.C,
              onValueChange: sk,
              useTextarea: !0
            }, ak)]
          })]
        }), Hk && (0, Ak.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: Hk
        }), (0, Ak.jsxs)(Gk.i, {
          className: "ShaderPackPublishButton",
          disabled: !Bk,
          loading: Ik,
          onClick: () => {
            !async function() {
              var kk;
              if (!fk) return;
              const {
                name: ek,
                description: Ck
              } = null !== yk && void 0 !== yk ? yk : {
                name: gk,
                description: zk.trim()
              }, Xk = {
                packId: null !== (kk = null === yk || void 0 === yk ? void 0 : yk.packId) && void 0 !== kk ? kk : null,
                name: ek,
                description: Ck,
                apiVersion: fk.pack.manifest.apiVersion,
                files: (0, wk.z)(fk.pack.files),
                keepCircleShadows: !0 === fk.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(Xk)).byteLength > 1024 * Sk._) vk(lk("shaderPackListing:publishTooBig", {
                kilobytes: String(Sk._)
              }));
              else {
                tk(!0), vk(null);
                try {
                  Rk(await Kk.c.publishShaderPack(pk, Xk))
                } catch (Tk) {
                  console.error("Failed to publish the shader pack", Tk), vk((0, xk.t)(Tk, lk, "shaderPackListing:publishFailed"))
                } finally {
                  tk(!1)
                }
              }
            }()
          },
          children: [(0, Ak.jsx)(ik.c, {
            name: "upload"
          }), " ", lk(yk ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function Uk(kk) {
      var ek;
      let {
        picked: Ck
      } = kk;
      const {
        t: Xk
      } = (0, Qk.D)(), {
        validation: Sk
      } = Ck;
      if (null === Sk) return (0, Ak.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: Xk("shaderPackListing:publishUnchecked")
      });
      if (!Sk.ok) {
        const {
          forWarnings: kk,
          errors: ek,
          warnings: Ck
        } = (0, Pk.c)(Sk);
        return (0, Ak.jsxs)(Ak.Fragment, {
          children: [(0, Ak.jsxs)("div", {
            className: "ShaderPackPublishNote Error",
            children: [(0, Ak.jsx)(ik.c, {
              name: "triangle-exclamation"
            }), " ", Xk(kk ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
          }), (0, Ak.jsx)(dk.b, {
            diagnostics: ek,
            more: Sk.moreErrors,
            t: Xk
          }), (0, Ak.jsx)(dk.d, {
            className: "ShaderPackPublishNote Warning",
            label: "shaderPack:notEveryBrowser",
            diagnostics: Ck,
            t: Xk
          })]
        })
      }
      return (0, Ak.jsxs)(Ak.Fragment, {
        children: [(0, Ak.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, Ak.jsx)(ik.c, {
            name: "circle-check"
          }), " ", Xk("shaderPackListing:publishReady")]
        }), (0, Ak.jsx)(dk.d, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:offInStrict",
          diagnostics: Sk.offInStrict,
          t: Xk
        }), (0, Ak.jsx)(dk.d, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:notEveryBrowser",
          diagnostics: null !== (ek = Sk.warnings) && void 0 !== ek ? ek : [],
          t: Xk
        })]
      })
    }
  },
  8856: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Xk.k,
      c: () => Sk,
      e: () => Xk.p
    });
    var Xk = Ck(8863);
    const Sk = [!1, !0].flatMap((kk => ["terrain", "liquid", "model", "sky"].map((ek => ({
      strict: kk,
      program: ek
    })))))
  },
  11176: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => wk,
      shaderPackTextures: () => ik
    });
    var Xk = Ck(8863);
    let Sk = null,
      Tk = null;

    function wk() {
      return Tk ??= Promise.all([Ck.e(102), Ck.e(178)]).then((() => Ck(44566))).then((kk => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: ek,
          textureNameToIndex: Ck,
          textureAnimationData: Tk
        } = kk;
        return Sk ??= (0, Xk.m)(Ck, Tk, ek), Sk
      })), Tk
    }

    function ik() {
      if (null === Sk) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return Sk
    }
  },
  11187: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Yk,
      f: () => Kk,
      j: () => dk
    });
    var Xk = Ck(6471),
      Sk = Ck(11193),
      Tk = Ck(11200),
      wk = Ck(11176),
      ik = Ck(775);
    const Gk = 100,
      Vk = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function Yk(kk) {
      var ek;
      const Ck = null !== (ek = kk.warnings) && void 0 !== ek ? ek : [],
        Xk = kk.errors.length > 0 && 0 === kk.moreErrors && kk.errors.every((kk => null !== kk.file && Vk.some((ek => kk.message.includes(ek))) && Ck.some((ek => ek.file === kk.file && ek.line === kk.line))));
      return Xk ? {
        forWarnings: Xk,
        errors: Ck,
        warnings: []
      } : {
        forWarnings: Xk,
        errors: kk.errors,
        warnings: Ck
      }
    }

    function dk(kk, ek, Ck) {
      let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, ik.z)();
      return uk(kk, kk.Wm(ek, (0, wk.shaderPackTextures)()), Ck, Xk)
    }
    async function uk(kk, ek, Ck, Sk) {
      if (ek.errors.length > 0) return Qk(kk, ek.errors, ek);
      const Tk = await
      function(kk) {
        return (0, ik.e)(kk, "validate the shader pack")
      }(Sk);
      if (!Tk) return null;
      if (void 0 !== Ck && (0, Xk.v)(Ck)) return Qk(kk, [], ek);
      const wk = await async function(kk) {
        try {
          return await kk.requestDevice()
        } catch (ek) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", ek), null
        }
      }(Tk);
      if (!wk) return null;
      let Gk = !1;
      wk.lost.then((() => {
        Gk = !0
      }));
      try {
        const Ck = await Promise.all(ek.validationModules.map((ek => async function(kk, ek, Ck) {
          ek.pushErrorScope("validation");
          const Xk = ek.createShaderModule({
              code: Ck.code
            }),
            Sk = ek.popErrorScope(),
            {
              messages: Tk
            } = await Xk.getCompilationInfo(),
            wk = Tk.filter((kk => "error" === kk.type)).map((ek => kk.mapValidationMessage(Ck, ek))),
            ik = await Sk;
          ik && 0 === wk.length && wk.push({
            file: null,
            line: 0,
            message: ik.message,
            variants: [Ck.key]
          });
          return wk
        }(kk, wk, ek))));
        return Gk ? null : Qk(kk, kk.kN(Ck.flat()), ek)
      } catch (Vk) {
        return console.error("Couldn't validate the shader pack on WebGPU.", Vk), null
      } finally {
        wk.destroy()
      }
    }
    async function Kk(kk, ek) {
      var Ck, Xk;
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => ek.Wm((0, Tk.storedShaderPackFiles)(kk), (0, wk.shaderPackTextures)());
      if (!(0, Tk.shaderPackNeedsCheck)(kk, ek) || (0, Tk.isOtherApiVersion)(kk) || null !== (Ck = kk.validation) && void 0 !== Ck && Ck.failedInGame) return kk;
      const Vk = await uk(ek, Gk(), (0, Sk.shippedPresetOf)(kk), (0, ik.z)());
      if (!Vk) return kk;
      const Yk = !1 === (null === (Xk = kk.validation) || void 0 === Xk ? void 0 : Xk.ok) && !kk.validation.fromRecheck,
        dk = {
          ...kk,
          validation: Yk ? Vk : {
            ...Vk,
            fromRecheck: !0
          }
        };
      return await (0, Tk.replaceShaderPack)(kk, dk, ek) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), dk
    }

    function Qk(kk, ek, Ck) {
      return {
        headerVersion: (0, Tk.pageShaderPackValidationVersion)(kk),
        ok: 0 === ek.length,
        errors: ek.slice(0, Gk),
        moreErrors: Math.max(0, ek.length - Gk),
        offInStrict: Ck.offInStrict,
        warnings: Ck.warnings
      }
    }
  },
  8863: (kk, ek, Ck) => {
    Ck.d(ek, {
      D: () => uk,
      d: () => ik,
      h: () => wk,
      k: () => Xk,
      m: () => Jk,
      o: () => dk,
      p: () => Sk,
      t: () => Tk,
      w: () => Vk,
      z: () => Yk
    });
    const Xk = 5;

    function Sk(kk) {
      return kk === Xk
    }

    function Tk(kk) {
      return [...kk.features]
    }
    const wk = 262144,
      ik = 256,
      Gk = 256;

    function Vk(kk) {
      if ("object" !== typeof kk || null === kk || Array.isArray(kk)) return "The pack has no files.";
      const ek = [];
      for (const [Ck, Xk] of Object.entries(kk)) {
        if ("string" !== typeof Xk) return `${Ck} isn't text.`;
        ek.push({
          path: Ck,
          source: Xk
        })
      }
      return ek.sort(((kk, ek) => dk(kk.path, ek.path))),
        function(kk) {
          if (0 === kk.length) return "The pack has no .wgsl files.";
          if (kk.length > ik) return `The pack has more than ${ik} .wgsl files.`;
          const ek = new Set;
          for (const {
              path: Ck
            }
            of kk) {
            const kk = Kk(Ck);
            if (null !== kk) return kk;
            if (ek.has(Ck)) return `The pack has two files at ${Ck}.`;
            ek.add(Ck)
          }
          return uk(kk) > wk ? `The pack's .wgsl files are over ${wk/1024} KB in total.` : null
        }(ek) ?? ek
    }

    function Yk(kk) {
      const ek = {};
      for (const Ck of kk) ek[Ck.path] = Ck.source;
      return ek
    }

    function dk(kk, ek) {
      return kk < ek ? -1 : kk > ek ? 1 : 0
    }

    function uk(kk) {
      const ek = new TextEncoder;
      let Ck = 0;
      for (const {
          source: Xk
        }
        of kk) Ck += ek.encode(Xk).byteLength;
      return Ck
    }

    function Kk(kk) {
      if (!kk.toLowerCase().endsWith(".wgsl")) return `${kk} isn't a .wgsl file.`;
      if (kk.length > Gk) return `A file path is over ${Gk} characters.`;
      if (kk.includes("\\") || /[\u0000-\u001f]/.test(kk)) return `${kk} isn't a valid file path.`;
      return kk.split("/").some((kk => "" === kk || "." === kk || ".." === kk)) ? `${kk} isn't a valid file path.` : null
    }
    const Qk = /^(.*)\[rot\[([1-4])$/;

    function Jk(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const Xk = new Map;
      ek.forEach(((kk, ek) => {
        let {
          numAnimStates: Ck,
          animStartIdx: Sk
        } = kk;
        for (let Tk = 1; Tk < Ck; Tk++) Xk.set(Sk + Tk - 1, ek)
      }));
      const Sk = Object.entries(kk),
        Tk = new Map;
      for (const [Jk, Pk] of Sk) {
        const kk = Qk.exec(Jk);
        "1" === kk?.[2] && Tk.set(kk[1], Pk + 1)
      }
      const wk = kk => {
          const ek = Qk.exec(kk);
          return ek && Tk.has(ek[1]) ? {
            root: ek[1],
            rotation: Number(ek[2]) - 1
          } : null
        },
        ik = new Set(Sk.map((kk => {
          let [ek] = kk;
          return wk(ek)?.root ?? ek
        }))),
        Gk = (kk, Ck) => {
          const Xk = kk.replace(/_?0$/, "");
          return (ek[Ck]?.numAnimStates ?? 0) > 1 && !ik.has(Xk) ? Xk : kk
        },
        Vk = new Map;
      for (const [Qk, Jk] of Sk) Vk.set(Jk, Gk(wk(Qk)?.root ?? Qk, Jk));
      const Yk = Sk.reduce(((kk, ek) => {
          let [, Ck] = ek;
          return Math.max(kk, Ck + 1)
        }), 0),
        dk = Array.from({
          length: Yk
        }, ((kk, ek) => ({
          id: ek + 1,
          rotation: 0
        }))),
        uk = new Map,
        Kk = new Map;
      for (const [Qk, Jk] of Sk) {
        const kk = wk(Qk),
          ek = Xk.get(Jk);
        if (void 0 !== ek) {
          const Ck = Vk.get(ek);
          Kk.set(Qk, {
            name: Qk,
            texture: Ck,
            kind: "frame"
          }), kk && !Kk.has(kk.root) && Kk.set(kk.root, {
            name: kk.root,
            texture: Ck,
            kind: "frame"
          });
          continue
        }
        const Ck = Vk.get(Jk),
          Sk = kk?.root ?? Qk;
        if (Ck !== Sk && Kk.set(Sk, {
            name: Sk,
            texture: Ck,
            kind: "frame"
          }), kk) {
          const ek = Tk.get(kk.root);
          dk[Jk] = {
            id: ek,
            rotation: kk.rotation
          }, uk.set(Ck, ek), Kk.set(Qk, {
            name: Qk,
            texture: Ck,
            kind: "rotation"
          })
        } else uk.set(Ck, Jk + 1)
      }
      for (const Qk of uk.keys()) Kk.delete(Qk);
      for (const [Qk, Jk] of Ck) {
        const kk = uk.get(Jk);
        void 0 === kk || uk.has(Qk) || (uk.set(Qk, kk), Kk.delete(Qk))
      }
      return {
        named: [...uk].sort(((kk, ek) => {
          let [Ck] = kk, [Xk] = ek;
          return Ck < Xk ? -1 : Ck > Xk ? 1 : 0
        })).map((kk => {
          let [ek, Ck] = kk;
          return {
            name: ek,
            id: Ck
          }
        })),
        aliases: [...Kk.values()],
        layers: dk
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);