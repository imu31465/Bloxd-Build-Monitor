export const id = 130;
export const ids = [130];
export const modules = {
  6252: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Dx,
      g: () => Sx
    });
    var rx = Ox(64),
      Kx = Ox(1778),
      hx = Ox(1360),
      cx = Ox(99),
      Jx = Ox(4637),
      tx = Ox(1484);

    function Sx() {
      return !(0, cx.isMobile)()
    }

    function Dx(xx) {
      let {
        disabled: Hx,
        openFolderPicker: Ox,
        onFiles: cx
      } = xx;
      const {
        t: Dx
      } = (0, hx.D)(), ox = (0, rx.useRef)(null);
      return (0, tx.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, tx.jsx)("input", {
          ref: ox,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(xx) {
            const Hx = Array.from(xx.target.files);
            xx.target.value = "", cx(Hx)
          }
        }), Sx() && (0, tx.jsx)(Kx.g, {
          disabled: Hx,
          onClick: Ox,
          children: Dx("general:chooseFolder")
        }), (0, tx.jsx)(Kx.g, {
          disabled: Hx,
          onClick: () => {
            (0, Jx.h)(ox.current)
          },
          children: Dx("general:chooseZip")
        })]
      })
    }
  },
  6236: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Jx,
      c: () => cx,
      g: () => hx
    });
    var rx = Ox(6239);
    const Kx = [xx => xx.strict ? "strict" : "nonStrict", xx => xx.program];

    function hx(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const rx = {};
      for (const Kx in Ox) rx[Kx] = `\0${Kx}\0`;
      return xx(Hx, rx).replace(/\0(\w+)\0/g, ((xx, Hx) => Ox[Hx]))
    }

    function cx(xx) {
      return null === xx.file ? null : xx.line > 0 ? `${xx.file}:${xx.line}` : xx.file
    }

    function Jx(xx) {
      const Hx = new Map(xx.map((xx => [tx(xx).join("."), xx])));
      if (0 === Hx.size) return [];
      const Ox = Dx([...Hx.values()]);
      return 0 === Ox[0].length ? [] : Ox
    }

    function tx(xx) {
      return Kx.map((Hx => Hx(xx)))
    }
    const Sx = Kx.map((xx => new Set(rx.i.map(xx)).size));

    function Dx(xx) {
      const Hx = Kx.map((Hx => new Set(xx.map(Hx)))),
        Ox = Hx.reduce(((xx, Hx) => xx * Hx.size), 1),
        rx = Hx.every(((xx, Hx) => 1 === xx.size || xx.size === Sx[Hx]));
      if (Ox === xx.length && rx) return [Kx.filter(((xx, Ox) => 1 === Hx[Ox].size)).map((Hx => Hx(xx[0])))];
      let hx = null;
      for (let cx = 0; cx < Kx.length; cx++) {
        if (1 === Hx[cx].size) continue;
        const Ox = ox(xx, Kx[cx]).flatMap(Dx);
        (null === hx || Ox.length < hx.length) && (hx = Ox)
      }
      return hx
    }

    function ox(xx, Hx) {
      const Ox = new Map;
      for (const Kx of xx) {
        var rx;
        const xx = Hx(Kx);
        Ox.set(xx, [...null !== (rx = Ox.get(xx)) && void 0 !== rx ? rx : [], Kx])
      }
      return [...Ox.values()]
    }
  },
  7915: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      ShaderPackPublishForm: () => Tx
    });
    var rx = Ox(64),
      Kx = Ox(7884),
      hx = Ox(218),
      cx = Ox(6243),
      Jx = Ox(1641),
      tx = Ox(1778),
      Sx = Ox(2027),
      Dx = Ox(1289),
      ox = Ox(7917),
      ix = Ox(7925),
      Xx = Ox(1824),
      Ix = Ox(1360),
      jx = Ox(7933),
      Nx = Ox(7971),
      Ax = Ox(7880),
      fx = Ox(1484);

    function Tx(xx) {
      var Hx, Ox, ox;
      let {
        existing: Tx,
        onPublished: Px
      } = xx;
      const {
        t: Wx
      } = (0, Ix.D)(), {
        userContext: Yx,
        isUserContextUpdating: Fx
      } = (0, Dx.b)(), [ux, dx] = (0, rx.useState)(null), [Gx, bx] = (0, rx.useState)(0), [Mx, Qx] = (0, rx.useState)(null !== (Hx = null === Tx || void 0 === Tx ? void 0 : Tx.name) && void 0 !== Hx ? Hx : ""), mx = (0, rx.useRef)(Mx), sx = (0, rx.useRef)(""), nx = xx => {
        mx.current = xx, Qx(xx)
      }, [lx, ex] = (0, rx.useState)(null !== (Ox = null === Tx || void 0 === Tx ? void 0 : Tx.description) && void 0 !== Ox ? Ox : ""), px = (0, rx.useRef)(lx), Ex = (0, rx.useRef)(""), Rx = xx => {
        px.current = xx, ex(xx)
      }, [Ux, qx] = (0, rx.useState)(!1), {
        loading: Lx,
        error: Vx,
        setError: wx,
        onFiles: Bx
      } = (0, ix.f)((async xx => {
        const Hx = await (0, jx.loadPageShaderPackCompiler)();
        if (!Hx) return void wx(Wx("shaderPack:compilerUnavailable"));
        const Ox = await (0, Nx.d)(Hx, xx.files);
        if (dx({
            pack: xx,
            validation: Ox,
            sourceBytes: (0, cx.u)(xx.files)
          }), !Tx) {
          var rx;
          if ("" !== mx.current.trim() && mx.current !== sx.current || (sx.current = (0, Kx.Q)(xx.manifest.name.trim(), Kx.z), nx(sx.current)), "" === px.current.trim() || px.current === Ex.current) Ex.current = (0, Kx.Q)((null !== (rx = xx.manifest.description) && void 0 !== rx ? rx : "").trim(), Kx.p), Rx(Ex.current);
          bx((xx => xx + 1))
        }
      })), Zx = !Fx && !Yx.isLoggedIn() && !hx.e.offlineMode, gx = Mx.trim(), Cx = gx.length < Kx.A, kx = null !== ux && !1 !== (null === (ox = ux.validation) || void 0 === ox ? void 0 : ox.ok) && !Lx && !Cx && !Zx && !Fx;
      return (0, fx.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, fx.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: Tx ? Wx("shaderPackListing:uploadIntro", {
            minutes: String(Kx.E / 6e4)
          }) : Wx("shaderPackListing:publishIntro")
        }), (0, fx.jsx)(zx, {}), Zx && (0, fx.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: Wx("shaderPackListing:publishNeedsLogin")
        }), (0, fx.jsx)(ix.b, {
          busy: Lx,
          disabled: Lx || Ux,
          onFiles: xx => {
            dx(null), Bx(xx)
          }
        }), ux && (0, fx.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, fx.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: ux.pack.manifest.name
          }), (0, fx.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [Wx("shaderPackListing:sizeValue", {
              kilobytes: String((0, Ax.T)(ux.sourceBytes))
            }), " \xb7", " ", Wx("shaderPackListing:filesValue", {
              files: String(ux.pack.files.length)
            })]
          }), (0, fx.jsx)(ax, {
            picked: ux
          })]
        }), !Tx && (0, fx.jsxs)(fx.Fragment, {
          children: [(0, fx.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, fx.jsx)("span", {
              children: Wx("general:name")
            }), (0, fx.jsx)(Sx.b, {
              className: "ShaderPackPublishInput",
              defaultValue: Mx,
              maxLength: Kx.z,
              onValueChange: nx
            }, Gx), ux && Cx && (0, fx.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: Wx("shaderPackListing:nameTooShort", {
                min: String(Kx.A)
              })
            })]
          }), (0, fx.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, fx.jsx)("span", {
              children: Wx("general:description")
            }), (0, fx.jsx)(Sx.b, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: lx,
              maxLength: Kx.p,
              onValueChange: Rx,
              useTextarea: !0
            }, Gx)]
          })]
        }), Vx && (0, fx.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: Vx
        }), (0, fx.jsxs)(tx.l, {
          className: "ShaderPackPublishButton",
          disabled: !kx,
          loading: Ux,
          onClick: () => {
            !async function() {
              var xx;
              if (!ux) return;
              const {
                name: Hx,
                description: Ox
              } = null !== Tx && void 0 !== Tx ? Tx : {
                name: gx,
                description: lx.trim()
              }, rx = {
                packId: null !== (xx = null === Tx || void 0 === Tx ? void 0 : Tx.packId) && void 0 !== xx ? xx : null,
                name: Hx,
                description: Ox,
                apiVersion: ux.pack.manifest.apiVersion,
                files: (0, cx.t)(ux.pack.files),
                keepCircleShadows: !0 === ux.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(rx)).byteLength > 1024 * Kx.O) wx(Wx("shaderPackListing:publishTooBig", {
                kilobytes: String(Kx.O)
              }));
              else {
                qx(!0), wx(null);
                try {
                  Px(await Xx.b.publishShaderPack(Yx, rx))
                } catch (hx) {
                  console.error("Failed to publish the shader pack", hx), wx((0, Ax.y)(hx, Wx, "shaderPackListing:publishFailed"))
                } finally {
                  qx(!1)
                }
              }
            }()
          },
          children: [(0, fx.jsx)(Jx.e, {
            name: "upload"
          }), " ", Wx(Tx ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function ax(xx) {
      let {
        picked: Hx
      } = xx;
      const {
        t: Ox
      } = (0, Ix.D)(), {
        validation: rx
      } = Hx;
      return null === rx ? (0, fx.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: Ox("shaderPackListing:publishUnchecked")
      }) : rx.ok ? (0, fx.jsxs)(fx.Fragment, {
        children: [(0, fx.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, fx.jsx)(Jx.e, {
            name: "circle-check"
          }), " ", Ox("shaderPackListing:publishReady")]
        }), rx.offInStrict.length > 0 && (0, fx.jsxs)(fx.Fragment, {
          children: [(0, fx.jsxs)("div", {
            className: "ShaderPackPublishNote Warning",
            children: [(0, fx.jsx)(Jx.e, {
              name: "triangle-exclamation"
            }), " ", Ox("shaderPack:offInStrict")]
          }), (0, fx.jsx)(ox.c, {
            diagnostics: rx.offInStrict,
            t: Ox
          })]
        })]
      }) : (0, fx.jsxs)(fx.Fragment, {
        children: [(0, fx.jsxs)("div", {
          className: "ShaderPackPublishNote Error",
          children: [(0, fx.jsx)(Jx.e, {
            name: "triangle-exclamation"
          }), " ", Ox("shaderPackListing:publishHasErrors")]
        }), (0, fx.jsx)(ox.c, {
          diagnostics: rx.errors,
          more: rx.moreErrors,
          t: Ox
        })]
      })
    }
    const Px = "\0";

    function zx() {
      const {
        t: xx
      } = (0, Ix.D)(), [Hx, Ox] = xx("shaderPackListing:bloxdhubHelp", {
        site: Px
      }).split(Px);
      return (0, fx.jsxs)("p", {
        className: "ShaderPackPublishIntro",
        children: [Hx, (0, fx.jsx)("a", {
          className: "ShaderPackPublishLink",
          href: Kx.i,
          target: "_blank",
          rel: "noopener noreferrer",
          children: Kx.e
        }), Ox]
      })
    }
  },
  6239: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => rx.j,
      i: () => Kx,
      j: () => rx.m
    });
    var rx = Ox(6243);
    const Kx = [!1, !0].flatMap((xx => ["terrain", "liquid", "model"].map((Hx => ({
      strict: xx,
      program: Hx
    })))))
  },
  6243: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Jx,
      g: () => cx,
      j: () => rx,
      k: () => jx,
      l: () => ox,
      m: () => Kx,
      q: () => hx,
      s: () => Sx,
      t: () => Dx,
      u: () => ix
    });
    const rx = 5;

    function Kx(xx) {
      return xx === rx
    }

    function hx(xx) {
      return [...xx.features]
    }
    const cx = 262144,
      Jx = 256,
      tx = 256;

    function Sx(xx) {
      if ("object" !== typeof xx || null === xx || Array.isArray(xx)) return "The pack has no files.";
      const Hx = [];
      for (const [Ox, rx] of Object.entries(xx)) {
        if ("string" !== typeof rx) return `${Ox} isn't text.`;
        Hx.push({
          path: Ox,
          source: rx
        })
      }
      return Hx.sort(((xx, Hx) => ox(xx.path, Hx.path))),
        function(xx) {
          if (0 === xx.length) return "The pack has no .wgsl files.";
          if (xx.length > Jx) return `The pack has more than ${Jx} .wgsl files.`;
          const Hx = new Set;
          for (const {
              path: Ox
            }
            of xx) {
            const xx = Xx(Ox);
            if (null !== xx) return xx;
            if (Hx.has(Ox)) return `The pack has two files at ${Ox}.`;
            Hx.add(Ox)
          }
          return ix(xx) > cx ? `The pack's .wgsl files are over ${cx/1024} KB in total.` : null
        }(Hx) ?? Hx
    }

    function Dx(xx) {
      const Hx = {};
      for (const Ox of xx) Hx[Ox.path] = Ox.source;
      return Hx
    }

    function ox(xx, Hx) {
      return xx < Hx ? -1 : xx > Hx ? 1 : 0
    }

    function ix(xx) {
      const Hx = new TextEncoder;
      let Ox = 0;
      for (const {
          source: rx
        }
        of xx) Ox += Hx.encode(rx).byteLength;
      return Ox
    }

    function Xx(xx) {
      if (!xx.toLowerCase().endsWith(".wgsl")) return `${xx} isn't a .wgsl file.`;
      if (xx.length > tx) return `A file path is over ${tx} characters.`;
      if (xx.includes("\\") || /[\u0000-\u001f]/.test(xx)) return `${xx} isn't a valid file path.`;
      return xx.split("/").some((xx => "" === xx || "." === xx || ".." === xx)) ? `${xx} isn't a valid file path.` : null
    }
    const Ix = /^(.*)\[rot\[([1-4])$/;

    function jx(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const rx = new Map;
      Hx.forEach(((xx, Hx) => {
        let {
          numAnimStates: Ox,
          animStartIdx: Kx
        } = xx;
        for (let hx = 1; hx < Ox; hx++) rx.set(Kx + hx - 1, Hx)
      }));
      const Kx = Object.entries(xx),
        hx = new Map;
      for (const [jx, Nx] of Kx) {
        const xx = Ix.exec(jx);
        "1" === xx?.[2] && hx.set(xx[1], Nx + 1)
      }
      const cx = xx => {
          const Hx = Ix.exec(xx);
          return Hx && hx.has(Hx[1]) ? {
            root: Hx[1],
            rotation: Number(Hx[2]) - 1
          } : null
        },
        Jx = new Set(Kx.map((xx => {
          let [Hx] = xx;
          return cx(Hx)?.root ?? Hx
        }))),
        tx = (xx, Ox) => {
          const rx = xx.replace(/_?0$/, "");
          return (Hx[Ox]?.numAnimStates ?? 0) > 1 && !Jx.has(rx) ? rx : xx
        },
        Sx = new Map;
      for (const [Ix, jx] of Kx) Sx.set(jx, tx(cx(Ix)?.root ?? Ix, jx));
      const Dx = Kx.reduce(((xx, Hx) => {
          let [, Ox] = Hx;
          return Math.max(xx, Ox + 1)
        }), 0),
        ox = Array.from({
          length: Dx
        }, ((xx, Hx) => ({
          id: Hx + 1,
          rotation: 0
        }))),
        ix = new Map,
        Xx = new Map;
      for (const [Ix, jx] of Kx) {
        const xx = cx(Ix),
          Hx = rx.get(jx);
        if (void 0 !== Hx) {
          const Ox = Sx.get(Hx);
          Xx.set(Ix, {
            name: Ix,
            texture: Ox,
            kind: "frame"
          }), xx && !Xx.has(xx.root) && Xx.set(xx.root, {
            name: xx.root,
            texture: Ox,
            kind: "frame"
          });
          continue
        }
        const Ox = Sx.get(jx),
          Kx = xx?.root ?? Ix;
        if (Ox !== Kx && Xx.set(Kx, {
            name: Kx,
            texture: Ox,
            kind: "frame"
          }), xx) {
          const Hx = hx.get(xx.root);
          ox[jx] = {
            id: Hx,
            rotation: xx.rotation
          }, ix.set(Ox, Hx), Xx.set(Ix, {
            name: Ix,
            texture: Ox,
            kind: "rotation"
          })
        } else ix.set(Ox, jx + 1)
      }
      for (const Ix of ix.keys()) Xx.delete(Ix);
      for (const [Ix, jx] of Ox) {
        const xx = ix.get(jx);
        void 0 === xx || ix.has(Ix) || (ix.set(Ix, xx), Xx.delete(Ix))
      }
      return {
        named: [...ix].sort(((xx, Hx) => {
          let [Ox] = xx, [rx] = Hx;
          return Ox < rx ? -1 : Ox > rx ? 1 : 0
        })).map((xx => {
          let [Hx, Ox] = xx;
          return {
            name: Hx,
            id: Ox
          }
        })),
        aliases: [...Xx.values()],
        layers: ox
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);