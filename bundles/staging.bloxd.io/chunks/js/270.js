export const id = 270;
export const ids = [269, 270];
export const modules = {
  55243: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      CharacterPreview: () => Sk
    });
    var rk = jk(1383),
      Yk = jk.n(rk),
      Qk = jk(76),
      wk = jk(5675),
      Tk = jk(791),
      ck = jk(4602),
      yk = jk(4904),
      Uk = jk(39173),
      Ak = jk(5620),
      Ck = jk(4824),
      Ek = jk(1671),
      Gk = jk(4899),
      Lk = jk(4908),
      Dk = jk(38587),
      bk = jk(1413);

    function Bk(kk, Rk, jk, rk) {
      let {
        framing: Yk,
        owner: Qk
      } = jk;
      try {
        (0, Ek.logClientErrorFromEveryPage)(Rk, {
          site: "characterPreview",
          step: kk,
          framing: Yk,
          owner: Qk,
          client: Uk.f.client(),
          ...null === rk || void 0 === rk ? void 0 : rk()
        })
      } catch (wk) {
        console.warn("Failed to log the character preview's failure", wk)
      }
    }
    const Ik = new Set;
    let dk = null;
    const lk = [],
      Sk = (0, Qk.memo)((0, Qk.forwardRef)((function(kk, Rk) {
        let {
          onReady: jk,
          onDrawn: rk,
          onLateDrawn: Ek,
          onSetupFailed: Sk,
          owner: qk = "other",
          framing: nk = "player",
          forcedCosmetics: Kk,
          UA: ak,
          emotePlaySeq: pk,
          turntableFromYaw: zk = null,
          nametag: Fk,
          loadingCover: Hk = !0,
          loadingOutfit: Zk,
          zoom: tk,
          still: Xk = !1,
          OR: xk = !1
        } = kk;
        const Jk = (0, Qk.useRef)(null),
          {
            width: Nk,
            height: vk
          } = (0, wk.e)(Jk),
          fk = (0, Qk.useRef)({
            width: Nk,
            height: vk
          });
        fk.current = {
          width: Nk,
          height: vk
        };
        const ik = (0, Qk.useRef)(null),
          Vk = (0, Qk.useRef)({}),
          sk = (0, Qk.useRef)({}),
          [uk, Pk] = (0, Qk.useState)(0),
          mk = (0, Qk.useRef)(0),
          hk = uk > 0,
          gk = (0, Qk.useRef)(jk);
        gk.current = jk;
        const ek = (0, Qk.useRef)(rk);
        ek.current = rk;
        const Wk = (0, Qk.useRef)(Ek);
        Wk.current = Ek;
        const Ok = (0, Qk.useRef)(Sk);
        Ok.current = Sk;
        const Mk = (0, Qk.useRef)(null),
          kR = (0, Qk.useRef)(!1),
          RR = (0, Qk.useRef)(Fk);
        RR.current = Fk;
        const jR = (0, Qk.useRef)(tk);
        jR.current = tk;
        const rR = (0, Qk.useRef)(tk),
          YR = (0, Qk.useRef)(0),
          QR = (0, Qk.useRef)(!1),
          [wR, TR] = (0, Qk.useState)(!0),
          cR = (0, Qk.useRef)(!0),
          yR = (0, Qk.useCallback)((kk => {
            cR.current = kk, TR(kk)
          }), []),
          UR = Hk && wR,
          [AR, CR] = (0, Qk.useState)(UR),
          [ER, GR] = (0, Qk.useState)(!1);
        AR !== UR && (CR(UR), GR(!UR && Hk));
        const LR = (0, Qk.useCallback)((() => {
            GR(!1)
          }), []),
          [DR, bR] = (0, Qk.useState)(),
          BR = Object.keys(Vk.current).length > 0 ? Vk.current : null !== Zk && void 0 !== Zk ? Zk : {},
          IR = null !== DR && void 0 !== DR ? DR : (0, Lk.r)(BR, Kk),
          [dR] = (0, Qk.useState)((() => (0, Gk.k)(Uk.f))),
          lR = (0, Qk.useRef)({
            framing: nk,
            owner: qk
          }),
          SR = (0, Qk.useCallback)((() => {
            const kk = ik.current,
              Rk = Boolean(ek.current) && !kR.current,
              jk = cR.current;
            if (!kk || !Rk && !jk || !QR.current) return;
            const rk = {};
            Mk.current = rk, queueMicrotask((() => {
              if (Mk.current !== rk) return;
              jk && ik.current === kk && bR((0, Lk.r)(Vk.current, sk.current));
              const Yk = Promise.all(Tk.u.map((Rk => kk.untilDrawn(Rk)))).then((() => {
                  var Rk;
                  return !(null !== (Rk = kk.cantDraw) && void 0 !== Rk && Rk.call(kk))
                }), (Rk => (console.error("Failed to draw the character preview", Rk), ik.current === kk && Mk.current === rk && kk.isReady() && Bk("draw", Rk, lR.current), !1))),
                Qk = new Promise((kk => {
                  setTimeout((() => {
                    kk("capped")
                  }), 1e4)
                }));
              Promise.race([Yk, Qk]).then((Qk => {
                if (ik.current !== kk || Mk.current !== rk) return;
                jk && cR.current && yR(!1);
                const wk = ek.current;
                Rk && !kR.current && wk && (kR.current = !0, "capped" === Qk ? function(kk, Rk, jk, rk, Yk) {
                  Ik.has(jk.owner) || (Ik.add(jk.owner), Bk("unfinished", new Error("the character preview hadn't drawn after 10000 ms"), jk, (() => {
                    var Rk;
                    return {
                      ...null === (Rk = kk.drawWaitState) || void 0 === Rk ? void 0 : Rk.call(kk),
                      ...(0, Dk.deviceLogFields)()
                    }
                  }))), rk(!1), Rk.then((kk => {
                    kk && Yk()
                  }))
                }(kk, Yk, lR.current, wk, (() => {
                  var Rk;
                  ik.current === kk && Mk.current === rk && kk.isReady() && (null === (Rk = Wk.current) || void 0 === Rk || Rk.call(Wk))
                })) : wk(Qk))
              }))
            }))
          }), [yR]);
        return (0, Qk.useImperativeHandle)(Rk, (() => {
          const kk = (kk, Rk) => {
            var jk;
            (Vk.current[kk] = Rk, null !== Kk && void 0 !== Kk && Kk[kk]) || (null === (jk = ik.current) || void 0 === jk || jk.setCosmetic(kk, Rk), SR())
          };
          return {
            updateCosmetic: kk,
            setAllCosmetics(Rk) {
              for (const rk of Tk.u) {
                var jk;
                kk(rk, null !== (jk = Rk[rk]) && void 0 !== jk ? jk : (0, ck.c)(rk))
              }
            },
            isReady() {
              var kk, Rk;
              return null !== (kk = null === (Rk = ik.current) || void 0 === Rk ? void 0 : Rk.isReady()) && void 0 !== kk && kk
            },
            resetCamera() {
              var kk;
              null === (kk = ik.current) || void 0 === kk || kk.resetCamera()
            },
            setOrbit(kk) {
              var Rk;
              null === (Rk = ik.current) || void 0 === Rk || Rk.setOrbit(kk)
            },
            turnCamera(kk) {
              var Rk;
              const jk = yk.e[nk];
              null === (Rk = ik.current) || void 0 === Rk || Rk.setOrbit({
                ...jk,
                yaw: jk.yaw + kk
              })
            },
            async ensureReadyForCapture(kk) {
              var Rk;
              await (null === (Rk = ik.current) || void 0 === Rk ? void 0 : Rk.untilDrawn(kk))
            },
            getDevTools() {
              var kk;
              return null !== (kk = ik.current) && void 0 !== kk && kk.isReady() ? ik.current.dev : null
            },
            hideNametag() {
              var kk;
              return YR.current++, null === (kk = ik.current) || void 0 === kk || kk.setNametag(null), () => {
                var kk, Rk;
                (YR.current--, 0 === YR.current) && (null === (kk = ik.current) || void 0 === kk || kk.setNametag(null !== (Rk = RR.current) && void 0 !== Rk ? Rk : null))
              }
            }
          }
        }), [Kk, nk, SR]), (0, Qk.useEffect)((() => {
          const kk = Ak.b.register(qk);
          let Rk = !0;
          const jk = kk => {
            const jk = ik.current,
              rk = Uk.f.openCharacter(Jk.current, nk);
            if (ik.current = rk, dk = rk, jk) {
              jk.close();
              const {
                width: kk,
                height: Rk
              } = fk.current;
              kk > 0 && Rk > 0 && rk.resize(kk, Rk)
            }
            sk.current = {}, Pk(0), kk && yR(!0), rk.ready.then((() => {
              if (Rk && ik.current === rk)
                if (mk.current++, Pk(mk.current), rR.current = jR.current, kk && rk.resetCamera(), void 0 !== jR.current && rk.setZoom(jR.current), kk)
                  for (const kk of Tk.u) {
                    var jk;
                    rk.setCosmetic(kk, null !== (jk = Vk.current[kk]) && void 0 !== jk ? jk : (0, ck.c)(kk))
                  } else gk.current()
            })).catch((kk => {
              var jk;
              (console.error("Failed to set up the character preview", kk), Rk && ik.current === rk) && (yR(!1), Bk("setup", kk, lR.current), null === (jk = Ok.current) || void 0 === jk || jk.call(Ok))
            }))
          };
          jk(!1);
          const rk = {
            reopen: () => {
              jk(!0)
            }
          };
          return lk.push(rk), () => {
            Rk = !1, kk();
            const jk = ik.current;
            dk === jk && (jk.resetCamera(), dk = null), jk.close(), ik.current = null;
            const Yk = lk.indexOf(rk);
            if (lk.splice(Yk, 1), Yk === lk.length && Yk > 0) {
              const kk = lk[Yk - 1];
              queueMicrotask((() => {
                lk.at(-1) === kk && null === dk && Uk.f.sharesCharacter() && kk.reopen()
              }))
            }
          }
        }), []), (0, Qk.useEffect)((() => {
          ik.current.setStill(Xk)
        }), [Xk]), (0, Qk.useEffect)((() => {
          Nk <= 0 || vk <= 0 || ik.current.resize(Nk, vk)
        }), [Nk, vk]), (0, Qk.useEffect)((() => {
          const kk = Uk.f.sharesCharacter() && dk !== ik.current;
          if (!hk || rR.current === tk || kk) return;
          rR.current = tk;
          const Rk = ik.current;
          void 0 === tk ? (Rk.resetCamera(), Rk.setOrbit(yk.e[nk])) : Rk.setZoom(tk)
        }), [tk, hk, nk]), (0, Qk.useEffect)((() => {
          if (0 === uk) return;
          const kk = sk.current;
          for (const Rk of Tk.u) {
            const jk = null === Kk || void 0 === Kk ? void 0 : Kk[Rk],
              rk = kk[Rk];
            jk && jk !== rk ? ik.current.setCosmetic(Rk, jk) : !jk && rk && Vk.current[Rk] && ik.current.setCosmetic(Rk, Vk.current[Rk])
          }
          sk.current = {
            ...Kk
          }, QR.current = !0, SR()
        }), [Kk, uk, SR]), (0, Qk.useEffect)((() => {
          hk && ik.current.playEmote(null !== ak && void 0 !== ak ? ak : null)
        }), [ak, pk, hk]), (0, Qk.useEffect)((() => {
          hk && ik.current.showScene(xk)
        }), [xk, hk]), (0, Qk.useEffect)((() => {
          hk && 0 === YR.current && ik.current.setNametag(null !== Fk && void 0 !== Fk ? Fk : null)
        }), [Fk, hk]), (0, Qk.useEffect)((() => {
          if (!ER) return;
          const kk = window.setTimeout(LR, 500);
          return () => {
            window.clearTimeout(kk)
          }
        }), [ER, LR]), (0, Qk.useEffect)((() => {
          if (!hk || null === zk || UR) return;
          const kk = ik.current,
            {
              pitch: Rk,
              radius: jk
            } = yk.e[nk];
          if (kk.setOrbit({
              yaw: (0, Lk.q)(zk),
              pitch: Rk,
              radius: jk
            }), (0, Ck.b)()) return () => {
            dk === kk && kk.resetCamera()
          };
          const rk = performance.now();
          let Yk = 0;
          const Qk = wk => {
            ik.current === kk && (kk.setOrbit({
              yaw: zk + (wk - rk) / 6e3 * 2 * Math.PI,
              pitch: Rk,
              radius: jk
            }), Yk = requestAnimationFrame(Qk))
          };
          return Yk = requestAnimationFrame(Qk), () => {
            cancelAnimationFrame(Yk), dk === kk && kk.resetCamera()
          }
        }), [hk, zk, UR]), (0, bk.jsx)("div", {
          className: Yk()("CharCustomisationPreview", {
            CharCustomisationPreviewLoading: UR,
            CharCustomisationPreviewJsCanvas: dR
          }),
          ref: Jk,
          children: (UR || ER) && (0, bk.jsx)(Gk.g, {
            framing: nk,
            turntableFromYaw: zk,
            zoom: tk,
            outfit: IR,
            leaving: !UR,
            onGone: LR
          })
        })
      })))
  },
  38587: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      deviceLogFields: () => wk
    });
    var rk = jk(3125),
      Yk = jk(975);

    function Qk(kk) {
      return "number" === typeof kk && Number.isFinite(kk) && kk > 0 ? String(kk) : "unknown"
    }

    function wk() {
      var kk;
      return {
        gpu: null !== (kk = (0, Yk.w)()) && void 0 !== kk ? kk : "unknown",
        deviceMemory: Qk((0, rk.q)()),
        cores: Qk(navigator.hardwareConcurrency)
      }
    }
  },
  39181: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => wk,
      g: () => Uk
    });
    var rk = jk(2082),
      Yk = jk(4904),
      Qk = jk(4921);

    function wk(kk) {
      var Rk;
      return {
        ...Yk.e.store,
        yaw: Yk.e.store.yaw + (null !== (Rk = rk.d[kk].previewYaw) && void 0 !== Rk ? Rk : 0)
      }
    }

    function Tk(kk, Rk) {
      kk instanceof Promise ? kk.then(Rk).catch((kk => {
        console.error("Couldn't open the preview", kk)
      })) : Rk(kk)
    }
    class ck {
      constructor(kk) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Tk(kk, (kk => {
          this.closed ? kk.close() : (this.opened = kk, null !== this.size && kk.resize(this.size.width, this.size.height), null !== this.view && kk.show(this.view))
        }))
      }
      show(kk) {
        var Rk;
        this.view = kk, null === (Rk = this.opened) || void 0 === Rk || Rk.show(kk)
      }
      resize(kk, Rk) {
        var jk;
        this.size = {
          width: kk,
          height: Rk
        }, null === (jk = this.opened) || void 0 === jk || jk.resize(kk, Rk)
      }
      close() {
        var kk;
        this.closed = !0, null === (kk = this.opened) || void 0 === kk || kk.close(), this.opened = null
      }
    }
    class yk {
      constructor(kk) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(kk).then((kk => kk.ready)), Tk(kk, (kk => {
          if (this.closed) kk.close();
          else {
            this.opened = kk, null !== this.size && kk.resize(...this.size);
            for (const [Rk, jk] of this.cosmetics) kk.setCosmetic(Rk, jk);
            null !== this.armour && kk.setArmour(this.armour), this.still && kk.setStill(!0), this.sceneShown && kk.showScene(!0), this.parked && kk.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var kk, Rk;
        return null !== (kk = null === (Rk = this.opened) || void 0 === Rk ? void 0 : Rk.isReady()) && void 0 !== kk && kk
      }
      setCosmetic(kk, Rk) {
        var jk;
        this.cosmetics.set(kk, Rk), null === (jk = this.opened) || void 0 === jk || jk.setCosmetic(kk, Rk)
      }
      setNametag(kk) {
        var Rk;
        null === (Rk = this.opened) || void 0 === Rk || Rk.setNametag(kk)
      }
      playEmote(kk) {
        var Rk;
        null === (Rk = this.opened) || void 0 === Rk || Rk.playEmote(kk)
      }
      setArmour(kk) {
        var Rk;
        this.armour = kk, null === (Rk = this.opened) || void 0 === Rk || Rk.setArmour(kk)
      }
      showScene(kk) {
        var Rk;
        this.sceneShown = kk, null === (Rk = this.opened) || void 0 === Rk || Rk.showScene(kk)
      }
      setParked(kk) {
        var Rk;
        this.parked = kk, null === (Rk = this.opened) || void 0 === Rk || Rk.setParked(kk)
      }
      setStill(kk) {
        var Rk;
        this.still = kk, null === (Rk = this.opened) || void 0 === Rk || Rk.setStill(kk)
      }
      setOrbit(kk) {
        var Rk;
        null === (Rk = this.opened) || void 0 === Rk || Rk.setOrbit(kk)
      }
      resetCamera() {
        var kk;
        null === (kk = this.opened) || void 0 === kk || kk.resetCamera()
      }
      setZoom(kk) {
        var Rk;
        null === (Rk = this.opened) || void 0 === Rk || Rk.setZoom(kk)
      }
      async untilDrawn(kk) {
        var Rk;
        await this.ready, await (null === (Rk = this.opened) || void 0 === Rk ? void 0 : Rk.untilDrawn(kk))
      }
      drawWaitState() {
        var kk, Rk, jk;
        return null === this.opened ? {
          opened: "false"
        } : null !== (kk = null === (Rk = (jk = this.opened).drawWaitState) || void 0 === Rk ? void 0 : Rk.call(jk)) && void 0 !== kk ? kk : {}
      }
      cantDraw() {
        var kk, Rk, jk;
        return null !== (kk = null === (Rk = this.opened) || void 0 === Rk || null === (jk = Rk.cantDraw) || void 0 === jk ? void 0 : jk.call(Rk)) && void 0 !== kk && kk
      }
      resize() {
        for (var kk, Rk = arguments.length, jk = new Array(Rk), rk = 0; rk < Rk; rk++) jk[rk] = arguments[rk];
        this.size = jk, null === (kk = this.opened) || void 0 === kk || kk.resize(...jk)
      }
      close() {
        var kk;
        this.closed = !0, null === (kk = this.opened) || void 0 === kk || kk.close(), this.opened = null
      }
    }
    const Uk = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(kk) {
        this.host = kk
      }
      setDefaultHost(kk) {
        this.makeDefault = kk
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(kk) {
        return new ck(this.current().openMob(kk))
      }
      openPet(kk) {
        return new ck(this.current().openPet(kk))
      }
      openMobLineup(kk) {
        return new ck(this.current().openMobLineup(kk))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(kk, Rk) {
        return new yk(this.current().openCharacter(kk, Rk))
      }
    };
    (0, Qk.e)((() => Uk.client()))
  },
  39173: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => rk.e,
      e: () => wk,
      f: () => rk.g
    });
    var rk = jk(39181);
    class Yk {
      constructor(kk) {
        this.load = kk, this.loaded = null, this.loading = null
      }
      run(kk) {
        return null !== this.loaded ? kk(this.loaded) : (this.loading ??= this.load().then((kk => (this.loaded = kk, kk)), (kk => {
          throw this.loading = null, kk
        })), this.loading.then(kk))
      }
    }
    class Qk {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new Yk((() => Promise.all([jk.e(104), jk.e(139), jk.e(105), jk.e(107), jk.e(106), jk.e(108), jk.e(103), jk.e(366), jk.e(341), jk.e(340), jk.e(110), jk.e(260), jk.e(137), jk.e(227), jk.e(328), jk.e(178), jk.e(169), jk.e(365), jk.e(363), jk.e(109), jk.e(364), jk.e(127), jk.e(177)]).then((() => jk(44757))))), this.characterScene = new Yk((() => Promise.all([jk.e(104), jk.e(139), jk.e(105), jk.e(107), jk.e(106), jk.e(108), jk.e(103), jk.e(219), jk.e(366), jk.e(341), jk.e(340), jk.e(110), jk.e(260), jk.e(296), jk.e(137), jk.e(227), jk.e(328), jk.e(132), jk.e(178), jk.e(169), jk.e(365), jk.e(363), jk.e(109), jk.e(364), jk.e(127), jk.e(226)]).then((() => jk(45660)))))
      }
      openMob(kk) {
        return this.mobScene.run((Rk => Rk.openMobPreview(kk)))
      }
      openPet(kk) {
        return this.mobScene.run((Rk => Rk.openPetPreview(kk)))
      }
      openMobLineup(kk) {
        return this.mobScene.run((Rk => Rk.openMobLineupPreview(kk)))
      }
      openCharacter(kk, Rk) {
        return this.characterScene.run((jk => jk.openCharacterPreview(kk, Rk)))
      }
    }

    function wk(kk) {
      return rk.g.openMobLineup(kk)
    }
    rk.g.setDefaultHost((() => new Qk))
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);