export const id = 277;
export const ids = [277, 279];
export const modules = {
  39614: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => os,
      e: () => bs
    });
    var us = Gs(39604),
      ns = Gs(39601);
    const cs = 16,
      Es = 40;
    let Ks = null;

    function bs(ss) {
      const ws = Zs({
        canvas: ss,
        x: 0,
        width: ss.width
      }, Es);
      if (null === ws || !(0, us.c)(ws.pixels)) return null;
      const Gs = new Uint8Array(ws.cols * ws.rows);
      for (let us = 0; us < Gs.length; us++) Gs[us] = 0 !== ws.pixels[4 * us + 3] ? 1 : 0;
      return {
        cols: ws.cols,
        rows: ws.rows,
        drawn: Gs
      }
    }

    function os(ss) {
      const ws = Zs((0, ns.b)(ss), cs);
      return null !== ws && (0, us.c)(ws.pixels)
    }

    function Zs(ss, ws) {
      let {
        canvas: Gs,
        x: us,
        width: ns
      } = ss;
      if (0 === ns || 0 === Gs.height) return null;
      if (Ks ??= document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        }), null === Ks) return null;
      const cs = Ks.canvas;
      cs.height = Math.min(Gs.height, ws), cs.width = Math.max(1, Math.round(ns * cs.height / Gs.height));
      const Es = Ks;
      return Es.imageSmoothingQuality = "high", Es.drawImage(Gs, us, 0, ns, Gs.height, 0, 0, cs.width, cs.height), {
        cols: cs.width,
        rows: cs.height,
        pixels: Es.getImageData(0, 0, cs.width, cs.height).data
      }
    }
  },
  39621: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => cs,
      g: () => Ks
    });
    var us = Gs(743),
      ns = Gs(4176);
    const cs = 30,
      Es = 1e4;

    function Ks(ss, ws, Gs) {
      for (const Es of us.r) {
        var cs;
        ss.setCosmetic(Es, null !== (cs = ws.cosmetics[Es]) && void 0 !== cs ? cs : (0, ns.c)(Es))
      }
      const Ks = Promise.all(us.r.map((ws => ss.untilDrawn(ws)))).then((() => !0)),
        bs = new Promise((ss => {
          setTimeout((() => {
            Gs((() => {
              ss(!1)
            }))
          }), Es)
        }));
      return Promise.race([Ks, bs])
    }
  },
  39626: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      rasterNametag: () => Es
    });
    var us = Gs(39631),
      ns = Gs(39638),
      cs = Gs(39735);
    async function Es(ss) {
      var ws;
      await cs.n.load();
      const Gs = {
          name: ss.name,
          info: null,
          colour: null !== (ws = ss.nameColour) && void 0 !== ws ? ws : "default",
          ranks: ss.ranks,
          effects: [],
          health: null,
          YE: null,
          hideNameSeed: null,
          player: !ss.isYou && void 0 === ss.relation
        },
        Es = document.createElement("canvas");
      Es.getContext("2d", {
        willReadFrequently: !0
      });
      const [Ks, bs] = (0, ns.c)((0, ns.e)(us.c.Nametag, Gs), Es, !0);
      return 0 === Ks || 0 === bs ? null : {
        src: Es.toDataURL("image/png"),
        width: Ks,
        height: bs
      }
    }
  },
  39579: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      capturePreviewPicture: () => ls,
      holdPreviewsLow: () => cs.g,
      openLiveFigure: () => Ms,
      pageRenderBackend: () => xs.D,
      rasterNametag: () => Ps.rasterNametag,
      yoursOnly: () => qs
    });
    var us = Gs(37408),
      ns = Gs(37396),
      cs = Gs(39585),
      Es = Gs(39592),
      Ks = Gs(5054),
      bs = Gs(5800);
    var os = Gs(39601),
      Zs = Gs(39614),
      Us = Gs(39621),
      Ps = Gs(39626),
      xs = Gs(39781);
    const qs = !1,
      ks = {
        minGapMs: 250,
        now: () => performance.now(),
        skip: cs.x
      },
      Qs = Es.d * bs.d / bs.c;

    function Ms(ss, ws, Gs, bs) {
      const Ps = ns.i.openCharacter(ss, "player");
      let xs = !1,
        qs = !1,
        Ms = null,
        ls = {
          alpha: us.e.player.yaw,
          beta: us.e.player.pitch
        };
      let Cs = null,
        ms = null;
      const gs = async () => {
        const ss = Ps.dev.canvas(),
          ws = await (us = () => ss.isConnected && (0, Zs.c)(ss), ns = cs.c, Es = () => !xs && Ps.isReady(), Ks = ks, new Promise((ss => {
            let ws = Number.NEGATIVE_INFINITY;
            const Gs = () => {
              ns((() => {
                try {
                  if (!Es()) return void ss(!1);
                  if (Ks.skip()) return void ss(!0);
                  const ns = Ks.now();
                  if (ns - ws >= Ks.minGapMs && (ws = ns, us())) return void ss(!0);
                  Gs()
                } catch (ns) {
                  console.warn("[loading-character] couldn't read a figure's frame", ns), ss(!1)
                }
              }))
            };
            Gs()
          })));
        var us, ns, Es, Ks;
        return !ws || xs || qs || (qs = !0, Gs(!0)), ws
      };
      return Ps.ready.then((() => !xs && (0, Us.g)(Ps, ws, cs.c))).then((async ss => {
        if (!xs && Ps.isReady() && await gs() && ss) return (0, os.f)(Ps.dev.canvas(), (() => !xs && Ps.isReady()), bs, Us.c)
      })).catch((ss => {
        console.warn("[loading-character] a figure couldn't draw", ss)
      })), {
        resize: (ss, ws) => {
          const us = (0, Es.h)(ss, ws, window.devicePixelRatio, void 0, Qs),
            ns = null !== Ms && (Ms[0] !== us[0] || Ms[1] !== us[1]);
          Ms = us, Ps.resize(ss, ws, Qs), ns && qs && (qs = !1, Gs(!1), gs())
        },
        turn: (ss, ws) => {
          !xs && Ps.isReady() && ((ss, ws) => {
            ls = (0, Ks.j)(ls, ss, ws), Ps.setOrbit({
              yaw: ls.alpha,
              pitch: ls.beta
            })
          })(ss, ws)
        },
        readHitMask: () => {
          var ss;
          null === (ss = ms) || void 0 === ss || ss();
          const ws = ss => {
            ms = (0, cs.c)((() => {
              ms = null;
              const Gs = Ps.dev.canvas(),
                us = !xs && Ps.isReady() && Gs.isConnected ? (0, Zs.e)(Gs) : null;
              null !== us ? Cs = us : ss > 1 && !xs && ws(ss - 1)
            }))
          };
          ws(Us.c)
        },
        hitMask: () => Cs,
        close: () => {
          var ss;
          xs = !0, null === (ss = ms) || void 0 === ss || ss(), Ps.close()
        }
      }
    }

    function ls(ss, ws) {
      return new Promise((Gs => {
        const us = ns => {
          (0, cs.c)((() => {
            if (!ws()) return void Gs(null);
            const cs = ss.isConnected ? (0, os.i)((0, os.b)(ss)) : null;
            null !== cs || ns <= 1 || !ss.isConnected ? Gs(cs) : us(ns - 1)
          }))
        };
        us(Us.c)
      }))
    }
  },
  39592: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => us,
      h: () => cs
    });
    const us = 4e5,
      ns = 2;

    function cs(ss, ws, Gs) {
      let [cs, Es] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ss, ws], Ks = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : us, bs = Math.min(Number.isFinite(Gs) && Gs > 0 ? Gs : 1, ns);
      const os = Math.max(0, cs, ss) * Math.max(0, Es, ws) * bs * bs;
      return os > Ks && (bs *= Math.sqrt(Ks / os)), [Math.max(1, Math.floor(Math.max(0, ss) * bs)), Math.max(1, Math.floor(Math.max(0, ws) * bs))]
    }
  },
  40043: (ss, ws, Gs) => {
    function us(ss) {
      return "fetch" === ss || "timeout" === ss || "integrity" === ss ? "download" : "browser"
    }
    Gs.d(ws, {
      A: () => cs,
      c: () => ns,
      g: () => bs,
      k: () => Zs,
      o: () => Ks,
      r: () => Es,
      u: () => os,
      y: () => us
    });
    const ns = "https://discord.gg/playbloxd";

    function cs(ss, ws) {
      return "download" === ss ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === ss || "noContext" === ss || "graphicsLost" === ss ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${ss}Title`,
        help: `wasmUnsupported:${ss}Help${ws?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: ws ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: ws ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === ss ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function Es(ss, ws) {
      return {
        ...cs(ss, ws),
        help: ws ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${ss}StillHelp`
      }
    }

    function Ks(ss) {
      return {
        icon: "face-dizzy",
        title: `wasmUnsupported:${ss}Title`,
        help: "wasmScreens:noContextHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      }
    }

    function bs(ss, ws) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: ws ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: ss.code
        },
        discordLink: ws,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function os() {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:turnstilePageTitle",
        help: "wasmScreens:turnstilePageHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function Zs(ss, ws, Gs) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: Gs ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: ss.reason
        },
        discordLink: null === ss.name,
        confirm: ws ? "general:reconnect" : ss.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);