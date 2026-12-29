export const id = 310;
export const ids = [310];
export const modules = {
  42306: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      rasterNametag: () => wk
    });
    var Xk = Ck(42309),
      Sk = Ck(42312),
      Tk = Ck(42399);
    async function wk(kk) {
      var ek;
      await Tk.j.load();
      const Ck = {
          name: kk.name,
          info: null,
          colour: null !== (ek = kk.nameColour) && void 0 !== ek ? ek : "default",
          ranks: kk.ranks,
          effects: [],
          health: null,
          ki: null,
          hideNameSeed: null,
          player: !kk.isYou && void 0 === kk.relation
        },
        wk = document.createElement("canvas");
      wk.getContext("2d", {
        willReadFrequently: !0
      });
      const [ik, Gk] = (0, Sk.e)((0, Sk.i)(Xk.c.Nametag, Ck), wk, !0);
      return 0 === ik || 0 === Gk ? null : {
        src: wk.toDataURL("image/png"),
        width: ik,
        height: Gk
      }
    }
  },
  42277: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      holdPreviewsLow: () => Tk.f,
      openLiveFigure: () => fk,
      pageRenderBackend: () => yk.R,
      rasterNametag: () => Ak.rasterNametag,
      yoursOnly: () => Uk
    });
    var Xk = Ck(5027),
      Sk = Ck(40190),
      Tk = Ck(42283),
      wk = Ck(42290),
      ik = Ck(6314),
      Gk = Ck(7119);
    var Vk = Ck(42292),
      Yk = Ck(42296);
    const dk = 16,
      uk = 40;
    let Kk = null;

    function Qk(kk, ek) {
      let {
        canvas: Ck,
        x: Xk,
        width: Sk
      } = kk;
      if (0 === Sk || 0 === Ck.height) return null;
      if (Kk ??= document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        }), null === Kk) return null;
      const Tk = Kk.canvas;
      Tk.height = Math.min(Ck.height, ek), Tk.width = Math.max(1, Math.round(Sk * Tk.height / Ck.height));
      const wk = Kk;
      return wk.imageSmoothingQuality = "high", wk.drawImage(Ck, Xk, 0, Sk, Ck.height, 0, 0, Tk.width, Tk.height), {
        cols: Tk.width,
        rows: Tk.height,
        pixels: wk.getImageData(0, 0, Tk.width, Tk.height).data
      }
    }
    var Jk = Ck(758),
      Pk = Ck(5199);
    const xk = 30,
      ck = 1e4;
    var Ak = Ck(42306),
      yk = Ck(42433);
    const Uk = !1,
      Rk = (lk = {
        joinedAt: Tk.H,
        playable: Tk.I
      }, {
        minGapMs: () => {
          const kk = lk.joinedAt();
          return null !== kk && pk() - kk >= 1500 && !lk.playable() ? 1e3 : 250
        },
        now: pk = () => performance.now()
      });
    var lk, pk;
    const nk = wk.c * Gk.g / Gk.c;

    function fk(kk, ek, Ck, Gk) {
      const Kk = Sk.h.openCharacter(kk, "player");
      let Ak = !1,
        yk = !1,
        Uk = null,
        lk = {
          alpha: Xk.d.player.yaw,
          beta: Xk.d.player.pitch
        };
      let pk = null,
        fk = null,
        Zk = !1;
      const ak = kk => ek => {
          const Ck = () => {
            (0, Tk.e)((() => {
              const Xk = Kk.lastShown();
              Ak || !Zk || "whole" === Xk || kk && "capped" === Xk ? ek() : Ck()
            }))
          };
          Ck()
        },
        qk = async () => {
          const kk = Kk.dev.canvas(),
            ek = await (Xk = () => kk.isConnected && function(kk) {
              const ek = Qk((0, Vk.c)(kk), dk);
              return null !== ek && (0, Yk.c)(ek.pixels)
            }(kk), Sk = ak(!0), Tk = () => !Ak && Kk.isReady(), wk = Rk, new Promise((kk => {
              let ek = Number.NEGATIVE_INFINITY;
              const Ck = () => {
                Sk((() => {
                  try {
                    if (!Tk()) return void kk(!1);
                    const Sk = wk.now(),
                      ik = "function" === typeof wk.minGapMs ? wk.minGapMs() : wk.minGapMs;
                    if (Sk - ek >= ik && (ek = Sk, Xk())) return void kk(!0);
                    Ck()
                  } catch (Sk) {
                    console.warn("[loading-character] couldn't read a figure's frame", Sk), kk(!1)
                  }
                }))
              };
              Ck()
            })));
          var Xk, Sk, Tk, wk;
          return !ek || Ak || yk || (yk = !0, Ck(!0)), ek
        };
      return Kk.ready.then((() => !Ak && function(kk, ek, Ck) {
        for (const wk of Jk.s) {
          var Xk;
          kk.setCosmetic(wk, null !== (Xk = ek.cosmetics[wk]) && void 0 !== Xk ? Xk : (0, Pk.d)(wk))
        }
        const Sk = Promise.all(Jk.s.map((ek => kk.untilDrawn(ek)))).then((() => {
            var ek;
            return null === (ek = kk.untilShown) || void 0 === ek ? void 0 : ek.call(kk)
          })).then((() => !0)),
          Tk = new Promise((kk => {
            setTimeout((() => {
              Ck((() => {
                kk(!1)
              }))
            }), ck)
          }));
        return Promise.race([Sk, Tk])
      }(Kk, ek, Tk.e))).then((async kk => {
        if (!Ak && Kk.isReady() && (Zk = kk, await qk() && kk)) return (0, Vk.d)(Kk.dev.canvas(), (() => !Ak && Kk.isReady()), Gk, xk, ak(!1))
      })).catch((kk => {
        console.warn("[loading-character] a figure couldn't draw", kk)
      })), {
        resize: (kk, ek) => {
          const Xk = (0, wk.f)(kk, ek, window.devicePixelRatio, void 0, nk),
            Sk = null !== Uk && (Uk[0] !== Xk[0] || Uk[1] !== Xk[1]);
          Uk = Xk, Kk.resize(kk, ek, nk), Sk && yk && (yk = !1, Ck(!1), qk())
        },
        turn: (kk, ek) => {
          !Ak && Kk.isReady() && ((kk, ek) => {
            lk = (0, ik.l)(lk, kk, ek), Kk.setOrbit({
              yaw: lk.alpha,
              pitch: lk.beta
            })
          })(kk, ek)
        },
        readHitMask: () => {
          var kk;
          null === (kk = fk) || void 0 === kk || kk();
          const ek = kk => {
            fk = (0, Tk.e)((() => {
              fk = null;
              const Ck = Kk.dev.canvas(),
                Xk = !Ak && Kk.isReady() && Ck.isConnected ? function(kk) {
                  const ek = Qk({
                    canvas: kk,
                    x: 0,
                    width: kk.width
                  }, uk);
                  if (null === ek || !(0, Yk.c)(ek.pixels)) return null;
                  const Ck = new Uint8Array(ek.cols * ek.rows);
                  for (let Xk = 0; Xk < Ck.length; Xk++) Ck[Xk] = 0 !== ek.pixels[4 * Xk + 3] ? 1 : 0;
                  return {
                    cols: ek.cols,
                    rows: ek.rows,
                    drawn: Ck
                  }
                }(Ck) : null;
              null !== Xk ? pk = Xk : kk > 1 && !Ak && ek(kk - 1)
            }))
          };
          ek(xk)
        },
        hitMask: () => pk,
        close: () => {
          var kk;
          Ak = !0, null === (kk = fk) || void 0 === kk || kk(), Kk.close()
        }
      }
    }
  },
  42290: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Xk,
      d: () => Sk,
      f: () => wk
    });
    const Xk = 4e5,
      Sk = 16e5,
      Tk = 2;

    function wk(kk, ek, Ck) {
      let [Sk, wk] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [kk, ek], ik = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Xk, Gk = Math.min(Number.isFinite(Ck) && Ck > 0 ? Ck : 1, Tk);
      const Vk = Math.max(0, Sk, kk) * Math.max(0, wk, ek) * Gk * Gk;
      return Vk > ik && (Gk *= Math.sqrt(ik / Vk)), [Math.max(1, Math.floor(Math.max(0, kk) * Gk)), Math.max(1, Math.floor(Math.max(0, ek) * Gk))]
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);