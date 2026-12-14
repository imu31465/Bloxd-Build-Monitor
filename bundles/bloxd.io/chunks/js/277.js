export const id = 277;
export const ids = [277];
export const modules = {
  54572: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      CharacterPreview: () => Up
    });
    var Zp = gp(64),
      Tp = gp(5545),
      zp = gp(812),
      Op = gp(4494),
      Dp = gp(38399),
      ap = gp(38382),
      Bp = gp(5504),
      Ip = gp(4674),
      lp = gp(1682),
      bp = gp(1620);

    function jp(pp, op, gp) {
      let {
        framing: Zp,
        owner: Tp
      } = gp;
      try {
        (0, lp.logClientErrorFromEveryPage)(op, {
          site: "characterPreview",
          step: pp,
          framing: Zp,
          owner: Tp,
          client: ap.j.client()
        })
      } catch (zp) {
        console.warn("Failed to log the character preview's failure", zp)
      }
    }
    let qp = null;
    const Cp = [],
      ip = .6 * Math.PI,
      Up = (0, Zp.memo)((0, Zp.forwardRef)((function(pp, op) {
        let {
          onReady: gp,
          onDrawn: lp,
          onSetupFailed: Up,
          owner: rp = "other",
          framing: dp = "player",
          forcedCosmetics: Vp,
          vD: vp,
          emotePlaySeq: Sp,
          turntableFromYaw: Rp = null,
          nametag: Fp,
          zoom: Ap,
          still: yp = !1
        } = pp;
        const sp = (0, Zp.useRef)(null),
          {
            width: Jp,
            height: Lp
          } = (0, Tp.c)(sp),
          kp = (0, Zp.useRef)({
            width: Jp,
            height: Lp
          });
        kp.current = {
          width: Jp,
          height: Lp
        };
        const Mp = (0, Zp.useRef)(null),
          np = (0, Zp.useRef)({}),
          Xp = (0, Zp.useRef)({}),
          [mp, Wp] = (0, Zp.useState)(!1),
          cp = (0, Zp.useRef)(gp);
        cp.current = gp;
        const Gp = (0, Zp.useRef)(lp);
        Gp.current = lp;
        const wp = (0, Zp.useRef)(Up);
        wp.current = Up;
        const Pp = (0, Zp.useRef)(null),
          Hp = (0, Zp.useRef)(!1),
          Yp = (0, Zp.useRef)(Fp);
        Yp.current = Fp;
        const xp = (0, Zp.useRef)(Ap);
        xp.current = Ap;
        const Qp = (0, Zp.useRef)(Ap),
          Ep = (0, Zp.useRef)(0),
          hp = (0, Zp.useRef)(!1),
          tp = (0, Zp.useRef)({
            framing: dp,
            owner: rp
          }),
          ep = (0, Zp.useCallback)((() => {
            const pp = Mp.current;
            if (!pp || !Gp.current || Hp.current || !hp.current) return;
            const op = {};
            Pp.current = op, queueMicrotask((() => {
              if (Pp.current !== op) return;
              const gp = Promise.all(zp.n.map((op => pp.untilDrawn(op)))).then((() => !0), (op => (console.error("Failed to draw the character preview", op), Mp.current === pp && pp.isReady() && jp("draw", op, tp.current), !1))),
                Zp = new Promise((pp => {
                  setTimeout((() => {
                    pp(!1)
                  }), 1e4)
                }));
              Promise.race([gp, Zp]).then((gp => {
                const Zp = Gp.current;
                Mp.current === pp && Pp.current === op && !Hp.current && Zp && (Hp.current = !0, Zp(gp))
              }))
            }))
          }), []);
        return (0, Zp.useImperativeHandle)(op, (() => {
          const pp = (pp, op) => {
            var gp;
            (np.current[pp] = op, null !== Vp && void 0 !== Vp && Vp[pp]) || (null === (gp = Mp.current) || void 0 === gp || gp.setCosmetic(pp, op), ep())
          };
          return {
            updateCosmetic: pp,
            setAllCosmetics(op) {
              for (const Zp of zp.n) {
                var gp;
                pp(Zp, null !== (gp = op[Zp]) && void 0 !== gp ? gp : (0, Op.c)(Zp))
              }
            },
            isReady() {
              var pp, op;
              return null !== (pp = null === (op = Mp.current) || void 0 === op ? void 0 : op.isReady()) && void 0 !== pp && pp
            },
            resetCamera() {
              var pp;
              null === (pp = Mp.current) || void 0 === pp || pp.resetCamera()
            },
            setOrbit(pp) {
              var op;
              null === (op = Mp.current) || void 0 === op || op.setOrbit(pp)
            },
            turnCamera(pp) {
              var op;
              const gp = Dp.c[dp];
              null === (op = Mp.current) || void 0 === op || op.setOrbit({
                ...gp,
                yaw: gp.yaw + pp
              })
            },
            async ensureReadyForCapture(pp) {
              var op;
              await (null === (op = Mp.current) || void 0 === op ? void 0 : op.untilDrawn(pp))
            },
            getDevTools() {
              var pp;
              return null !== (pp = Mp.current) && void 0 !== pp && pp.isReady() ? Mp.current.dev : null
            },
            hideNametag() {
              var pp;
              return Ep.current++, null === (pp = Mp.current) || void 0 === pp || pp.setNametag(null), () => {
                var pp, op;
                (Ep.current--, 0 === Ep.current) && (null === (pp = Mp.current) || void 0 === pp || pp.setNametag(null !== (op = Yp.current) && void 0 !== op ? op : null))
              }
            }
          }
        }), [Vp, dp, ep]), (0, Zp.useEffect)((() => {
          const pp = Bp.e.register(rp);
          let op = !0;
          const gp = pp => {
            const gp = Mp.current,
              Zp = ap.j.openCharacter(sp.current, dp);
            if (Mp.current = Zp, qp = Zp, gp) {
              gp.close();
              const {
                width: pp,
                height: op
              } = kp.current;
              pp > 0 && op > 0 && Zp.resize(pp, op)
            }
            Xp.current = {}, Wp(!1), Zp.ready.then((() => {
              if (op && Mp.current === Zp)
                if (Wp(!0), Qp.current = xp.current, pp && Zp.resetCamera(), void 0 !== xp.current && Zp.setZoom(xp.current), pp)
                  for (const pp of zp.n) {
                    var gp;
                    Zp.setCosmetic(pp, null !== (gp = np.current[pp]) && void 0 !== gp ? gp : (0, Op.c)(pp))
                  } else cp.current()
            })).catch((pp => {
              var gp;
              (console.error("Failed to set up the character preview", pp), op && Mp.current === Zp) && (jp("setup", pp, tp.current), null === (gp = wp.current) || void 0 === gp || gp.call(wp))
            }))
          };
          gp(!1);
          const Zp = {
            reopen: () => {
              gp(!0)
            }
          };
          return Cp.push(Zp), () => {
            op = !1, pp();
            const gp = Mp.current;
            qp === gp && (gp.resetCamera(), qp = null), gp.close(), Mp.current = null;
            const Tp = Cp.indexOf(Zp);
            if (Cp.splice(Tp, 1), Tp === Cp.length && Tp > 0) {
              const pp = Cp[Tp - 1];
              queueMicrotask((() => {
                Cp.at(-1) === pp && null === qp && ap.j.sharesCharacter() && pp.reopen()
              }))
            }
          }
        }), []), (0, Zp.useEffect)((() => {
          Mp.current.setStill(yp)
        }), [yp]), (0, Zp.useEffect)((() => {
          Jp <= 0 || Lp <= 0 || Mp.current.resize(Jp, Lp)
        }), [Jp, Lp]), (0, Zp.useEffect)((() => {
          const pp = ap.j.sharesCharacter() && qp !== Mp.current;
          if (!mp || Qp.current === Ap || pp) return;
          Qp.current = Ap;
          const op = Mp.current;
          void 0 === Ap ? (op.resetCamera(), op.setOrbit(Dp.c[dp])) : op.setZoom(Ap)
        }), [Ap, mp, dp]), (0, Zp.useEffect)((() => {
          if (!mp) return;
          const pp = Xp.current;
          for (const op of zp.n) {
            const gp = null === Vp || void 0 === Vp ? void 0 : Vp[op],
              Zp = pp[op];
            gp && gp !== Zp ? Mp.current.setCosmetic(op, gp) : !gp && Zp && np.current[op] && Mp.current.setCosmetic(op, np.current[op])
          }
          Xp.current = {
            ...Vp
          }, hp.current = !0, ep()
        }), [Vp, mp, ep]), (0, Zp.useEffect)((() => {
          mp && Mp.current.playEmote(null !== vp && void 0 !== vp ? vp : null)
        }), [vp, Sp, mp]), (0, Zp.useEffect)((() => {
          mp && 0 === Ep.current && Mp.current.setNametag(null !== Fp && void 0 !== Fp ? Fp : null)
        }), [Fp, mp]), (0, Zp.useEffect)((() => {
          if (!mp || null === Rp) return;
          const pp = Mp.current,
            {
              pitch: op,
              radius: gp
            } = Dp.c[dp];
          if ((0, Ip.b)()) return pp.setOrbit({
            yaw: Rp + ip,
            pitch: op,
            radius: gp
          }), () => {
            qp === pp && pp.resetCamera()
          };
          const Zp = performance.now();
          let Tp = 0;
          const zp = Op => {
            Mp.current === pp && (pp.setOrbit({
              yaw: Rp + (Op - Zp) / 6e3 * 2 * Math.PI,
              pitch: op,
              radius: gp
            }), Tp = requestAnimationFrame(zp))
          };
          return Tp = requestAnimationFrame(zp), () => {
            cancelAnimationFrame(Tp), qp === pp && pp.resetCamera()
          }
        }), [mp, Rp]), (0, bp.jsx)("div", {
          className: "CharCustomisationPreview",
          ref: sp
        })
      })))
  },
  38399: (pp, op, gp) => {
    gp.d(op, {
      c: () => zp
    });
    const Zp = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      Tp = {
        ...Zp,
        radius: 33,
        target: [0, 3.9, 0]
      },
      zp = {
        player: Zp,
        store: Tp,
        showcase: {
          ...Tp,
          target: [0, 1.9, 0]
        }
      }
  },
  38390: (pp, op, gp) => {
    gp.d(op, {
      d: () => zp,
      f: () => Bp
    });
    var Zp = gp(2073),
      Tp = gp(38399);

    function zp(pp) {
      var op;
      return {
        ...Tp.c.store,
        yaw: Tp.c.store.yaw + (null !== (op = Zp.d[pp].previewYaw) && void 0 !== op ? op : 0)
      }
    }

    function Op(pp, op) {
      pp instanceof Promise ? pp.then(op).catch((pp => {
        console.error("Couldn't open the preview", pp)
      })) : op(pp)
    }
    class Dp {
      constructor(pp) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Op(pp, (pp => {
          this.closed ? pp.close() : (this.opened = pp, null !== this.size && pp.resize(this.size.width, this.size.height), null !== this.view && pp.show(this.view))
        }))
      }
      show(pp) {
        var op;
        this.view = pp, null === (op = this.opened) || void 0 === op || op.show(pp)
      }
      resize(pp, op) {
        var gp;
        this.size = {
          width: pp,
          height: op
        }, null === (gp = this.opened) || void 0 === gp || gp.resize(pp, op)
      }
      close() {
        var pp;
        this.closed = !0, null === (pp = this.opened) || void 0 === pp || pp.close(), this.opened = null
      }
    }
    class ap {
      constructor(pp) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(pp).then((pp => pp.ready)), Op(pp, (pp => {
          if (this.closed) pp.close();
          else {
            this.opened = pp, null !== this.size && pp.resize(...this.size);
            for (const [op, gp] of this.cosmetics) pp.setCosmetic(op, gp);
            null !== this.armour && pp.setArmour(this.armour), this.still && pp.setStill(!0), this.parked && pp.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var pp, op;
        return null !== (pp = null === (op = this.opened) || void 0 === op ? void 0 : op.isReady()) && void 0 !== pp && pp
      }
      setCosmetic(pp, op) {
        var gp;
        this.cosmetics.set(pp, op), null === (gp = this.opened) || void 0 === gp || gp.setCosmetic(pp, op)
      }
      setNametag(pp) {
        var op;
        null === (op = this.opened) || void 0 === op || op.setNametag(pp)
      }
      playEmote(pp) {
        var op;
        null === (op = this.opened) || void 0 === op || op.playEmote(pp)
      }
      setArmour(pp) {
        var op;
        this.armour = pp, null === (op = this.opened) || void 0 === op || op.setArmour(pp)
      }
      setParked(pp) {
        var op;
        this.parked = pp, null === (op = this.opened) || void 0 === op || op.setParked(pp)
      }
      setStill(pp) {
        var op;
        this.still = pp, null === (op = this.opened) || void 0 === op || op.setStill(pp)
      }
      setOrbit(pp) {
        var op;
        null === (op = this.opened) || void 0 === op || op.setOrbit(pp)
      }
      resetCamera() {
        var pp;
        null === (pp = this.opened) || void 0 === pp || pp.resetCamera()
      }
      setZoom(pp) {
        var op;
        null === (op = this.opened) || void 0 === op || op.setZoom(pp)
      }
      async untilDrawn(pp) {
        var op;
        await this.ready, await (null === (op = this.opened) || void 0 === op ? void 0 : op.untilDrawn(pp))
      }
      resize() {
        for (var pp, op = arguments.length, gp = new Array(op), Zp = 0; Zp < op; Zp++) gp[Zp] = arguments[Zp];
        this.size = gp, null === (pp = this.opened) || void 0 === pp || pp.resize(...gp)
      }
      close() {
        var pp;
        this.closed = !0, null === (pp = this.opened) || void 0 === pp || pp.close(), this.opened = null
      }
    }
    const Bp = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(pp) {
        this.host = pp
      }
      setDefaultHost(pp) {
        this.makeDefault = pp
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(pp) {
        return new Dp(this.current().openMob(pp))
      }
      openPet(pp) {
        return new Dp(this.current().openPet(pp))
      }
      openMobLineup(pp) {
        return new Dp(this.current().openMobLineup(pp))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(pp, op) {
        return new ap(this.current().openCharacter(pp, op))
      }
    }
  },
  38382: (pp, op, gp) => {
    gp.d(op, {
      c: () => Zp.d,
      f: () => Op,
      j: () => Zp.f
    });
    var Zp = gp(38390);
    class Tp {
      constructor(pp) {
        this.load = pp, this.loaded = null, this.loading = null
      }
      run(pp) {
        return null !== this.loaded ? pp(this.loaded) : (this.loading ??= this.load().then((pp => (this.loaded = pp, pp)), (pp => {
          throw this.loading = null, pp
        })), this.loading.then(pp))
      }
    }
    class zp {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new Tp((() => Promise.all([gp.e(132), gp.e(97), gp.e(98), gp.e(101), gp.e(100), gp.e(102), gp.e(99), gp.e(344), gp.e(320), gp.e(319), gp.e(104), gp.e(241), gp.e(130), gp.e(308), gp.e(247), gp.e(155), gp.e(208), gp.e(103), gp.e(343), gp.e(121), gp.e(298)]).then((() => gp(43549))))), this.characterScene = new Tp((() => Promise.all([gp.e(132), gp.e(97), gp.e(98), gp.e(101), gp.e(100), gp.e(102), gp.e(99), gp.e(199), gp.e(344), gp.e(320), gp.e(319), gp.e(104), gp.e(241), gp.e(273), gp.e(130), gp.e(308), gp.e(125), gp.e(247), gp.e(155), gp.e(208), gp.e(103), gp.e(343), gp.e(121), gp.e(206)]).then((() => gp(44543)))))
      }
      openMob(pp) {
        return this.mobScene.run((op => op.openMobPreview(pp)))
      }
      openPet(pp) {
        return this.mobScene.run((op => op.openPetPreview(pp)))
      }
      openMobLineup(pp) {
        return this.mobScene.run((op => op.openMobLineupPreview(pp)))
      }
      openCharacter(pp, op) {
        return this.characterScene.run((gp => gp.openCharacterPreview(pp, op)))
      }
    }

    function Op(pp) {
      return Zp.f.openMobLineup(pp)
    }
    Zp.f.setDefaultHost((() => new zp))
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);