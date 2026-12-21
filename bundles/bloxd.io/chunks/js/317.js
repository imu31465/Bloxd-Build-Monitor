export const id = 317;
export const ids = [317];
export const modules = {
  41406: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      rasterNametag: () => wk
    });
    var rk = jk(41415),
      Yk = jk(41420),
      Qk = jk(41522);
    async function wk(kk) {
      var Rk;
      await Qk.k.load();
      const jk = {
          name: kk.name,
          info: null,
          colour: null !== (Rk = kk.nameColour) && void 0 !== Rk ? Rk : "default",
          ranks: kk.ranks,
          effects: [],
          health: null,
          MT: null,
          hideNameSeed: null,
          player: !kk.isYou && void 0 === kk.relation
        },
        wk = document.createElement("canvas");
      wk.getContext("2d", {
        willReadFrequently: !0
      });
      const [Tk, ck] = (0, Yk.d)((0, Yk.f)(rk.d.Nametag, jk), wk, !0);
      return 0 === Tk || 0 === ck ? null : {
        src: wk.toDataURL("image/png"),
        width: Tk,
        height: ck
      }
    }
  },
  41371: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      capturePreviewPicture: () => pk,
      holdPreviewsLow: () => Qk.g,
      openLiveFigure: () => ak,
      pageRenderBackend: () => dk.K,
      rasterNametag: () => Ik.rasterNametag,
      yoursOnly: () => lk
    });
    var rk = jk(4904),
      Yk = jk(39173),
      Qk = jk(41380),
      wk = jk(41384),
      Tk = jk(5612),
      ck = jk(6469);
    var yk = jk(41393),
      Uk = jk(41396);
    const Ak = 16,
      Ck = 40;
    let Ek = null;

    function Gk(kk, Rk) {
      let {
        canvas: jk,
        x: rk,
        width: Yk
      } = kk;
      if (0 === Yk || 0 === jk.height) return null;
      if (Ek ??= document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        }), null === Ek) return null;
      const Qk = Ek.canvas;
      Qk.height = Math.min(jk.height, Rk), Qk.width = Math.max(1, Math.round(Yk * Qk.height / jk.height));
      const wk = Ek;
      return wk.imageSmoothingQuality = "high", wk.drawImage(jk, rk, 0, Yk, jk.height, 0, 0, Qk.width, Qk.height), {
        cols: Qk.width,
        rows: Qk.height,
        pixels: wk.getImageData(0, 0, Qk.width, Qk.height).data
      }
    }
    var Lk = jk(791),
      Dk = jk(4602);
    const bk = 30,
      Bk = 1e4;
    var Ik = jk(41406),
      dk = jk(41548);
    const lk = !1,
      Sk = (qk = {
        joinedAt: Qk.x,
        playable: Qk.B
      }, {
        minGapMs: () => {
          const kk = qk.joinedAt();
          return null !== kk && nk() - kk >= 1500 && !qk.playable() ? 1e3 : 250
        },
        now: nk = () => performance.now()
      });
    var qk, nk;
    const Kk = wk.d * ck.e / ck.c;

    function ak(kk, Rk, jk, ck) {
      const Ek = Yk.f.openCharacter(kk, "player");
      let Ik = !1,
        dk = !1,
        lk = null,
        qk = {
          alpha: rk.e.player.yaw,
          beta: rk.e.player.pitch
        };
      let nk = null,
        ak = null;
      const pk = async () => {
        const kk = Ek.dev.canvas(),
          Rk = await (rk = () => kk.isConnected && function(kk) {
            const Rk = Gk((0, yk.b)(kk), Ak);
            return null !== Rk && (0, Uk.d)(Rk.pixels)
          }(kk), Yk = Qk.e, wk = () => !Ik && Ek.isReady(), Tk = Sk, new Promise((kk => {
            let Rk = Number.NEGATIVE_INFINITY;
            const jk = () => {
              Yk((() => {
                try {
                  if (!wk()) return void kk(!1);
                  const Yk = Tk.now(),
                    Qk = "function" === typeof Tk.minGapMs ? Tk.minGapMs() : Tk.minGapMs;
                  if (Yk - Rk >= Qk && (Rk = Yk, rk())) return void kk(!0);
                  jk()
                } catch (Yk) {
                  console.warn("[loading-character] couldn't read a figure's frame", Yk), kk(!1)
                }
              }))
            };
            jk()
          })));
        var rk, Yk, wk, Tk;
        return !Rk || Ik || dk || (dk = !0, jk(!0)), Rk
      };
      return Ek.ready.then((() => !Ik && function(kk, Rk, jk) {
        for (const wk of Lk.u) {
          var rk;
          kk.setCosmetic(wk, null !== (rk = Rk.cosmetics[wk]) && void 0 !== rk ? rk : (0, Dk.c)(wk))
        }
        const Yk = Promise.all(Lk.u.map((Rk => kk.untilDrawn(Rk)))).then((() => !0)),
          Qk = new Promise((kk => {
            setTimeout((() => {
              jk((() => {
                kk(!1)
              }))
            }), Bk)
          }));
        return Promise.race([Yk, Qk])
      }(Ek, Rk, Qk.e))).then((async kk => {
        if (!Ik && Ek.isReady() && await pk() && kk) return (0, yk.c)(Ek.dev.canvas(), (() => !Ik && Ek.isReady()), ck, bk)
      })).catch((kk => {
        console.warn("[loading-character] a figure couldn't draw", kk)
      })), {
        resize: (kk, Rk) => {
          const rk = (0, wk.f)(kk, Rk, window.devicePixelRatio, void 0, Kk),
            Yk = null !== lk && (lk[0] !== rk[0] || lk[1] !== rk[1]);
          lk = rk, Ek.resize(kk, Rk, Kk), Yk && dk && (dk = !1, jk(!1), pk())
        },
        turn: (kk, Rk) => {
          !Ik && Ek.isReady() && ((kk, Rk) => {
            qk = (0, Tk.h)(qk, kk, Rk), Ek.setOrbit({
              yaw: qk.alpha,
              pitch: qk.beta
            })
          })(kk, Rk)
        },
        readHitMask: () => {
          var kk;
          null === (kk = ak) || void 0 === kk || kk();
          const Rk = kk => {
            ak = (0, Qk.e)((() => {
              ak = null;
              const jk = Ek.dev.canvas(),
                rk = !Ik && Ek.isReady() && jk.isConnected ? function(kk) {
                  const Rk = Gk({
                    canvas: kk,
                    x: 0,
                    width: kk.width
                  }, Ck);
                  if (null === Rk || !(0, Uk.d)(Rk.pixels)) return null;
                  const jk = new Uint8Array(Rk.cols * Rk.rows);
                  for (let rk = 0; rk < jk.length; rk++) jk[rk] = 0 !== Rk.pixels[4 * rk + 3] ? 1 : 0;
                  return {
                    cols: Rk.cols,
                    rows: Rk.rows,
                    drawn: jk
                  }
                }(jk) : null;
              null !== rk ? nk = rk : kk > 1 && !Ik && Rk(kk - 1)
            }))
          };
          Rk(bk)
        },
        hitMask: () => nk,
        close: () => {
          var kk;
          Ik = !0, null === (kk = ak) || void 0 === kk || kk(), Ek.close()
        }
      }
    }

    function pk(kk, Rk) {
      return new Promise((jk => {
        const rk = Yk => {
          (0, Qk.e)((() => {
            if (!Rk()) return void jk(null);
            const Qk = kk.isConnected ? (0, yk.f)((0, yk.b)(kk)) : null;
            null !== Qk || Yk <= 1 || !kk.isConnected ? jk(Qk) : rk(Yk - 1)
          }))
        };
        rk(bk)
      }))
    }
  },
  41384: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => rk,
      f: () => Qk
    });
    const rk = 4e5,
      Yk = 2;

    function Qk(kk, Rk, jk) {
      let [Qk, wk] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [kk, Rk], Tk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : rk, ck = Math.min(Number.isFinite(jk) && jk > 0 ? jk : 1, Yk);
      const yk = Math.max(0, Qk, kk) * Math.max(0, wk, Rk) * ck * ck;
      return yk > Tk && (ck *= Math.sqrt(Tk / yk)), [Math.max(1, Math.floor(Math.max(0, kk) * ck)), Math.max(1, Math.floor(Math.max(0, Rk) * ck))]
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);