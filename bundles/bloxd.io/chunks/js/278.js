export const id = 278;
export const ids = [278, 279];
export const modules = {
  39752: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => FN,
      f: () => HN
    });
    var tN = eN(39742),
      ON = eN(39736);
    const VN = 16,
      uN = 40;
    let KN = null;

    function HN(NN) {
      const nN = fN({
        canvas: NN,
        x: 0,
        width: NN.width
      }, uN);
      if (null === nN || !(0, tN.d)(nN.pixels)) return null;
      const eN = new Uint8Array(nN.cols * nN.rows);
      for (let tN = 0; tN < eN.length; tN++) eN[tN] = 0 !== nN.pixels[4 * tN + 3] ? 1 : 0;
      return {
        cols: nN.cols,
        rows: nN.rows,
        drawn: eN
      }
    }

    function FN(NN) {
      const nN = fN((0, ON.e)(NN), VN);
      return null !== nN && (0, tN.d)(nN.pixels)
    }

    function fN(NN, nN) {
      let {
        canvas: eN,
        x: tN,
        width: ON
      } = NN;
      if (0 === ON || 0 === eN.height) return null;
      if (KN ??= document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        }), null === KN) return null;
      const VN = KN.canvas;
      VN.height = Math.min(eN.height, nN), VN.width = Math.max(1, Math.round(ON * VN.height / eN.height));
      const uN = KN;
      return uN.imageSmoothingQuality = "high", uN.drawImage(eN, tN, 0, ON, eN.height, 0, 0, VN.width, VN.height), {
        cols: VN.width,
        rows: VN.height,
        pixels: uN.getImageData(0, 0, VN.width, VN.height).data
      }
    }
  },
  39758: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => VN,
      d: () => KN
    });
    var tN = eN(772),
      ON = eN(4275);
    const VN = 30,
      uN = 1e4;

    function KN(NN, nN, eN) {
      for (const uN of tN.t) {
        var VN;
        NN.setCosmetic(uN, null !== (VN = nN.cosmetics[uN]) && void 0 !== VN ? VN : (0, ON.c)(uN))
      }
      const KN = Promise.all(tN.t.map((nN => NN.untilDrawn(nN)))).then((() => !0)),
        HN = new Promise((NN => {
          setTimeout((() => {
            eN((() => {
              NN(!1)
            }))
          }), uN)
        }));
      return Promise.race([KN, HN])
    }
  },
  39767: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      rasterNametag: () => uN
    });
    var tN = eN(39770),
      ON = eN(39772),
      VN = eN(39880);
    async function uN(NN) {
      var nN;
      await VN.m.load();
      const eN = {
          name: NN.name,
          info: null,
          colour: null !== (nN = NN.nameColour) && void 0 !== nN ? nN : "default",
          ranks: NN.ranks,
          effects: [],
          health: null,
          Uu: null,
          hideNameSeed: null,
          player: !NN.isYou && void 0 === NN.relation
        },
        uN = document.createElement("canvas");
      uN.getContext("2d", {
        willReadFrequently: !0
      });
      const [KN, HN] = (0, ON.c)((0, ON.g)(tN.b.Nametag, eN), uN, !0);
      return 0 === KN || 0 === HN ? null : {
        src: uN.toDataURL("image/png"),
        width: KN,
        height: HN
      }
    }
  },
  40178: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      capturePreviewPicture: () => hN,
      holdPreviewsLow: () => LN,
      openLiveFigure: () => TN,
      pageRenderBackend: () => dN,
      rasterNametag: () => fN.rasterNametag,
      yoursOnly: () => rN
    });
    var tN = eN(37495),
      ON = eN(37488),
      VN = eN(5179),
      uN = eN(5967),
      KN = eN(39736),
      HN = eN(39752),
      FN = eN(39758),
      fN = eN(39767);
    const rN = !0;

    function dN() {
      return "js"
    }

    function LN() {
      return () => {}
    }

    function BN() {
      return new Promise((NN => {
        requestAnimationFrame((() => {
          NN()
        }))
      }))
    }
    const jN = {
      resize: () => {},
      turn: () => {},
      readHitMask: () => {},
      hitMask: () => null,
      close: () => {}
    };

    function TN(NN, nN, eN, fN) {
      let rN;
      try {
        rN = ON.g.openCharacter(NN, "player")
      } catch (YN) {
        return console.warn("[loading-character] your figure couldn't open", YN), jN
      }
      let dN = !1,
        LN = {
          alpha: tN.e.player.yaw,
          beta: tN.e.player.pitch
        },
        TN = null,
        hN = 0;
      const RN = () => !dN && rN.isReady(),
        XN = () => rN.dev.canvas();
      return rN.ready.then((() => !dN && (rN.playEmote(null), (0, FN.d)(rN, nN, (NN => {
        NN()
      }))))).then((async NN => {
        RN() && await async function(NN, nN, eN) {
          for (let tN = eN; tN > 0; tN--) {
            if (await BN(), !nN()) return !1;
            const eN = NN();
            if (eN.isConnected && (0, HN.e)(eN)) return !0
          }
          return !1
        }(XN, RN, FN.b) && (eN(!0), NN && await async function(NN, nN, eN) {
          for (let tN = FN.b; tN > 0; tN--) {
            if (!nN() || !NN().isConnected) return;
            const tN = (0, KN.e)(NN()),
              ON = (0, KN.i)(tN);
            if (null === ON) return;
            if ("jr" === eN.wanted(ON.height)) return void eN.jr();
            const VN = (0, uN.o)(),
              HN = (0, KN.h)(tN);
            if (null !== HN) return void eN.taken(HN, ON.height, VN);
            await BN()
          }
        }(XN, RN, fN))
      })).catch((NN => {
        console.warn("[loading-character] your figure couldn't draw", NN)
      })), {
        resize: (NN, nN) => {
          rN.resize(NN, nN)
        },
        turn: (NN, nN) => {
          RN() && (LN = (0, VN.i)(LN, NN, nN), rN.setOrbit({
            yaw: LN.alpha,
            pitch: LN.beta
          }))
        },
        readHitMask: () => {
          const NN = ++hN;
          (async () => {
            for (let nN = FN.b; nN > 0; nN--) {
              if (await BN(), !RN() || NN !== hN) return;
              const nN = XN(),
                eN = nN.isConnected ? (0, HN.f)(nN) : null;
              if (null !== eN) return void(TN = eN)
            }
          })()
        },
        hitMask: () => TN,
        close: () => {
          dN = !0, rN.close()
        }
      }
    }
    async function hN(NN, nN) {
      await BN();
      for (let eN = FN.b; eN > 0; eN--) {
        if (await BN(), !nN() || !NN.isConnected) return null;
        const eN = (0, KN.h)((0, KN.e)(NN));
        if (null !== eN) return eN
      }
      return null
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);