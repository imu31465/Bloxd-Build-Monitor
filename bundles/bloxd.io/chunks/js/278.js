export const id = 278;
export const ids = [278, 279];
export const modules = {
  39781: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => et,
      g: () => Gt
    });
    var Lt = ht(39771),
      Rt = ht(39763);
    const At = 16,
      bt = 40;
    let Ut = null;

    function Gt(tt) {
      const pt = kt({
        canvas: tt,
        x: 0,
        width: tt.width
      }, bt);
      if (null === pt || !(0, Lt.b)(pt.pixels)) return null;
      const ht = new Uint8Array(pt.cols * pt.rows);
      for (let Lt = 0; Lt < ht.length; Lt++) ht[Lt] = 0 !== pt.pixels[4 * Lt + 3] ? 1 : 0;
      return {
        cols: pt.cols,
        rows: pt.rows,
        drawn: ht
      }
    }

    function et(tt) {
      const pt = kt((0, Rt.b)(tt), At);
      return null !== pt && (0, Lt.b)(pt.pixels)
    }

    function kt(tt, pt) {
      let {
        canvas: ht,
        x: Lt,
        width: Rt
      } = tt;
      if (0 === Rt || 0 === ht.height) return null;
      if (Ut ??= document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        }), null === Ut) return null;
      const At = Ut.canvas;
      At.height = Math.min(ht.height, pt), At.width = Math.max(1, Math.round(Rt * At.height / ht.height));
      const bt = Ut;
      return bt.imageSmoothingQuality = "high", bt.drawImage(ht, Lt, 0, Rt, ht.height, 0, 0, At.width, At.height), {
        cols: At.width,
        rows: At.height,
        pixels: bt.getImageData(0, 0, At.width, At.height).data
      }
    }
  },
  39785: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => At,
      g: () => Ut
    });
    var Lt = ht(752),
      Rt = ht(4218);
    const At = 30,
      bt = 1e4;

    function Ut(tt, pt, ht) {
      for (const bt of Lt.y) {
        var At;
        tt.setCosmetic(bt, null !== (At = pt.cosmetics[bt]) && void 0 !== At ? At : (0, Rt.d)(bt))
      }
      const Ut = Promise.all(Lt.y.map((pt => tt.untilDrawn(pt)))).then((() => !0)),
        Gt = new Promise((tt => {
          setTimeout((() => {
            ht((() => {
              tt(!1)
            }))
          }), bt)
        }));
      return Promise.race([Ut, Gt])
    }
  },
  39787: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      rasterNametag: () => bt
    });
    var Lt = ht(39795),
      Rt = ht(39801),
      At = ht(39902);
    async function bt(tt) {
      var pt;
      await At.i.load();
      const ht = {
          name: tt.name,
          info: null,
          colour: null !== (pt = tt.nameColour) && void 0 !== pt ? pt : "default",
          ranks: tt.ranks,
          effects: [],
          health: null,
          ub: null,
          hideNameSeed: null,
          player: !tt.isYou && void 0 === tt.relation
        },
        bt = document.createElement("canvas");
      bt.getContext("2d", {
        willReadFrequently: !0
      });
      const [Ut, Gt] = (0, Rt.b)((0, Rt.f)(Lt.d.Nametag, ht), bt, !0);
      return 0 === Ut || 0 === Gt ? null : {
        src: bt.toDataURL("image/png"),
        width: Ut,
        height: Gt
      }
    }
  },
  40187: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      capturePreviewPicture: () => it,
      holdPreviewsLow: () => Ot,
      openLiveFigure: () => Kt,
      pageRenderBackend: () => Tt,
      rasterNametag: () => kt.rasterNametag,
      yoursOnly: () => mt
    });
    var Lt = ht(37510),
      Rt = ht(37499),
      At = ht(5092),
      bt = ht(5873),
      Ut = ht(39763),
      Gt = ht(39781),
      et = ht(39785),
      kt = ht(39787);
    const mt = !0;

    function Tt() {
      return "js"
    }

    function Ot() {
      return () => {}
    }

    function rt() {
      return new Promise((tt => {
        requestAnimationFrame((() => {
          tt()
        }))
      }))
    }
    const ft = {
      resize: () => {},
      turn: () => {},
      readHitMask: () => {},
      hitMask: () => null,
      close: () => {}
    };

    function Kt(tt, pt, ht, kt) {
      let mt;
      try {
        mt = Rt.j.openCharacter(tt, "player")
      } catch (It) {
        return console.warn("[loading-character] your figure couldn't open", It), ft
      }
      let Tt = !1,
        Ot = {
          alpha: Lt.e.player.yaw,
          beta: Lt.e.player.pitch
        },
        Kt = null,
        it = 0;
      const qt = () => !Tt && mt.isReady(),
        ot = () => mt.dev.canvas();
      return mt.ready.then((() => !Tt && (mt.playEmote(null), (0, et.g)(mt, pt, (tt => {
        tt()
      }))))).then((async tt => {
        qt() && await async function(tt, pt, ht) {
          for (let Lt = ht; Lt > 0; Lt--) {
            if (await rt(), !pt()) return !1;
            const ht = tt();
            if (ht.isConnected && (0, Gt.e)(ht)) return !0
          }
          return !1
        }(ot, qt, et.d) && (ht(!0), tt && await async function(tt, pt, ht) {
          for (let Lt = et.d; Lt > 0; Lt--) {
            if (!pt() || !tt().isConnected) return;
            const Lt = (0, Ut.b)(tt()),
              Rt = (0, Ut.k)(Lt);
            if (null === Rt) return;
            if ("km" === ht.wanted(Rt.height)) return void ht.km();
            const At = (0, bt.o)(),
              Gt = (0, Ut.h)(Lt);
            if (null !== Gt) return void ht.taken(Gt, Rt.height, At);
            await rt()
          }
        }(ot, qt, kt))
      })).catch((tt => {
        console.warn("[loading-character] your figure couldn't draw", tt)
      })), {
        resize: (tt, pt) => {
          mt.resize(tt, pt)
        },
        turn: (tt, pt) => {
          qt() && (Ot = (0, At.i)(Ot, tt, pt), mt.setOrbit({
            yaw: Ot.alpha,
            pitch: Ot.beta
          }))
        },
        readHitMask: () => {
          const tt = ++it;
          (async () => {
            for (let pt = et.d; pt > 0; pt--) {
              if (await rt(), !qt() || tt !== it) return;
              const pt = ot(),
                ht = pt.isConnected ? (0, Gt.g)(pt) : null;
              if (null !== ht) return void(Kt = ht)
            }
          })()
        },
        hitMask: () => Kt,
        close: () => {
          Tt = !0, mt.close()
        }
      }
    }
    async function it(tt, pt) {
      await rt();
      for (let ht = et.d; ht > 0; ht--) {
        if (await rt(), !pt() || !tt.isConnected) return null;
        const ht = (0, Ut.h)((0, Ut.b)(tt));
        if (null !== ht) return ht
      }
      return null
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);