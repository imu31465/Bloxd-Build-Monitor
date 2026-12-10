export const id = 277;
export const ids = [277, 279];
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
  39720: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      capturePreviewPicture: () => RN,
      holdPreviewsLow: () => VN.d,
      openLiveFigure: () => hN,
      pageRenderBackend: () => LN.A,
      rasterNametag: () => dN.rasterNametag,
      yoursOnly: () => BN
    });
    var tN = eN(37495),
      ON = eN(37488),
      VN = eN(39726),
      uN = eN(39734),
      KN = eN(5179),
      HN = eN(5949);
    var FN = eN(39736),
      fN = eN(39752),
      rN = eN(39758),
      dN = eN(39767),
      LN = eN(39922);
    const BN = !1,
      jN = {
        minGapMs: 250,
        now: () => performance.now(),
        skip: VN.t
      },
      TN = uN.c * HN.e / HN.d;

    function hN(NN, nN, eN, HN) {
      const dN = ON.g.openCharacter(NN, "player");
      let LN = !1,
        BN = !1,
        hN = null,
        RN = {
          alpha: tN.e.player.yaw,
          beta: tN.e.player.pitch
        };
      let XN = null,
        YN = null;
      const gN = async () => {
        const NN = dN.dev.canvas(),
          nN = await (tN = () => NN.isConnected && (0, fN.e)(NN), ON = VN.b, uN = () => !LN && dN.isReady(), KN = jN, new Promise((NN => {
            let nN = Number.NEGATIVE_INFINITY;
            const eN = () => {
              ON((() => {
                try {
                  if (!uN()) return void NN(!1);
                  if (KN.skip()) return void NN(!0);
                  const ON = KN.now();
                  if (ON - nN >= KN.minGapMs && (nN = ON, tN())) return void NN(!0);
                  eN()
                } catch (ON) {
                  console.warn("[loading-character] couldn't read a figure's frame", ON), NN(!1)
                }
              }))
            };
            eN()
          })));
        var tN, ON, uN, KN;
        return !nN || LN || BN || (BN = !0, eN(!0)), nN
      };
      return dN.ready.then((() => !LN && (0, rN.d)(dN, nN, VN.b))).then((async NN => {
        if (!LN && dN.isReady() && await gN() && NN) return (0, FN.f)(dN.dev.canvas(), (() => !LN && dN.isReady()), HN, rN.b)
      })).catch((NN => {
        console.warn("[loading-character] a figure couldn't draw", NN)
      })), {
        resize: (NN, nN) => {
          const tN = (0, uN.e)(NN, nN, window.devicePixelRatio, void 0, TN),
            ON = null !== hN && (hN[0] !== tN[0] || hN[1] !== tN[1]);
          hN = tN, dN.resize(NN, nN, TN), ON && BN && (BN = !1, eN(!1), gN())
        },
        turn: (NN, nN) => {
          !LN && dN.isReady() && ((NN, nN) => {
            RN = (0, KN.i)(RN, NN, nN), dN.setOrbit({
              yaw: RN.alpha,
              pitch: RN.beta
            })
          })(NN, nN)
        },
        readHitMask: () => {
          var NN;
          null === (NN = YN) || void 0 === NN || NN();
          const nN = NN => {
            YN = (0, VN.b)((() => {
              YN = null;
              const eN = dN.dev.canvas(),
                tN = !LN && dN.isReady() && eN.isConnected ? (0, fN.f)(eN) : null;
              null !== tN ? XN = tN : NN > 1 && !LN && nN(NN - 1)
            }))
          };
          nN(rN.b)
        },
        hitMask: () => XN,
        close: () => {
          var NN;
          LN = !0, null === (NN = YN) || void 0 === NN || NN(), dN.close()
        }
      }
    }

    function RN(NN, nN) {
      return new Promise((eN => {
        const tN = ON => {
          (0, VN.b)((() => {
            if (!nN()) return void eN(null);
            const VN = NN.isConnected ? (0, FN.h)((0, FN.e)(NN)) : null;
            null !== VN || ON <= 1 || !NN.isConnected ? eN(VN) : tN(ON - 1)
          }))
        };
        tN(rN.b)
      }))
    }
  },
  39734: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => tN,
      e: () => VN
    });
    const tN = 4e5,
      ON = 2;

    function VN(NN, nN, eN) {
      let [VN, uN] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [NN, nN], KN = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : tN, HN = Math.min(Number.isFinite(eN) && eN > 0 ? eN : 1, ON);
      const FN = Math.max(0, VN, NN) * Math.max(0, uN, nN) * HN * HN;
      return FN > KN && (HN *= Math.sqrt(KN / FN)), [Math.max(1, Math.floor(Math.max(0, NN) * HN)), Math.max(1, Math.floor(Math.max(0, nN) * HN))]
    }
  },
  40165: (NN, nN, eN) => {
    function tN(NN) {
      return "fetch" === NN || "timeout" === NN || "integrity" === NN ? "download" : "browser"
    }
    eN.d(nN, {
      b: () => ON,
      f: () => HN,
      j: () => fN,
      m: () => KN,
      p: () => uN,
      s: () => FN,
      t: () => tN,
      u: () => VN
    });
    const ON = "https://discord.gg/playbloxd";

    function VN(NN, nN) {
      return "download" === NN ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === NN || "noContext" === NN || "graphicsLost" === NN ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${NN}Title`,
        help: `wasmUnsupported:${NN}Help${nN?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: nN ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: nN ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === NN ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function uN(NN, nN) {
      return {
        ...VN(NN, nN),
        help: nN ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${NN}StillHelp`
      }
    }

    function KN(NN) {
      return {
        icon: "face-dizzy",
        title: `wasmUnsupported:${NN}Title`,
        help: "wasmScreens:noContextHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      }
    }

    function HN(NN, nN) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: nN ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: NN.code
        },
        discordLink: nN,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function FN() {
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

    function fN(NN, nN, eN) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: eN ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: NN.reason
        },
        discordLink: null === NN.name,
        confirm: nN ? "general:reconnect" : NN.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);