export const id = 274;
export const ids = [273, 274];
export const modules = {
  55272: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      CharacterPreview: () => Rk
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(62),
      wk = Ck(6367),
      ik = Ck(758),
      Gk = Ck(5199),
      Vk = Ck(5027),
      Yk = Ck(40190),
      dk = Ck(6318),
      uk = Ck(116),
      Kk = Ck(42290),
      Qk = Ck(5044),
      Jk = Ck(1644),
      Pk = Ck(5018),
      xk = Ck(5035),
      ck = Ck(39768),
      Ak = Ck(1402);

    function yk(kk, ek, Ck, Xk) {
      let {
        framing: Sk,
        owner: Tk
      } = Ck;
      try {
        (0, Jk.logClientErrorFromEveryPage)(ek, {
          site: "characterPreview",
          step: kk,
          framing: Sk,
          owner: Tk,
          client: Yk.h.client(),
          ...null === Xk || void 0 === Xk ? void 0 : Xk()
        })
      } catch (wk) {
        console.warn("Failed to log the character preview's failure", wk)
      }
    }
    const Uk = new Set;
    const Rk = (0, Tk.memo)((0, Tk.forwardRef)((function(kk, ek) {
      let {
        onReady: Ck,
        onDrawn: Xk,
        onLateDrawn: Jk,
        onSetupFailed: Rk,
        owner: lk = "other",
        framing: pk = "player",
        forcedCosmetics: nk,
        QG: fk,
        emotePlaySeq: Zk,
        turntableFromYaw: ak = null,
        openingTurn: qk = 0,
        nametag: bk,
        loadingCover: rk = !0,
        loadingOutfit: Mk,
        zoom: jk,
        still: Lk = !1,
        AS: zk = !1
      } = kk;
      const hk = (0, Tk.useRef)(null),
        {
          width: Dk,
          height: Ek
        } = (0, wk.d)(hk),
        sk = zk && !(0, uk.isMobile)() && "desktop" === (0, uk.getPlatformType)() ? Kk.d : void 0,
        Ik = (0, Tk.useRef)(null),
        tk = (0, Tk.useRef)({}),
        Wk = (0, Tk.useRef)({}),
        [Hk, vk] = (0, Tk.useState)(0),
        mk = (0, Tk.useRef)(0),
        Ok = Hk > 0,
        gk = (0, Tk.useRef)(Ck);
      gk.current = Ck;
      const Nk = (0, Tk.useRef)(Xk);
      Nk.current = Xk;
      const Bk = (0, Tk.useRef)(Jk);
      Bk.current = Jk;
      const Fk = (0, Tk.useRef)(Rk);
      Fk.current = Rk;
      const ke = (0, Tk.useRef)(null),
        ee = (0, Tk.useRef)(!1),
        Ce = (0, Tk.useRef)(bk);
      Ce.current = bk;
      const Xe = (0, Tk.useRef)(qk),
        Se = (0, Tk.useRef)(jk);
      Se.current = jk;
      const oe = (0, Tk.useRef)(jk),
        Te = (0, Tk.useRef)(0),
        we = (0, Tk.useRef)(!1),
        [ie, Ge] = (0, Tk.useState)(!0),
        Ve = (0, Tk.useRef)(!0),
        Ye = (0, Tk.useCallback)((kk => {
          Ve.current = kk, Ge(kk)
        }), []),
        de = rk && ie,
        [ue, Ke] = (0, Tk.useState)(de),
        [Qe, Je] = (0, Tk.useState)(!1);
      ue !== de && (Ke(de), Je(!de && rk));
      const Pe = (0, Tk.useCallback)((() => {
          Je(!1)
        }), []),
        [xe, ce] = (0, Tk.useState)(),
        Ae = Object.keys(tk.current).length > 0 ? tk.current : null !== Mk && void 0 !== Mk ? Mk : {},
        ye = null !== xe && void 0 !== xe ? xe : (0, xk.t)(Ae, nk),
        Ue = (0, Tk.useRef)({
          framing: pk,
          owner: lk
        }),
        Re = (0, Tk.useCallback)((() => {
          const kk = Ik.current,
            ek = Boolean(Nk.current) && !ee.current,
            Ck = Ve.current;
          if (!kk || !ek && !Ck || !we.current) return;
          const Xk = {};
          ke.current = Xk, queueMicrotask((() => {
            if (ke.current !== Xk) return;
            Ck && Ik.current === kk && ce((0, xk.t)(tk.current, Wk.current));
            const Sk = Promise.all(ik.s.map((ek => kk.untilDrawn(ek)))),
              Tk = Sk.then((() => function(kk) {
                var ek;
                const Ck = null === (ek = kk.untilShown) || void 0 === ek ? void 0 : ek.call(kk);
                return Ck ? new Promise((kk => {
                  const ek = setTimeout(kk, 1e4);
                  Ck.finally((() => {
                    clearTimeout(ek), kk()
                  }))
                })) : Promise.resolve()
              }(kk))).then((() => {
                var ek;
                return !(null !== (ek = kk.cantDraw) && void 0 !== ek && ek.call(kk))
              }), (ek => (console.error("Failed to draw the character preview", ek), Ik.current === kk && ke.current === Xk && kk.isReady() && yk("draw", ek, Ue.current), !1))),
              wk = new Promise((kk => {
                setTimeout((() => {
                  kk("capped")
                }), 1e4)
              })),
              Gk = Sk.then((() => "ended"), (() => "ended"));
            Promise.race([Gk, wk]).then((kk => "capped" === kk ? kk : Tk)).then((Sk => {
              if (Ik.current !== kk || ke.current !== Xk) return;
              Ck && Ve.current && Ye(!1);
              const wk = Nk.current;
              ek && !ee.current && wk && (ee.current = !0, "capped" === Sk ? function(kk, ek, Ck, Xk, Sk) {
                Uk.has(Ck.owner) || (Uk.add(Ck.owner), yk("unfinished", new Error("the character preview hadn't drawn after 10000 ms"), Ck, (() => {
                  var ek;
                  return {
                    ...null === (ek = kk.drawWaitState) || void 0 === ek ? void 0 : ek.call(kk),
                    ...(0, ck.deviceLogFields)()
                  }
                }))), Xk(!1), ek.then((kk => {
                  kk && Sk()
                }))
              }(kk, Tk, Ue.current, wk, (() => {
                var ek;
                Ik.current === kk && ke.current === Xk && kk.isReady() && (null === (ek = Bk.current) || void 0 === ek || ek.call(Bk))
              })) : wk(Sk))
            }))
          }))
        }), [Ye]);
      return (0, Tk.useImperativeHandle)(ek, (() => {
        const kk = (kk, ek) => {
          var Ck;
          (tk.current[kk] = ek, null !== nk && void 0 !== nk && nk[kk]) || (null === (Ck = Ik.current) || void 0 === Ck || Ck.setCosmetic(kk, ek), Re())
        };
        return {
          updateCosmetic: kk,
          setAllCosmetics(ek) {
            for (const Xk of ik.s) {
              var Ck;
              kk(Xk, null !== (Ck = ek[Xk]) && void 0 !== Ck ? Ck : (0, Gk.d)(Xk))
            }
          },
          isReady() {
            var kk, ek;
            return null !== (kk = null === (ek = Ik.current) || void 0 === ek ? void 0 : ek.isReady()) && void 0 !== kk && kk
          },
          resetCamera() {
            var kk;
            null === (kk = Ik.current) || void 0 === kk || kk.resetCamera()
          },
          setOrbit(kk) {
            var ek;
            null === (ek = Ik.current) || void 0 === ek || ek.setOrbit(kk)
          },
          turnCamera(kk) {
            var ek;
            const Ck = Vk.d[pk];
            null === (ek = Ik.current) || void 0 === ek || ek.setOrbit({
              ...Ck,
              yaw: Ck.yaw + kk
            })
          },
          async ensureReadyForCapture(kk) {
            var ek;
            await (null === (ek = Ik.current) || void 0 === ek ? void 0 : ek.untilDrawn(kk))
          },
          getDevTools() {
            var kk;
            return null !== (kk = Ik.current) && void 0 !== kk && kk.isReady() ? Ik.current.dev : null
          },
          hideNametag() {
            var kk;
            return Te.current++, null === (kk = Ik.current) || void 0 === kk || kk.setNametag(null), () => {
              var kk, ek;
              (Te.current--, 0 === Te.current) && (null === (kk = Ik.current) || void 0 === kk || kk.setNametag(null !== (ek = Ce.current) && void 0 !== ek ? ek : null))
            }
          }
        }
      }), [nk, pk, Re]), (0, Tk.useEffect)((() => {
        const kk = dk.b.register(lk);
        let ek = !0;
        return (() => {
          const kk = Yk.h.openCharacter(hk.current, pk);
          Ik.current = kk, Wk.current = {}, vk(0), kk.ready.then((() => {
            if (ek && Ik.current === kk) {
              if (mk.current++, vk(mk.current), oe.current = Se.current, void 0 !== Se.current && kk.setZoom(Se.current), 0 !== Xe.current) {
                const ek = Vk.d[pk];
                kk.setOrbit({
                  ...ek,
                  yaw: ek.yaw + Xe.current
                })
              }
              gk.current()
            }
          })).catch((Ck => {
            var Xk;
            (console.error("Failed to set up the character preview", Ck), ek && Ik.current === kk) && (Ye(!1), yk("setup", Ck, Ue.current), null === (Xk = Fk.current) || void 0 === Xk || Xk.call(Fk))
          }))
        })(), () => {
          ek = !1, kk();
          Ik.current.close(), Ik.current = null
        }
      }), []), (0, Tk.useEffect)((() => {
        Ik.current.setStill(Lk)
      }), [Lk]), (0, Tk.useEffect)((() => {
        Dk <= 0 || Ek <= 0 || Ik.current.resize(Dk, Ek, sk)
      }), [Dk, Ek, sk]), (0, Tk.useEffect)((() => {
        if (!Ok || oe.current === jk) return;
        oe.current = jk;
        const kk = Ik.current;
        void 0 === jk ? (kk.resetCamera(), kk.setOrbit(Vk.d[pk])) : kk.setZoom(jk)
      }), [jk, Ok, pk]), (0, Tk.useEffect)((() => {
        if (0 === Hk) return;
        const kk = Wk.current;
        for (const ek of ik.s) {
          const Ck = null === nk || void 0 === nk ? void 0 : nk[ek],
            Xk = kk[ek];
          Ck && Ck !== Xk ? Ik.current.setCosmetic(ek, Ck) : !Ck && Xk && tk.current[ek] && Ik.current.setCosmetic(ek, tk.current[ek])
        }
        Wk.current = {
          ...nk
        }, we.current = !0, Re()
      }), [nk, Hk, Re]), (0, Tk.useEffect)((() => {
        Ok && Ik.current.playEmote(null !== fk && void 0 !== fk ? fk : null)
      }), [fk, Zk, Ok]), (0, Tk.useEffect)((() => {
        Ok && Ik.current.showScene(zk)
      }), [zk, Ok]), (0, Tk.useEffect)((() => {
        Ok && 0 === Te.current && Ik.current.setNametag(null !== bk && void 0 !== bk ? bk : null)
      }), [bk, Ok]), (0, Tk.useEffect)((() => {
        if (!Qe) return;
        const kk = window.setTimeout(Pe, 500);
        return () => {
          window.clearTimeout(kk)
        }
      }), [Qe, Pe]), (0, Tk.useEffect)((() => {
        if (!Ok || null === ak || de) return;
        const kk = Ik.current,
          {
            pitch: ek,
            radius: Ck
          } = Vk.d[pk];
        if (kk.setOrbit({
            yaw: (0, xk.m)(ak),
            pitch: ek,
            radius: Ck
          }), (0, Qk.b)()) return () => {
          Ik.current === kk && kk.resetCamera()
        };
        const Xk = performance.now();
        let Sk = 0;
        const Tk = wk => {
          Ik.current === kk && (kk.setOrbit({
            yaw: ak + (wk - Xk) / 6e3 * 2 * Math.PI,
            pitch: ek,
            radius: Ck
          }), Sk = requestAnimationFrame(Tk))
        };
        return Sk = requestAnimationFrame(Tk), () => {
          cancelAnimationFrame(Sk), Ik.current === kk && kk.resetCamera()
        }
      }), [Ok, ak, de]), (0, Ak.jsx)("div", {
        className: Sk()("CharCustomisationPreview", {
          CharCustomisationPreviewLoading: de
        }),
        ref: hk,
        children: (de || Qe) && (0, Ak.jsx)(Pk.h, {
          framing: pk,
          turntableFromYaw: ak,
          openingTurn: Xe.current,
          zoom: jk,
          outfit: ye,
          leaving: !de,
          onGone: Pe
        })
      })
    })))
  },
  39768: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      deviceLogFields: () => wk
    });
    var Xk = Ck(3288),
      Sk = Ck(946);

    function Tk(kk) {
      return "number" === typeof kk && Number.isFinite(kk) && kk > 0 ? String(kk) : "unknown"
    }

    function wk() {
      var kk;
      return {
        gpu: null !== (kk = (0, Sk.D)()) && void 0 !== kk ? kk : "unknown",
        deviceMemory: Tk((0, Xk.v)()),
        cores: Tk(navigator.hardwareConcurrency)
      }
    }
  },
  40195: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Tk,
      e: () => Vk
    });
    var Xk = Ck(2116),
      Sk = Ck(5027);

    function Tk(kk) {
      var ek;
      return {
        ...Sk.d.store,
        yaw: Sk.d.store.yaw + (null !== (ek = Xk.b[kk].previewYaw) && void 0 !== ek ? ek : 0)
      }
    }

    function wk(kk, ek) {
      kk instanceof Promise ? kk.then(ek).catch((kk => {
        console.error("Couldn't open the preview", kk)
      })) : ek(kk)
    }
    class ik {
      constructor(kk) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, wk(kk, (kk => {
          this.closed ? kk.close() : (this.opened = kk, null !== this.size && kk.resize(this.size.width, this.size.height), null !== this.view && kk.show(this.view))
        }))
      }
      show(kk) {
        var ek;
        this.view = kk, null === (ek = this.opened) || void 0 === ek || ek.show(kk)
      }
      resize(kk, ek) {
        var Ck;
        this.size = {
          width: kk,
          height: ek
        }, null === (Ck = this.opened) || void 0 === Ck || Ck.resize(kk, ek)
      }
      close() {
        var kk;
        this.closed = !0, null === (kk = this.opened) || void 0 === kk || kk.close(), this.opened = null
      }
    }
    class Gk {
      constructor(kk) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(kk).then((kk => kk.ready)), wk(kk, (kk => {
          if (this.closed) kk.close();
          else {
            this.opened = kk, null !== this.size && kk.resize(...this.size);
            for (const [ek, Ck] of this.cosmetics) kk.setCosmetic(ek, Ck);
            null !== this.armour && kk.setArmour(this.armour), this.still && kk.setStill(!0), this.sceneShown && kk.showScene(!0), this.parked && kk.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var kk, ek;
        return null !== (kk = null === (ek = this.opened) || void 0 === ek ? void 0 : ek.isReady()) && void 0 !== kk && kk
      }
      setCosmetic(kk, ek) {
        var Ck;
        this.cosmetics.set(kk, ek), null === (Ck = this.opened) || void 0 === Ck || Ck.setCosmetic(kk, ek)
      }
      setNametag(kk) {
        var ek;
        null === (ek = this.opened) || void 0 === ek || ek.setNametag(kk)
      }
      playEmote(kk) {
        var ek;
        null === (ek = this.opened) || void 0 === ek || ek.playEmote(kk)
      }
      setArmour(kk) {
        var ek;
        this.armour = kk, null === (ek = this.opened) || void 0 === ek || ek.setArmour(kk)
      }
      showScene(kk) {
        var ek;
        this.sceneShown = kk, null === (ek = this.opened) || void 0 === ek || ek.showScene(kk)
      }
      setParked(kk) {
        var ek;
        this.parked = kk, null === (ek = this.opened) || void 0 === ek || ek.setParked(kk)
      }
      setStill(kk) {
        var ek;
        this.still = kk, null === (ek = this.opened) || void 0 === ek || ek.setStill(kk)
      }
      setOrbit(kk) {
        var ek;
        null === (ek = this.opened) || void 0 === ek || ek.setOrbit(kk)
      }
      resetCamera() {
        var kk;
        null === (kk = this.opened) || void 0 === kk || kk.resetCamera()
      }
      setZoom(kk) {
        var ek;
        null === (ek = this.opened) || void 0 === ek || ek.setZoom(kk)
      }
      async untilDrawn(kk) {
        var ek;
        await this.ready, await (null === (ek = this.opened) || void 0 === ek ? void 0 : ek.untilDrawn(kk))
      }
      async untilShown() {
        var kk, ek;
        await this.ready, await (null === (kk = this.opened) || void 0 === kk || null === (ek = kk.untilShown) || void 0 === ek ? void 0 : ek.call(kk))
      }
      lastShown() {
        var kk, ek;
        return null !== (kk = null === (ek = this.opened) || void 0 === ek ? void 0 : ek.lastShown()) && void 0 !== kk ? kk : null
      }
      drawWaitState() {
        var kk, ek, Ck;
        return null === this.opened ? {
          opened: "false"
        } : null !== (kk = null === (ek = (Ck = this.opened).drawWaitState) || void 0 === ek ? void 0 : ek.call(Ck)) && void 0 !== kk ? kk : {}
      }
      cantDraw() {
        var kk, ek, Ck;
        return null !== (kk = null === (ek = this.opened) || void 0 === ek || null === (Ck = ek.cantDraw) || void 0 === Ck ? void 0 : Ck.call(ek)) && void 0 !== kk && kk
      }
      resize() {
        for (var kk, ek = arguments.length, Ck = new Array(ek), Xk = 0; Xk < ek; Xk++) Ck[Xk] = arguments[Xk];
        this.size = Ck, null === (kk = this.opened) || void 0 === kk || kk.resize(...Ck)
      }
      close() {
        var kk;
        this.closed = !0, null === (kk = this.opened) || void 0 === kk || kk.close(), this.opened = null
      }
    }
    const Vk = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(kk) {
        this.host = kk
      }
      setDefaultHost(kk) {
        this.makeDefault = kk
      }
      hostNow() {
        return this.current()
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(kk) {
        return new ik(this.current().openMob(kk))
      }
      openPet(kk) {
        return new ik(this.current().openPet(kk))
      }
      openMobLineup(kk) {
        return new ik(this.current().openMobLineup(kk))
      }
      client() {
        return this.current().client
      }
      openCharacter(kk, ek) {
        return new Gk(this.current().openCharacter(kk, ek))
      }
    }
  },
  40190: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Xk.b,
      f: () => Tk,
      h: () => Xk.e
    });
    var Xk = Ck(40195);
    class Sk {
      constructor() {
        this.client = "wasm"
      }
      open(kk) {
        return Ck.e(234).then((() => Ck(13898))).then((kk => kk.loadWasmPreviews())).then((() => {
          const ek = Xk.e.hostNow();
          if (ek === this) throw new Error("the wasm client's previews set no host");
          return kk(ek)
        }))
      }
      openMob(kk) {
        return this.open((ek => ek.openMob(kk)))
      }
      openPet(kk) {
        return this.open((ek => ek.openPet(kk)))
      }
      openMobLineup(kk) {
        return this.open((ek => ek.openMobLineup(kk)))
      }
      openCharacter(kk, ek) {
        return this.open((Ck => Ck.openCharacter(kk, ek)))
      }
    }

    function Tk(kk) {
      return Xk.e.openMobLineup(kk)
    }
    Xk.e.setDefaultHost((() => new Sk))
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