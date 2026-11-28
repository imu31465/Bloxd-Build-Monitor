export const id = 135;
export const ids = [135];
export const modules = {
  6048: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => iJ,
      e: () => FJ
    });
    var eJ = cJ(45),
      sJ = cJ(1536),
      nJ = cJ(1201),
      WJ = cJ(80),
      PJ = cJ(4438),
      xJ = cJ(1317);

    function FJ() {
      return !(0, WJ.isMobile)()
    }

    function iJ(JJ) {
      let {
        disabled: ZJ,
        openFolderPicker: cJ,
        onFiles: WJ
      } = JJ;
      const {
        t: iJ
      } = (0, nJ.y)(), hJ = (0, eJ.useRef)(null);
      return (0, xJ.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, xJ.jsx)("input", {
          ref: hJ,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(JJ) {
            const ZJ = Array.from(JJ.target.files);
            JJ.target.value = "", WJ(ZJ)
          }
        }), FJ() && (0, xJ.jsx)(sJ.e, {
          disabled: ZJ,
          onClick: cJ,
          children: iJ("general:chooseFolder")
        }), (0, xJ.jsx)(sJ.e, {
          disabled: ZJ,
          onClick: () => {
            (0, PJ.f)(hJ.current)
          },
          children: iJ("general:chooseZip")
        })]
      })
    }
  },
  6036: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => PJ,
      e: () => WJ,
      g: () => nJ
    });
    var eJ = cJ(6039);
    const sJ = [JJ => JJ.strict ? "strict" : "nonStrict", JJ => JJ.program];

    function nJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const eJ = {};
      for (const sJ in cJ) eJ[sJ] = `\0${sJ}\0`;
      return JJ(ZJ, eJ).replace(/\0(\w+)\0/g, ((JJ, ZJ) => cJ[ZJ]))
    }

    function WJ(JJ) {
      return null === JJ.file ? null : JJ.line > 0 ? `${JJ.file}:${JJ.line}` : JJ.file
    }

    function PJ(JJ) {
      const ZJ = new Map(JJ.map((JJ => [xJ(JJ).join("."), JJ])));
      if (0 === ZJ.size) return [];
      const cJ = iJ([...ZJ.values()]);
      return 0 === cJ[0].length ? [] : cJ
    }

    function xJ(JJ) {
      return sJ.map((ZJ => ZJ(JJ)))
    }
    const FJ = sJ.map((JJ => new Set(eJ.e.map(JJ)).size));

    function iJ(JJ) {
      const ZJ = sJ.map((ZJ => new Set(JJ.map(ZJ)))),
        cJ = ZJ.reduce(((JJ, ZJ) => JJ * ZJ.size), 1),
        eJ = ZJ.every(((JJ, ZJ) => 1 === JJ.size || JJ.size === FJ[ZJ]));
      if (cJ === JJ.length && eJ) return [sJ.filter(((JJ, cJ) => 1 === ZJ[cJ].size)).map((ZJ => ZJ(JJ[0])))];
      let nJ = null;
      for (let WJ = 0; WJ < sJ.length; WJ++) {
        if (1 === ZJ[WJ].size) continue;
        const cJ = hJ(JJ, sJ[WJ]).flatMap(iJ);
        (null === nJ || cJ.length < nJ.length) && (nJ = cJ)
      }
      return nJ
    }

    function hJ(JJ, ZJ) {
      const cJ = new Map;
      for (const sJ of JJ) {
        var eJ;
        const JJ = ZJ(sJ);
        cJ.set(JJ, [...null !== (eJ = cJ.get(JJ)) && void 0 !== eJ ? eJ : [], sJ])
      }
      return [...cJ.values()]
    }
  },
  7668: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      ShaderPackPublishForm: () => jJ
    });
    var eJ = cJ(45),
      sJ = cJ(7638),
      nJ = cJ(194),
      WJ = cJ(6045),
      PJ = cJ(1409),
      xJ = cJ(1536),
      FJ = cJ(1803),
      iJ = cJ(1138),
      hJ = cJ(7674),
      SJ = cJ(7678),
      RJ = cJ(1591),
      CJ = cJ(1201),
      tJ = cJ(7683),
      gJ = cJ(7717),
      pJ = cJ(7630),
      qJ = cJ(1317);

    function jJ(JJ) {
      var ZJ, cJ, hJ;
      let {
        existing: jJ,
        onPublished: wJ
      } = JJ;
      const {
        t: AJ
      } = (0, CJ.y)(), {
        userContext: bJ,
        isUserContextUpdating: EJ
      } = (0, iJ.b)(), [HJ, aJ] = (0, eJ.useState)(null), [vJ, zJ] = (0, eJ.useState)(0), [QJ, VJ] = (0, eJ.useState)(null !== (ZJ = null === jJ || void 0 === jJ ? void 0 : jJ.name) && void 0 !== ZJ ? ZJ : ""), GJ = (0, eJ.useRef)(QJ), kJ = (0, eJ.useRef)(""), dJ = JJ => {
        GJ.current = JJ, VJ(JJ)
      }, [MJ, YJ] = (0, eJ.useState)(null !== (cJ = null === jJ || void 0 === jJ ? void 0 : jJ.description) && void 0 !== cJ ? cJ : ""), uJ = (0, eJ.useRef)(MJ), OJ = (0, eJ.useRef)(""), KJ = JJ => {
        uJ.current = JJ, YJ(JJ)
      }, [lJ, NJ] = (0, eJ.useState)(!1), {
        loading: yJ,
        error: DJ,
        setError: BJ,
        onFiles: rJ
      } = (0, SJ.f)((async JJ => {
        const ZJ = await (0, tJ.loadPageShaderPackCompiler)();
        if (!ZJ) return void BJ(AJ("shaderPack:compilerUnavailable"));
        const cJ = await (0, gJ.g)(ZJ, JJ.files);
        if (aJ({
            pack: JJ,
            validation: cJ,
            sourceBytes: (0, WJ.t)(JJ.files)
          }), !jJ) {
          var eJ;
          if ("" !== GJ.current.trim() && GJ.current !== kJ.current || (kJ.current = (0, sJ.N)(JJ.manifest.name.trim(), sJ.z), dJ(kJ.current)), "" === uJ.current.trim() || uJ.current === OJ.current) OJ.current = (0, sJ.N)((null !== (eJ = JJ.manifest.description) && void 0 !== eJ ? eJ : "").trim(), sJ.p), KJ(OJ.current);
          zJ((JJ => JJ + 1))
        }
      })), mJ = !EJ && !bJ.isLoggedIn() && !nJ.b.offlineMode, fJ = QJ.trim(), XJ = fJ.length < sJ.C, UJ = null !== HJ && !1 !== (null === (hJ = HJ.validation) || void 0 === hJ ? void 0 : hJ.ok) && !yJ && !XJ && !mJ && !EJ;
      return (0, qJ.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, qJ.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: jJ ? AJ("shaderPackListing:uploadIntro", {
            minutes: String(sJ.G / 6e4)
          }) : AJ("shaderPackListing:publishIntro")
        }), (0, qJ.jsx)(LJ, {}), mJ && (0, qJ.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: AJ("shaderPackListing:publishNeedsLogin")
        }), (0, qJ.jsx)(SJ.b, {
          busy: yJ,
          disabled: yJ || lJ,
          onFiles: JJ => {
            aJ(null), rJ(JJ)
          }
        }), HJ && (0, qJ.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, qJ.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: HJ.pack.manifest.name
          }), (0, qJ.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [AJ("shaderPackListing:sizeValue", {
              kilobytes: String((0, pJ.S)(HJ.sourceBytes))
            }), " \xb7", " ", AJ("shaderPackListing:filesValue", {
              files: String(HJ.pack.files.length)
            })]
          }), (0, qJ.jsx)(IJ, {
            picked: HJ
          })]
        }), !jJ && (0, qJ.jsxs)(qJ.Fragment, {
          children: [(0, qJ.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, qJ.jsx)("span", {
              children: AJ("general:name")
            }), (0, qJ.jsx)(FJ.d, {
              className: "ShaderPackPublishInput",
              defaultValue: QJ,
              maxLength: sJ.z,
              onValueChange: dJ
            }, vJ), HJ && XJ && (0, qJ.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: AJ("shaderPackListing:nameTooShort", {
                min: String(sJ.C)
              })
            })]
          }), (0, qJ.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, qJ.jsx)("span", {
              children: AJ("general:description")
            }), (0, qJ.jsx)(FJ.d, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: MJ,
              maxLength: sJ.p,
              onValueChange: KJ,
              useTextarea: !0
            }, vJ)]
          })]
        }), DJ && (0, qJ.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: DJ
        }), (0, qJ.jsxs)(xJ.o, {
          className: "ShaderPackPublishButton",
          disabled: !UJ,
          loading: lJ,
          onClick: () => {
            !async function() {
              var JJ;
              if (!HJ) return;
              const {
                name: ZJ,
                description: cJ
              } = null !== jJ && void 0 !== jJ ? jJ : {
                name: fJ,
                description: MJ.trim()
              }, eJ = {
                packId: null !== (JJ = null === jJ || void 0 === jJ ? void 0 : jJ.packId) && void 0 !== JJ ? JJ : null,
                name: ZJ,
                description: cJ,
                apiVersion: HJ.pack.manifest.apiVersion,
                files: (0, WJ.r)(HJ.pack.files),
                keepCircleShadows: !0 === HJ.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(eJ)).byteLength > 1024 * sJ.K) BJ(AJ("shaderPackListing:publishTooBig", {
                kilobytes: String(sJ.K)
              }));
              else {
                NJ(!0), BJ(null);
                try {
                  wJ(await RJ.b.publishShaderPack(bJ, eJ))
                } catch (nJ) {
                  console.error("Failed to publish the shader pack", nJ), BJ((0, pJ.A)(nJ, AJ, "shaderPackListing:publishFailed"))
                } finally {
                  NJ(!1)
                }
              }
            }()
          },
          children: [(0, qJ.jsx)(PJ.e, {
            name: "upload"
          }), " ", AJ(jJ ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function IJ(JJ) {
      let {
        picked: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, CJ.y)(), {
        validation: eJ
      } = ZJ;
      return null === eJ ? (0, qJ.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: cJ("shaderPackListing:publishUnchecked")
      }) : eJ.ok ? (0, qJ.jsxs)(qJ.Fragment, {
        children: [(0, qJ.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, qJ.jsx)(PJ.e, {
            name: "circle-check"
          }), " ", cJ("shaderPackListing:publishReady")]
        }), eJ.offInStrict.length > 0 && (0, qJ.jsxs)(qJ.Fragment, {
          children: [(0, qJ.jsxs)("div", {
            className: "ShaderPackPublishNote Warning",
            children: [(0, qJ.jsx)(PJ.e, {
              name: "triangle-exclamation"
            }), " ", cJ("shaderPack:offInStrict")]
          }), (0, qJ.jsx)(hJ.d, {
            diagnostics: eJ.offInStrict,
            t: cJ
          })]
        })]
      }) : (0, qJ.jsxs)(qJ.Fragment, {
        children: [(0, qJ.jsxs)("div", {
          className: "ShaderPackPublishNote Error",
          children: [(0, qJ.jsx)(PJ.e, {
            name: "triangle-exclamation"
          }), " ", cJ("shaderPackListing:publishHasErrors")]
        }), (0, qJ.jsx)(hJ.d, {
          diagnostics: eJ.errors,
          more: eJ.moreErrors,
          t: cJ
        })]
      })
    }
    const wJ = "\0";

    function LJ() {
      const {
        t: JJ
      } = (0, CJ.y)(), [ZJ, cJ] = JJ("shaderPackListing:bloxdhubHelp", {
        site: wJ
      }).split(wJ);
      return (0, qJ.jsxs)("p", {
        className: "ShaderPackPublishIntro",
        children: [ZJ, (0, qJ.jsx)("a", {
          className: "ShaderPackPublishLink",
          href: sJ.h,
          target: "_blank",
          rel: "noopener noreferrer",
          children: sJ.c
        }), cJ]
      })
    }
  },
  6039: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => eJ.j,
      e: () => sJ,
      g: () => eJ.n
    });
    var eJ = cJ(6045);
    const sJ = [!1, !0].flatMap((JJ => ["terrain", "liquid", "model"].map((ZJ => ({
      strict: JJ,
      program: ZJ
    })))))
  },
  6045: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => PJ,
      g: () => WJ,
      j: () => eJ,
      k: () => tJ,
      l: () => hJ,
      n: () => sJ,
      o: () => nJ,
      q: () => FJ,
      r: () => iJ,
      t: () => SJ
    });
    const eJ = 5;

    function sJ(JJ) {
      return JJ === eJ
    }

    function nJ(JJ) {
      return [...JJ.features]
    }
    const WJ = 262144,
      PJ = 256,
      xJ = 256;

    function FJ(JJ) {
      if ("object" !== typeof JJ || null === JJ || Array.isArray(JJ)) return "The pack has no files.";
      const ZJ = [];
      for (const [cJ, eJ] of Object.entries(JJ)) {
        if ("string" !== typeof eJ) return `${cJ} isn't text.`;
        ZJ.push({
          path: cJ,
          source: eJ
        })
      }
      return ZJ.sort(((JJ, ZJ) => hJ(JJ.path, ZJ.path))),
        function(JJ) {
          if (0 === JJ.length) return "The pack has no .wgsl files.";
          if (JJ.length > PJ) return `The pack has more than ${PJ} .wgsl files.`;
          const ZJ = new Set;
          for (const {
              path: cJ
            }
            of JJ) {
            const JJ = RJ(cJ);
            if (null !== JJ) return JJ;
            if (ZJ.has(cJ)) return `The pack has two files at ${cJ}.`;
            ZJ.add(cJ)
          }
          return SJ(JJ) > WJ ? `The pack's .wgsl files are over ${WJ/1024} KB in total.` : null
        }(ZJ) ?? ZJ
    }

    function iJ(JJ) {
      const ZJ = {};
      for (const cJ of JJ) ZJ[cJ.path] = cJ.source;
      return ZJ
    }

    function hJ(JJ, ZJ) {
      return JJ < ZJ ? -1 : JJ > ZJ ? 1 : 0
    }

    function SJ(JJ) {
      const ZJ = new TextEncoder;
      let cJ = 0;
      for (const {
          source: eJ
        }
        of JJ) cJ += ZJ.encode(eJ).byteLength;
      return cJ
    }

    function RJ(JJ) {
      if (!JJ.toLowerCase().endsWith(".wgsl")) return `${JJ} isn't a .wgsl file.`;
      if (JJ.length > xJ) return `A file path is over ${xJ} characters.`;
      if (JJ.includes("\\") || /[\u0000-\u001f]/.test(JJ)) return `${JJ} isn't a valid file path.`;
      return JJ.split("/").some((JJ => "" === JJ || "." === JJ || ".." === JJ)) ? `${JJ} isn't a valid file path.` : null
    }
    const CJ = /^(.*)\[rot\[([1-4])$/;

    function tJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const eJ = new Map;
      ZJ.forEach(((JJ, ZJ) => {
        let {
          numAnimStates: cJ,
          animStartIdx: sJ
        } = JJ;
        for (let nJ = 1; nJ < cJ; nJ++) eJ.set(sJ + nJ - 1, ZJ)
      }));
      const sJ = Object.entries(JJ),
        nJ = new Map;
      for (const [tJ, gJ] of sJ) {
        const JJ = CJ.exec(tJ);
        "1" === JJ?.[2] && nJ.set(JJ[1], gJ + 1)
      }
      const WJ = JJ => {
          const ZJ = CJ.exec(JJ);
          return ZJ && nJ.has(ZJ[1]) ? {
            root: ZJ[1],
            rotation: Number(ZJ[2]) - 1
          } : null
        },
        PJ = new Set(sJ.map((JJ => {
          let [ZJ] = JJ;
          return WJ(ZJ)?.root ?? ZJ
        }))),
        xJ = (JJ, cJ) => {
          const eJ = JJ.replace(/_?0$/, "");
          return (ZJ[cJ]?.numAnimStates ?? 0) > 1 && !PJ.has(eJ) ? eJ : JJ
        },
        FJ = new Map;
      for (const [CJ, tJ] of sJ) FJ.set(tJ, xJ(WJ(CJ)?.root ?? CJ, tJ));
      const iJ = sJ.reduce(((JJ, ZJ) => {
          let [, cJ] = ZJ;
          return Math.max(JJ, cJ + 1)
        }), 0),
        hJ = Array.from({
          length: iJ
        }, ((JJ, ZJ) => ({
          id: ZJ + 1,
          rotation: 0
        }))),
        SJ = new Map,
        RJ = new Map;
      for (const [CJ, tJ] of sJ) {
        const JJ = WJ(CJ),
          ZJ = eJ.get(tJ);
        if (void 0 !== ZJ) {
          const cJ = FJ.get(ZJ);
          RJ.set(CJ, {
            name: CJ,
            texture: cJ,
            kind: "frame"
          }), JJ && !RJ.has(JJ.root) && RJ.set(JJ.root, {
            name: JJ.root,
            texture: cJ,
            kind: "frame"
          });
          continue
        }
        const cJ = FJ.get(tJ),
          sJ = JJ?.root ?? CJ;
        if (cJ !== sJ && RJ.set(sJ, {
            name: sJ,
            texture: cJ,
            kind: "frame"
          }), JJ) {
          const ZJ = nJ.get(JJ.root);
          hJ[tJ] = {
            id: ZJ,
            rotation: JJ.rotation
          }, SJ.set(cJ, ZJ), RJ.set(CJ, {
            name: CJ,
            texture: cJ,
            kind: "rotation"
          })
        } else SJ.set(cJ, tJ + 1)
      }
      for (const CJ of SJ.keys()) RJ.delete(CJ);
      for (const [CJ, tJ] of cJ) {
        const JJ = SJ.get(tJ);
        void 0 === JJ || SJ.has(CJ) || (SJ.set(CJ, JJ), RJ.delete(CJ))
      }
      return {
        named: [...SJ].sort(((JJ, ZJ) => {
          let [cJ] = JJ, [eJ] = ZJ;
          return cJ < eJ ? -1 : cJ > eJ ? 1 : 0
        })).map((JJ => {
          let [ZJ, cJ] = JJ;
          return {
            name: ZJ,
            id: cJ
          }
        })),
        aliases: [...RJ.values()],
        layers: hJ
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);