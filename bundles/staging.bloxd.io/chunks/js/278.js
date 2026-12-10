export const id = 278;
export const ids = [278, 279];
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
  40055: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      capturePreviewPicture: () => Ms,
      holdPreviewsLow: () => xs,
      openLiveFigure: () => Qs,
      pageRenderBackend: () => Ps,
      rasterNametag: () => Zs.rasterNametag,
      yoursOnly: () => Us
    });
    var us = Gs(37408),
      ns = Gs(37396),
      cs = Gs(5054),
      Es = Gs(5810),
      Ks = Gs(39601),
      bs = Gs(39614),
      os = Gs(39621),
      Zs = Gs(39626);
    const Us = !0;

    function Ps() {
      return "js"
    }

    function xs() {
      return () => {}
    }

    function qs() {
      return new Promise((ss => {
        requestAnimationFrame((() => {
          ss()
        }))
      }))
    }
    const ks = {
      resize: () => {},
      turn: () => {},
      readHitMask: () => {},
      hitMask: () => null,
      close: () => {}
    };

    function Qs(ss, ws, Gs, Zs) {
      let Us;
      try {
        Us = ns.i.openCharacter(ss, "player")
      } catch (ms) {
        return console.warn("[loading-character] your figure couldn't open", ms), ks
      }
      let Ps = !1,
        xs = {
          alpha: us.e.player.yaw,
          beta: us.e.player.pitch
        },
        Qs = null,
        Ms = 0;
      const ls = () => !Ps && Us.isReady(),
        Cs = () => Us.dev.canvas();
      return Us.ready.then((() => !Ps && (Us.playEmote(null), (0, os.g)(Us, ws, (ss => {
        ss()
      }))))).then((async ss => {
        ls() && await async function(ss, ws, Gs) {
          for (let us = Gs; us > 0; us--) {
            if (await qs(), !ws()) return !1;
            const Gs = ss();
            if (Gs.isConnected && (0, bs.c)(Gs)) return !0
          }
          return !1
        }(Cs, ls, os.c) && (Gs(!0), ss && await async function(ss, ws, Gs) {
          for (let us = os.c; us > 0; us--) {
            if (!ws() || !ss().isConnected) return;
            const us = (0, Ks.b)(ss()),
              ns = (0, Ks.m)(us);
            if (null === ns) return;
            if ("Uo" === Gs.wanted(ns.height)) return void Gs.Uo();
            const cs = (0, Es.n)(),
              bs = (0, Ks.i)(us);
            if (null !== bs) return void Gs.taken(bs, ns.height, cs);
            await qs()
          }
        }(Cs, ls, Zs))
      })).catch((ss => {
        console.warn("[loading-character] your figure couldn't draw", ss)
      })), {
        resize: (ss, ws) => {
          Us.resize(ss, ws)
        },
        turn: (ss, ws) => {
          ls() && (xs = (0, cs.j)(xs, ss, ws), Us.setOrbit({
            yaw: xs.alpha,
            pitch: xs.beta
          }))
        },
        readHitMask: () => {
          const ss = ++Ms;
          (async () => {
            for (let ws = os.c; ws > 0; ws--) {
              if (await qs(), !ls() || ss !== Ms) return;
              const ws = Cs(),
                Gs = ws.isConnected ? (0, bs.e)(ws) : null;
              if (null !== Gs) return void(Qs = Gs)
            }
          })()
        },
        hitMask: () => Qs,
        close: () => {
          Ps = !0, Us.close()
        }
      }
    }
    async function Ms(ss, ws) {
      await qs();
      for (let Gs = os.c; Gs > 0; Gs--) {
        if (await qs(), !ws() || !ss.isConnected) return null;
        const Gs = (0, Ks.i)((0, Ks.b)(ss));
        if (null !== Gs) return Gs
      }
      return null
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);