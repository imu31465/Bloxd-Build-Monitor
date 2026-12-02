export const id = 133;
export const ids = [133];
export const modules = {
  6482: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => ZV,
      g: () => jV
    });
    var tV = PV(70),
      pV = PV(1736),
      fV = PV(1338),
      IV = PV(112),
      SV = PV(4945),
      gV = PV(1452);

    function jV() {
      return !(0, IV.isMobile)()
    }

    function ZV(VV) {
      let {
        disabled: XV,
        openFolderPicker: PV,
        onFiles: IV
      } = VV;
      const {
        t: ZV
      } = (0, fV.F)(), cV = (0, tV.useRef)(null);
      return (0, gV.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, gV.jsx)("input", {
          ref: cV,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(VV) {
            const XV = Array.from(VV.target.files);
            VV.target.value = "", IV(XV)
          }
        }), jV() && (0, gV.jsx)(pV.d, {
          disabled: XV,
          onClick: PV,
          children: ZV("general:chooseFolder")
        }), (0, gV.jsx)(pV.d, {
          disabled: XV,
          onClick: () => {
            (0, SV.g)(cV.current)
          },
          children: ZV("general:chooseZip")
        })]
      })
    }
  },
  6476: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => SV,
      f: () => IV,
      i: () => fV
    });
    var tV = PV(4400);
    const pV = [VV => VV.strict ? "strict" : "nonStrict", VV => VV.program];

    function fV(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const tV = {};
      for (const pV in PV) tV[pV] = `\0${pV}\0`;
      return VV(XV, tV).replace(/\0(\w+)\0/g, ((VV, XV) => PV[XV]))
    }

    function IV(VV) {
      return null === VV.file ? null : VV.line > 0 ? `${VV.file}:${VV.line}` : VV.file
    }

    function SV(VV) {
      const XV = new Map(VV.map((VV => [gV(VV).join("."), VV])));
      if (0 === XV.size) return [];
      const PV = ZV([...XV.values()]);
      return 0 === PV[0].length ? [] : PV
    }

    function gV(VV) {
      return pV.map((XV => XV(VV)))
    }
    const jV = pV.map((VV => new Set(tV.d.map(VV)).size));

    function ZV(VV) {
      const XV = pV.map((XV => new Set(VV.map(XV)))),
        PV = XV.reduce(((VV, XV) => VV * XV.size), 1),
        tV = XV.every(((VV, XV) => 1 === VV.size || VV.size === jV[XV]));
      if (PV === VV.length && tV) return [pV.filter(((VV, PV) => 1 === XV[PV].size)).map((XV => XV(VV[0])))];
      let fV = null;
      for (let IV = 0; IV < pV.length; IV++) {
        if (1 === XV[IV].size) continue;
        const PV = cV(VV, pV[IV]).flatMap(ZV);
        (null === fV || PV.length < fV.length) && (fV = PV)
      }
      return fV
    }

    function cV(VV, XV) {
      const PV = new Map;
      for (const pV of VV) {
        var tV;
        const VV = XV(pV);
        PV.set(VV, [...null !== (tV = PV.get(VV)) && void 0 !== tV ? tV : [], pV])
      }
      return [...PV.values()]
    }
  },
  8076: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      ShaderPackPublishForm: () => sV
    });
    var tV = PV(70),
      pV = PV(8046),
      fV = PV(227),
      IV = PV(4408),
      SV = PV(1596),
      gV = PV(1736),
      jV = PV(1982),
      ZV = PV(1270),
      cV = PV(8082),
      bV = PV(8087),
      kV = PV(1786),
      LV = PV(1338),
      TV = PV(8105),
      wV = PV(8123),
      nV = PV(8043),
      eV = PV(1452);

    function sV(VV) {
      var XV, PV, cV;
      let {
        existing: sV,
        onPublished: UV
      } = VV;
      const {
        t: lV
      } = (0, LV.F)(), {
        userContext: EV,
        isUserContextUpdating: OV
      } = (0, ZV.d)(), [FV, KV] = (0, tV.useState)(null), [rV, WV] = (0, tV.useState)(0), [dV, aV] = (0, tV.useState)(null !== (XV = null === sV || void 0 === sV ? void 0 : sV.name) && void 0 !== XV ? XV : ""), iV = (0, tV.useRef)(dV), zV = (0, tV.useRef)(""), uV = VV => {
        iV.current = VV, aV(VV)
      }, [vV, DV] = (0, tV.useState)(null !== (PV = null === sV || void 0 === sV ? void 0 : sV.description) && void 0 !== PV ? PV : ""), BV = (0, tV.useRef)(vV), QV = (0, tV.useRef)(""), oV = VV => {
        BV.current = VV, DV(VV)
      }, [hV, qV] = (0, tV.useState)(!1), {
        loading: GV,
        error: JV,
        setError: NV,
        onFiles: RV
      } = (0, bV.g)((async VV => {
        const XV = await (0, TV.loadPageShaderPackCompiler)();
        if (!XV) return void NV(lV("shaderPack:compilerUnavailable"));
        const PV = await (0, wV.h)(XV, VV.files);
        if (KV({
            pack: VV,
            validation: PV,
            sourceBytes: (0, IV.A)(VV.files)
          }), !sV) {
          var tV;
          if ("" !== iV.current.trim() && iV.current !== zV.current || (zV.current = (0, pV.Y)(VV.manifest.name.trim(), pV.C), uV(zV.current)), "" === BV.current.trim() || BV.current === QV.current) QV.current = (0, pV.Y)((null !== (tV = VV.manifest.description) && void 0 !== tV ? tV : "").trim(), pV.q), oV(QV.current);
          WV((VV => VV + 1))
        }
      })), MV = !OV && !EV.isLoggedIn() && !fV.b.offlineMode, AV = dV.trim(), yV = AV.length < pV.E, xV = null !== FV && !1 !== (null === (cV = FV.validation) || void 0 === cV ? void 0 : cV.ok) && !GV && !yV && !MV && !OV;
      return (0, eV.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, eV.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: sV ? lV("shaderPackListing:uploadIntro", {
            minutes: String(pV.J / 6e4)
          }) : lV("shaderPackListing:publishIntro")
        }), (0, eV.jsx)(CV, {}), MV && (0, eV.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: lV("shaderPackListing:publishNeedsLogin")
        }), (0, eV.jsx)(bV.d, {
          busy: GV,
          disabled: GV || hV,
          onFiles: VV => {
            KV(null), RV(VV)
          }
        }), FV && (0, eV.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, eV.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: FV.pack.manifest.name
          }), (0, eV.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [lV("shaderPackListing:sizeValue", {
              kilobytes: String((0, nV.L)(FV.sourceBytes))
            }), " \xb7", " ", lV("shaderPackListing:filesValue", {
              files: String(FV.pack.files.length)
            })]
          }), (0, eV.jsx)(YV, {
            picked: FV
          })]
        }), !sV && (0, eV.jsxs)(eV.Fragment, {
          children: [(0, eV.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, eV.jsx)("span", {
              children: lV("general:name")
            }), (0, eV.jsx)(jV.c, {
              className: "ShaderPackPublishInput",
              defaultValue: dV,
              maxLength: pV.C,
              onValueChange: uV
            }, rV), FV && yV && (0, eV.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: lV("shaderPackListing:nameTooShort", {
                min: String(pV.E)
              })
            })]
          }), (0, eV.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, eV.jsx)("span", {
              children: lV("general:description")
            }), (0, eV.jsx)(jV.c, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: vV,
              maxLength: pV.q,
              onValueChange: oV,
              useTextarea: !0
            }, rV)]
          })]
        }), JV && (0, eV.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: JV
        }), (0, eV.jsxs)(gV.k, {
          className: "ShaderPackPublishButton",
          disabled: !xV,
          loading: hV,
          onClick: () => {
            !async function() {
              var VV;
              if (!FV) return;
              const {
                name: XV,
                description: PV
              } = null !== sV && void 0 !== sV ? sV : {
                name: AV,
                description: vV.trim()
              }, tV = {
                packId: null !== (VV = null === sV || void 0 === sV ? void 0 : sV.packId) && void 0 !== VV ? VV : null,
                name: XV,
                description: PV,
                apiVersion: FV.pack.manifest.apiVersion,
                files: (0, IV.x)(FV.pack.files),
                keepCircleShadows: !0 === FV.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(tV)).byteLength > 1024 * pV.U) NV(lV("shaderPackListing:publishTooBig", {
                kilobytes: String(pV.U)
              }));
              else {
                qV(!0), NV(null);
                try {
                  UV(await kV.e.publishShaderPack(EV, tV))
                } catch (fV) {
                  console.error("Failed to publish the shader pack", fV), NV((0, nV.v)(fV, lV, "shaderPackListing:publishFailed"))
                } finally {
                  qV(!1)
                }
              }
            }()
          },
          children: [(0, eV.jsx)(SV.e, {
            name: "upload"
          }), " ", lV(sV ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function YV(VV) {
      let {
        picked: XV
      } = VV;
      const {
        t: PV
      } = (0, LV.F)(), {
        validation: tV
      } = XV;
      return null === tV ? (0, eV.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: PV("shaderPackListing:publishUnchecked")
      }) : tV.ok ? (0, eV.jsxs)(eV.Fragment, {
        children: [(0, eV.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, eV.jsx)(SV.e, {
            name: "circle-check"
          }), " ", PV("shaderPackListing:publishReady")]
        }), tV.offInStrict.length > 0 && (0, eV.jsxs)(eV.Fragment, {
          children: [(0, eV.jsxs)("div", {
            className: "ShaderPackPublishNote Warning",
            children: [(0, eV.jsx)(SV.e, {
              name: "triangle-exclamation"
            }), " ", PV("shaderPack:offInStrict")]
          }), (0, eV.jsx)(cV.e, {
            diagnostics: tV.offInStrict,
            t: PV
          })]
        })]
      }) : (0, eV.jsxs)(eV.Fragment, {
        children: [(0, eV.jsxs)("div", {
          className: "ShaderPackPublishNote Error",
          children: [(0, eV.jsx)(SV.e, {
            name: "triangle-exclamation"
          }), " ", PV("shaderPackListing:publishHasErrors")]
        }), (0, eV.jsx)(cV.e, {
          diagnostics: tV.errors,
          more: tV.moreErrors,
          t: PV
        })]
      })
    }
    const UV = "\0";

    function CV() {
      const {
        t: VV
      } = (0, LV.F)(), [XV, PV] = VV("shaderPackListing:bloxdhubHelp", {
        site: UV
      }).split(UV);
      return (0, eV.jsxs)("p", {
        className: "ShaderPackPublishIntro",
        children: [XV, (0, eV.jsx)("a", {
          className: "ShaderPackPublishLink",
          href: pV.h,
          target: "_blank",
          rel: "noopener noreferrer",
          children: pV.b
        }), PV]
      })
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);