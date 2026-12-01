export const id = 133;
export const ids = [133];
export const modules = {
  6305: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Rr,
      e: () => Sr
    });
    var pr = tr(72),
      sr = tr(1678),
      Kr = tr(1317),
      Cr = tr(107),
      br = tr(4686),
      kr = tr(1423);

    function Sr() {
      return !(0, Cr.isMobile)()
    }

    function Rr(rr) {
      let {
        disabled: Lr,
        openFolderPicker: tr,
        onFiles: Cr
      } = rr;
      const {
        t: Rr
      } = (0, Kr.z)(), Nr = (0, pr.useRef)(null);
      return (0, kr.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, kr.jsx)("input", {
          ref: Nr,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(rr) {
            const Lr = Array.from(rr.target.files);
            rr.target.value = "", Cr(Lr)
          }
        }), Sr() && (0, kr.jsx)(sr.d, {
          disabled: Lr,
          onClick: tr,
          children: Rr("general:chooseFolder")
        }), (0, kr.jsx)(sr.d, {
          disabled: Lr,
          onClick: () => {
            (0, br.f)(Nr.current)
          },
          children: Rr("general:chooseZip")
        })]
      })
    }
  },
  6299: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => br,
      h: () => Cr,
      i: () => Kr
    });
    var pr = tr(4163);
    const sr = [rr => rr.strict ? "strict" : "nonStrict", rr => rr.program];

    function Kr(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const pr = {};
      for (const sr in tr) pr[sr] = `\0${sr}\0`;
      return rr(Lr, pr).replace(/\0(\w+)\0/g, ((rr, Lr) => tr[Lr]))
    }

    function Cr(rr) {
      return null === rr.file ? null : rr.line > 0 ? `${rr.file}:${rr.line}` : rr.file
    }

    function br(rr) {
      const Lr = new Map(rr.map((rr => [kr(rr).join("."), rr])));
      if (0 === Lr.size) return [];
      const tr = Rr([...Lr.values()]);
      return 0 === tr[0].length ? [] : tr
    }

    function kr(rr) {
      return sr.map((Lr => Lr(rr)))
    }
    const Sr = sr.map((rr => new Set(pr.h.map(rr)).size));

    function Rr(rr) {
      const Lr = sr.map((Lr => new Set(rr.map(Lr)))),
        tr = Lr.reduce(((rr, Lr) => rr * Lr.size), 1),
        pr = Lr.every(((rr, Lr) => 1 === rr.size || rr.size === Sr[Lr]));
      if (tr === rr.length && pr) return [sr.filter(((rr, tr) => 1 === Lr[tr].size)).map((Lr => Lr(rr[0])))];
      let Kr = null;
      for (let Cr = 0; Cr < sr.length; Cr++) {
        if (1 === Lr[Cr].size) continue;
        const tr = Nr(rr, sr[Cr]).flatMap(Rr);
        (null === Kr || tr.length < Kr.length) && (Kr = tr)
      }
      return Kr
    }

    function Nr(rr, Lr) {
      const tr = new Map;
      for (const sr of rr) {
        var pr;
        const rr = Lr(sr);
        tr.set(rr, [...null !== (pr = tr.get(rr)) && void 0 !== pr ? pr : [], sr])
      }
      return [...tr.values()]
    }
  },
  7878: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      ShaderPackPublishForm: () => wr
    });
    var pr = tr(72),
      sr = tr(7848),
      Kr = tr(200),
      Cr = tr(4168),
      br = tr(1554),
      kr = tr(1678),
      Sr = tr(1920),
      Rr = tr(1239),
      Nr = tr(7884),
      yr = tr(7888),
      qr = tr(1716),
      Br = tr(1317),
      ar = tr(7898),
      er = tr(7930),
      Zr = tr(7840),
      vr = tr(1423);

    function wr(rr) {
      var Lr, tr, Nr;
      let {
        existing: wr,
        onPublished: jr
      } = rr;
      const {
        t: cr
      } = (0, Br.z)(), {
        userContext: lr,
        isUserContextUpdating: fr
      } = (0, Rr.b)(), [ur, Hr] = (0, pr.useState)(null), [Er, Yr] = (0, pr.useState)(0), [Fr, ir] = (0, pr.useState)(null !== (Lr = null === wr || void 0 === wr ? void 0 : wr.name) && void 0 !== Lr ? Lr : ""), nr = (0, pr.useRef)(Fr), Dr = (0, pr.useRef)(""), Tr = rr => {
        nr.current = rr, ir(rr)
      }, [Jr, Wr] = (0, pr.useState)(null !== (tr = null === wr || void 0 === wr ? void 0 : wr.description) && void 0 !== tr ? tr : ""), Pr = (0, pr.useRef)(Jr), or = (0, pr.useRef)(""), Or = rr => {
        Pr.current = rr, Wr(rr)
      }, [Ar, dr] = (0, pr.useState)(!1), {
        loading: Ir,
        error: Xr,
        setError: Mr,
        onFiles: hr
      } = (0, yr.e)((async rr => {
        const Lr = await (0, ar.loadPageShaderPackCompiler)();
        if (!Lr) return void Mr(cr("shaderPack:compilerUnavailable"));
        const tr = await (0, er.f)(Lr, rr.files);
        if (Hr({
            pack: rr,
            validation: tr,
            sourceBytes: (0, Cr.x)(rr.files)
          }), !wr) {
          var pr;
          if ("" !== nr.current.trim() && nr.current !== Dr.current || (Dr.current = (0, sr.V)(rr.manifest.name.trim(), sr.z), Tr(Dr.current)), "" === Pr.current.trim() || Pr.current === or.current) or.current = (0, sr.V)((null !== (pr = rr.manifest.description) && void 0 !== pr ? pr : "").trim(), sr.q), Or(or.current);
          Yr((rr => rr + 1))
        }
      })), mr = !fr && !lr.isLoggedIn() && !Kr.b.offlineMode, Gr = Fr.trim(), Qr = Gr.length < sr.C, Vr = null !== ur && !1 !== (null === (Nr = ur.validation) || void 0 === Nr ? void 0 : Nr.ok) && !Ir && !Qr && !mr && !fr;
      return (0, vr.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, vr.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: wr ? cr("shaderPackListing:uploadIntro", {
            minutes: String(sr.J / 6e4)
          }) : cr("shaderPackListing:publishIntro")
        }), (0, vr.jsx)(gr, {}), mr && (0, vr.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: cr("shaderPackListing:publishNeedsLogin")
        }), (0, vr.jsx)(yr.b, {
          busy: Ir,
          disabled: Ir || Ar,
          onFiles: rr => {
            Hr(null), hr(rr)
          }
        }), ur && (0, vr.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, vr.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: ur.pack.manifest.name
          }), (0, vr.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [cr("shaderPackListing:sizeValue", {
              kilobytes: String((0, Zr.M)(ur.sourceBytes))
            }), " \xb7", " ", cr("shaderPackListing:filesValue", {
              files: String(ur.pack.files.length)
            })]
          }), (0, vr.jsx)(xr, {
            picked: ur
          })]
        }), !wr && (0, vr.jsxs)(vr.Fragment, {
          children: [(0, vr.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, vr.jsx)("span", {
              children: cr("general:name")
            }), (0, vr.jsx)(Sr.b, {
              className: "ShaderPackPublishInput",
              defaultValue: Fr,
              maxLength: sr.z,
              onValueChange: Tr
            }, Er), ur && Qr && (0, vr.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: cr("shaderPackListing:nameTooShort", {
                min: String(sr.C)
              })
            })]
          }), (0, vr.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, vr.jsx)("span", {
              children: cr("general:description")
            }), (0, vr.jsx)(Sr.b, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: Jr,
              maxLength: sr.q,
              onValueChange: Or,
              useTextarea: !0
            }, Er)]
          })]
        }), Xr && (0, vr.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: Xr
        }), (0, vr.jsxs)(kr.j, {
          className: "ShaderPackPublishButton",
          disabled: !Vr,
          loading: Ar,
          onClick: () => {
            !async function() {
              var rr;
              if (!ur) return;
              const {
                name: Lr,
                description: tr
              } = null !== wr && void 0 !== wr ? wr : {
                name: Gr,
                description: Jr.trim()
              }, pr = {
                packId: null !== (rr = null === wr || void 0 === wr ? void 0 : wr.packId) && void 0 !== rr ? rr : null,
                name: Lr,
                description: tr,
                apiVersion: ur.pack.manifest.apiVersion,
                files: (0, Cr.t)(ur.pack.files),
                keepCircleShadows: !0 === ur.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(pr)).byteLength > 1024 * sr.R) Mr(cr("shaderPackListing:publishTooBig", {
                kilobytes: String(sr.R)
              }));
              else {
                dr(!0), Mr(null);
                try {
                  jr(await qr.c.publishShaderPack(lr, pr))
                } catch (Kr) {
                  console.error("Failed to publish the shader pack", Kr), Mr((0, Zr.v)(Kr, cr, "shaderPackListing:publishFailed"))
                } finally {
                  dr(!1)
                }
              }
            }()
          },
          children: [(0, vr.jsx)(br.d, {
            name: "upload"
          }), " ", cr(wr ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function xr(rr) {
      let {
        picked: Lr
      } = rr;
      const {
        t: tr
      } = (0, Br.z)(), {
        validation: pr
      } = Lr;
      return null === pr ? (0, vr.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: tr("shaderPackListing:publishUnchecked")
      }) : pr.ok ? (0, vr.jsxs)(vr.Fragment, {
        children: [(0, vr.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, vr.jsx)(br.d, {
            name: "circle-check"
          }), " ", tr("shaderPackListing:publishReady")]
        }), pr.offInStrict.length > 0 && (0, vr.jsxs)(vr.Fragment, {
          children: [(0, vr.jsxs)("div", {
            className: "ShaderPackPublishNote Warning",
            children: [(0, vr.jsx)(br.d, {
              name: "triangle-exclamation"
            }), " ", tr("shaderPack:offInStrict")]
          }), (0, vr.jsx)(Nr.c, {
            diagnostics: pr.offInStrict,
            t: tr
          })]
        })]
      }) : (0, vr.jsxs)(vr.Fragment, {
        children: [(0, vr.jsxs)("div", {
          className: "ShaderPackPublishNote Error",
          children: [(0, vr.jsx)(br.d, {
            name: "triangle-exclamation"
          }), " ", tr("shaderPackListing:publishHasErrors")]
        }), (0, vr.jsx)(Nr.c, {
          diagnostics: pr.errors,
          more: pr.moreErrors,
          t: tr
        })]
      })
    }
    const jr = "\0";

    function gr() {
      const {
        t: rr
      } = (0, Br.z)(), [Lr, tr] = rr("shaderPackListing:bloxdhubHelp", {
        site: jr
      }).split(jr);
      return (0, vr.jsxs)("p", {
        className: "ShaderPackPublishIntro",
        children: [Lr, (0, vr.jsx)("a", {
          className: "ShaderPackPublishLink",
          href: sr.i,
          target: "_blank",
          rel: "noopener noreferrer",
          children: sr.c
        }), tr]
      })
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);