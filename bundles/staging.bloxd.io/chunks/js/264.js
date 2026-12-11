export const id = 264;
export const ids = [264];
export const modules = {
  53371: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      CharacterPreview: () => Sx
    });
    var Kx = Hx(76),
      rx = Hx(5231),
      vx = Hx(759),
      Bx = Hx(4293),
      ox = Hx(37567),
      fx = Hx(37555),
      cx = Hx(5194),
      Tx = Hx(4631),
      px = Hx(1524),
      hx = Hx(1482);

    function Px(xx, Ex, Hx) {
      let {
        framing: Kx,
        owner: rx
      } = Hx;
      try {
        (0, px.logClientErrorFromEveryPage)(Ex, {
          site: "characterPreview",
          step: xx,
          framing: Kx,
          owner: rx,
          client: fx.k.client()
        })
      } catch (vx) {
        console.warn("Failed to log the character preview's failure", vx)
      }
    }
    let Zx = null;
    const jx = [],
      Yx = .6 * Math.PI,
      Sx = (0, Kx.memo)((0, Kx.forwardRef)((function(xx, Ex) {
        let {
          onReady: Hx,
          onDrawn: px,
          onSetupFailed: Sx,
          owner: dx = "other",
          framing: Gx = "player",
          forcedCosmetics: ux,
          JB: ax,
          emotePlaySeq: Rx,
          turntableFromYaw: tx = null,
          nametag: Ax
        } = xx;
        const bx = (0, Kx.useRef)(null),
          {
            width: Qx,
            height: nx
          } = (0, rx.d)(bx),
          wx = (0, Kx.useRef)({
            width: Qx,
            height: nx
          });
        wx.current = {
          width: Qx,
          height: nx
        };
        const Dx = (0, Kx.useRef)(null),
          Fx = (0, Kx.useRef)({}),
          Xx = (0, Kx.useRef)({}),
          [qx, gx] = (0, Kx.useState)(!1),
          Vx = (0, Kx.useRef)(Hx);
        Vx.current = Hx;
        const Ix = (0, Kx.useRef)(px);
        Ix.current = px;
        const lx = (0, Kx.useRef)(Sx);
        lx.current = Sx;
        const yx = (0, Kx.useRef)(null),
          Ux = (0, Kx.useRef)(!1),
          kx = (0, Kx.useRef)(Ax);
        kx.current = Ax;
        const Mx = (0, Kx.useRef)(0),
          Jx = (0, Kx.useRef)(!1),
          ex = (0, Kx.useRef)({
            framing: Gx,
            owner: dx
          }),
          mx = (0, Kx.useCallback)((() => {
            const xx = Dx.current;
            if (!xx || !Ix.current || Ux.current || !Jx.current) return;
            const Ex = {};
            yx.current = Ex, queueMicrotask((() => {
              if (yx.current !== Ex) return;
              const Hx = Promise.all(vx.p.map((Ex => xx.untilDrawn(Ex)))).then((() => !0), (Ex => (console.error("Failed to draw the character preview", Ex), Dx.current === xx && xx.isReady() && Px("draw", Ex, ex.current), !1))),
                Kx = new Promise((xx => {
                  setTimeout((() => {
                    xx(!1)
                  }), 1e4)
                }));
              Promise.race([Hx, Kx]).then((Hx => {
                const Kx = Ix.current;
                Dx.current === xx && yx.current === Ex && !Ux.current && Kx && (Ux.current = !0, Kx(Hx))
              }))
            }))
          }), []);
        return (0, Kx.useImperativeHandle)(Ex, (() => {
          const xx = (xx, Ex) => {
            var Hx;
            (Fx.current[xx] = Ex, null !== ux && void 0 !== ux && ux[xx]) || (null === (Hx = Dx.current) || void 0 === Hx || Hx.setCosmetic(xx, Ex), mx())
          };
          return {
            updateCosmetic: xx,
            setAllCosmetics(Ex) {
              for (const Kx of vx.p) {
                var Hx;
                xx(Kx, null !== (Hx = Ex[Kx]) && void 0 !== Hx ? Hx : (0, Bx.d)(Kx))
              }
            },
            isReady() {
              var xx, Ex;
              return null !== (xx = null === (Ex = Dx.current) || void 0 === Ex ? void 0 : Ex.isReady()) && void 0 !== xx && xx
            },
            resetCamera() {
              var xx;
              null === (xx = Dx.current) || void 0 === xx || xx.resetCamera()
            },
            setOrbit(xx) {
              var Ex;
              null === (Ex = Dx.current) || void 0 === Ex || Ex.setOrbit(xx)
            },
            turnCamera(xx) {
              var Ex;
              const Hx = ox.c[Gx];
              null === (Ex = Dx.current) || void 0 === Ex || Ex.setOrbit({
                ...Hx,
                yaw: Hx.yaw + xx
              })
            },
            async ensureReadyForCapture(xx) {
              var Ex;
              await (null === (Ex = Dx.current) || void 0 === Ex ? void 0 : Ex.untilDrawn(xx))
            },
            getDevTools() {
              var xx;
              return null !== (xx = Dx.current) && void 0 !== xx && xx.isReady() ? Dx.current.dev : null
            },
            hideNametag() {
              var xx;
              return Mx.current++, null === (xx = Dx.current) || void 0 === xx || xx.setNametag(null), () => {
                var xx, Ex;
                (Mx.current--, 0 === Mx.current) && (null === (xx = Dx.current) || void 0 === xx || xx.setNametag(null !== (Ex = kx.current) && void 0 !== Ex ? Ex : null))
              }
            }
          }
        }), [ux, Gx, mx]), (0, Kx.useEffect)((() => {
          const xx = cx.c.register(dx);
          let Ex = !0;
          const Hx = xx => {
            const Hx = Dx.current,
              Kx = fx.k.openCharacter(bx.current, Gx);
            if (Dx.current = Kx, Zx = Kx, Hx) {
              Hx.close();
              const {
                width: xx,
                height: Ex
              } = wx.current;
              xx > 0 && Ex > 0 && Kx.resize(xx, Ex)
            }
            Xx.current = {}, gx(!1), Kx.ready.then((() => {
              if (Ex && Dx.current === Kx)
                if (gx(!0), xx) {
                  Kx.resetCamera();
                  for (const xx of vx.p) {
                    var Hx;
                    Kx.setCosmetic(xx, null !== (Hx = Fx.current[xx]) && void 0 !== Hx ? Hx : (0, Bx.d)(xx))
                  }
                } else Vx.current()
            })).catch((xx => {
              var Hx;
              (console.error("Failed to set up the character preview", xx), Ex && Dx.current === Kx) && (Px("setup", xx, ex.current), null === (Hx = lx.current) || void 0 === Hx || Hx.call(lx))
            }))
          };
          Hx(!1);
          const Kx = {
            reopen: () => {
              Hx(!0)
            }
          };
          return jx.push(Kx), () => {
            Ex = !1, xx();
            const Hx = Dx.current;
            Zx === Hx && (Hx.resetCamera(), Zx = null), Hx.close(), Dx.current = null;
            const rx = jx.indexOf(Kx);
            if (jx.splice(rx, 1), rx === jx.length && rx > 0) {
              const xx = jx[rx - 1];
              queueMicrotask((() => {
                jx.at(-1) === xx && null === Zx && fx.k.sharesCharacter() && xx.reopen()
              }))
            }
          }
        }), []), (0, Kx.useEffect)((() => {
          Qx <= 0 || nx <= 0 || Dx.current.resize(Qx, nx)
        }), [Qx, nx]), (0, Kx.useEffect)((() => {
          if (!qx) return;
          const xx = Xx.current;
          for (const Ex of vx.p) {
            const Hx = null === ux || void 0 === ux ? void 0 : ux[Ex],
              Kx = xx[Ex];
            Hx && Hx !== Kx ? Dx.current.setCosmetic(Ex, Hx) : !Hx && Kx && Fx.current[Ex] && Dx.current.setCosmetic(Ex, Fx.current[Ex])
          }
          Xx.current = {
            ...ux
          }, Jx.current = !0, mx()
        }), [ux, qx, mx]), (0, Kx.useEffect)((() => {
          qx && Dx.current.playEmote(null !== ax && void 0 !== ax ? ax : null)
        }), [ax, Rx, qx]), (0, Kx.useEffect)((() => {
          qx && 0 === Mx.current && Dx.current.setNametag(null !== Ax && void 0 !== Ax ? Ax : null)
        }), [Ax, qx]), (0, Kx.useEffect)((() => {
          if (!qx || null === tx) return;
          const xx = Dx.current,
            {
              pitch: Ex,
              radius: Hx
            } = ox.c[Gx];
          if ((0, Tx.b)()) return xx.setOrbit({
            yaw: tx + Yx,
            pitch: Ex,
            radius: Hx
          }), () => {
            Zx === xx && xx.resetCamera()
          };
          const Kx = performance.now();
          let rx = 0;
          const vx = Bx => {
            Dx.current === xx && (xx.setOrbit({
              yaw: tx + (Bx - Kx) / 6e3 * 2 * Math.PI,
              pitch: Ex,
              radius: Hx
            }), rx = requestAnimationFrame(vx))
          };
          return rx = requestAnimationFrame(vx), () => {
            cancelAnimationFrame(rx), Zx === xx && xx.resetCamera()
          }
        }), [qx, tx]), (0, hx.jsx)("div", {
          className: "CharCustomisationPreview",
          ref: bx
        })
      })))
  },
  37567: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => vx
    });
    const Kx = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      rx = {
        ...Kx,
        radius: 33,
        target: [0, 3.9, 0]
      },
      vx = {
        player: Kx,
        store: rx,
        showcase: {
          ...rx,
          target: [0, 1.9, 0]
        }
      }
  },
  37564: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => vx,
      f: () => cx
    });
    var Kx = Hx(1891),
      rx = Hx(37567);

    function vx(xx) {
      var Ex;
      return {
        ...rx.c.store,
        yaw: rx.c.store.yaw + (null !== (Ex = Kx.b[xx].previewYaw) && void 0 !== Ex ? Ex : 0)
      }
    }

    function Bx(xx, Ex) {
      xx instanceof Promise ? xx.then(Ex).catch((xx => {
        console.error("Couldn't open the preview", xx)
      })) : Ex(xx)
    }
    class ox {
      constructor(xx) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Bx(xx, (xx => {
          this.closed ? xx.close() : (this.opened = xx, null !== this.size && xx.resize(this.size.width, this.size.height), null !== this.view && xx.show(this.view))
        }))
      }
      show(xx) {
        var Ex;
        this.view = xx, null === (Ex = this.opened) || void 0 === Ex || Ex.show(xx)
      }
      resize(xx, Ex) {
        var Hx;
        this.size = {
          width: xx,
          height: Ex
        }, null === (Hx = this.opened) || void 0 === Hx || Hx.resize(xx, Ex)
      }
      close() {
        var xx;
        this.closed = !0, null === (xx = this.opened) || void 0 === xx || xx.close(), this.opened = null
      }
    }
    class fx {
      constructor(xx) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(xx).then((xx => xx.ready)), Bx(xx, (xx => {
          if (this.closed) xx.close();
          else {
            this.opened = xx, null !== this.size && xx.resize(...this.size);
            for (const [Ex, Hx] of this.cosmetics) xx.setCosmetic(Ex, Hx);
            null !== this.armour && xx.setArmour(this.armour), this.still && xx.setStill(!0), this.parked && xx.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var xx, Ex;
        return null !== (xx = null === (Ex = this.opened) || void 0 === Ex ? void 0 : Ex.isReady()) && void 0 !== xx && xx
      }
      setCosmetic(xx, Ex) {
        var Hx;
        this.cosmetics.set(xx, Ex), null === (Hx = this.opened) || void 0 === Hx || Hx.setCosmetic(xx, Ex)
      }
      setNametag(xx) {
        var Ex;
        null === (Ex = this.opened) || void 0 === Ex || Ex.setNametag(xx)
      }
      playEmote(xx) {
        var Ex;
        null === (Ex = this.opened) || void 0 === Ex || Ex.playEmote(xx)
      }
      setArmour(xx) {
        var Ex;
        this.armour = xx, null === (Ex = this.opened) || void 0 === Ex || Ex.setArmour(xx)
      }
      setParked(xx) {
        var Ex;
        this.parked = xx, null === (Ex = this.opened) || void 0 === Ex || Ex.setParked(xx)
      }
      setStill(xx) {
        var Ex;
        this.still = xx, null === (Ex = this.opened) || void 0 === Ex || Ex.setStill(xx)
      }
      setOrbit(xx) {
        var Ex;
        null === (Ex = this.opened) || void 0 === Ex || Ex.setOrbit(xx)
      }
      resetCamera() {
        var xx;
        null === (xx = this.opened) || void 0 === xx || xx.resetCamera()
      }
      async untilDrawn(xx) {
        var Ex;
        await this.ready, await (null === (Ex = this.opened) || void 0 === Ex ? void 0 : Ex.untilDrawn(xx))
      }
      resize() {
        for (var xx, Ex = arguments.length, Hx = new Array(Ex), Kx = 0; Kx < Ex; Kx++) Hx[Kx] = arguments[Kx];
        this.size = Hx, null === (xx = this.opened) || void 0 === xx || xx.resize(...Hx)
      }
      close() {
        var xx;
        this.closed = !0, null === (xx = this.opened) || void 0 === xx || xx.close(), this.opened = null
      }
    }
    const cx = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(xx) {
        this.host = xx
      }
      setDefaultHost(xx) {
        this.makeDefault = xx
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(xx) {
        return new ox(this.current().openMob(xx))
      }
      openPet(xx) {
        return new ox(this.current().openPet(xx))
      }
      openMobLineup(xx) {
        return new ox(this.current().openMobLineup(xx))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(xx, Ex) {
        return new fx(this.current().openCharacter(xx, Ex))
      }
    }
  },
  37555: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Kx.c,
      g: () => Bx,
      k: () => Kx.f
    });
    var Kx = Hx(37564);
    class rx {
      constructor(xx) {
        this.load = xx, this.loaded = null, this.loading = null
      }
      run(xx) {
        return null !== this.loaded ? xx(this.loaded) : (this.loading ??= this.load().then((xx => (this.loaded = xx, xx)), (xx => {
          throw this.loading = null, xx
        })), this.loading.then(xx))
      }
    }
    class vx {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new rx((() => Promise.all([Hx.e(97), Hx.e(132), Hx.e(101), Hx.e(98), Hx.e(100), Hx.e(102), Hx.e(99), Hx.e(324), Hx.e(305), Hx.e(304), Hx.e(104), Hx.e(238), Hx.e(130), Hx.e(293), Hx.e(241), Hx.e(154), Hx.e(204), Hx.e(103), Hx.e(323), Hx.e(121), Hx.e(284)]).then((() => Hx(42630))))), this.characterScene = new rx((() => Promise.all([Hx.e(97), Hx.e(132), Hx.e(101), Hx.e(98), Hx.e(100), Hx.e(102), Hx.e(99), Hx.e(196), Hx.e(324), Hx.e(305), Hx.e(304), Hx.e(104), Hx.e(238), Hx.e(260), Hx.e(130), Hx.e(293), Hx.e(125), Hx.e(241), Hx.e(154), Hx.e(204), Hx.e(103), Hx.e(323), Hx.e(121), Hx.e(203)]).then((() => Hx(43617)))))
      }
      openMob(xx) {
        return this.mobScene.run((Ex => Ex.openMobPreview(xx)))
      }
      openPet(xx) {
        return this.mobScene.run((Ex => Ex.openPetPreview(xx)))
      }
      openMobLineup(xx) {
        return this.mobScene.run((Ex => Ex.openMobLineupPreview(xx)))
      }
      openCharacter(xx, Ex) {
        return this.characterScene.run((Hx => Hx.openCharacterPreview(xx, Ex)))
      }
    }

    function Bx(xx) {
      return Kx.f.openMobLineup(xx)
    }
    Kx.f.setDefaultHost((() => new vx))
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);