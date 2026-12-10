export const id = 257;
export const ids = [257];
export const modules = {
  53194: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      CharacterPreview: () => zr
    });
    var mr = or(68),
      xr = or(5164),
      Vr = or(727),
      Zr = or(4217),
      dr = or(37486),
      Rr = or(37476),
      gr = or(5114),
      Xr = or(4575),
      nr = or(1452),
      Sr = or(1425);

    function Er(rr, Wr, or) {
      let {
        framing: mr,
        owner: xr
      } = or;
      try {
        (0, nr.logClientErrorFromEveryPage)(Wr, {
          site: "characterPreview",
          step: rr,
          framing: mr,
          owner: xr,
          client: Rr.j.client()
        })
      } catch (Vr) {
        console.warn("Failed to log the character preview's failure", Vr)
      }
    }
    let Br = null;
    const Nr = [],
      Ur = .6 * Math.PI,
      zr = (0, mr.memo)((0, mr.forwardRef)((function(rr, Wr) {
        let {
          onReady: or,
          onDrawn: nr,
          onSetupFailed: zr,
          owner: Dr = "other",
          framing: pr = "player",
          forcedCosmetics: Kr,
          BX: Lr,
          emotePlaySeq: lr,
          turntableFromYaw: Qr = null,
          nametag: Fr
        } = rr;
        const ar = (0, mr.useRef)(null),
          {
            width: Cr,
            height: Ar
          } = (0, xr.d)(ar),
          fr = (0, mr.useRef)({
            width: Cr,
            height: Ar
          });
        fr.current = {
          width: Cr,
          height: Ar
        };
        const wr = (0, mr.useRef)(null),
          Or = (0, mr.useRef)({}),
          kr = (0, mr.useRef)({}),
          [hr, cr] = (0, mr.useState)(!1),
          br = (0, mr.useRef)(or);
        br.current = or;
        const Gr = (0, mr.useRef)(nr);
        Gr.current = nr;
        const tr = (0, mr.useRef)(zr);
        tr.current = zr;
        const er = (0, mr.useRef)(null),
          Ir = (0, mr.useRef)(!1),
          vr = (0, mr.useRef)(Fr);
        vr.current = Fr;
        const Mr = (0, mr.useRef)(0),
          Jr = (0, mr.useRef)(!1),
          qr = (0, mr.useRef)({
            framing: pr,
            owner: Dr
          }),
          Hr = (0, mr.useCallback)((() => {
            const rr = wr.current;
            if (!rr || !Gr.current || Ir.current || !Jr.current) return;
            const Wr = {};
            er.current = Wr, queueMicrotask((() => {
              if (er.current !== Wr) return;
              const or = Promise.all(Vr.p.map((Wr => rr.untilDrawn(Wr)))).then((() => !0), (Wr => (console.error("Failed to draw the character preview", Wr), wr.current === rr && rr.isReady() && Er("draw", Wr, qr.current), !1))),
                mr = new Promise((rr => {
                  setTimeout((() => {
                    rr(!1)
                  }), 1e4)
                }));
              Promise.race([or, mr]).then((or => {
                const mr = Gr.current;
                wr.current === rr && er.current === Wr && !Ir.current && mr && (Ir.current = !0, mr(or))
              }))
            }))
          }), []);
        return (0, mr.useImperativeHandle)(Wr, (() => {
          const rr = (rr, Wr) => {
            var or;
            (Or.current[rr] = Wr, null !== Kr && void 0 !== Kr && Kr[rr]) || (null === (or = wr.current) || void 0 === or || or.setCosmetic(rr, Wr), Hr())
          };
          return {
            updateCosmetic: rr,
            setAllCosmetics(Wr) {
              for (const mr of Vr.p) {
                var or;
                rr(mr, null !== (or = Wr[mr]) && void 0 !== or ? or : (0, Zr.b)(mr))
              }
            },
            isReady() {
              var rr, Wr;
              return null !== (rr = null === (Wr = wr.current) || void 0 === Wr ? void 0 : Wr.isReady()) && void 0 !== rr && rr
            },
            resetCamera() {
              var rr;
              null === (rr = wr.current) || void 0 === rr || rr.resetCamera()
            },
            setOrbit(rr) {
              var Wr;
              null === (Wr = wr.current) || void 0 === Wr || Wr.setOrbit(rr)
            },
            turnCamera(rr) {
              var Wr;
              const or = dr.c[pr];
              null === (Wr = wr.current) || void 0 === Wr || Wr.setOrbit({
                ...or,
                yaw: or.yaw + rr
              })
            },
            async ensureReadyForCapture(rr) {
              var Wr;
              await (null === (Wr = wr.current) || void 0 === Wr ? void 0 : Wr.untilDrawn(rr))
            },
            getDevTools() {
              var rr;
              return null !== (rr = wr.current) && void 0 !== rr && rr.isReady() ? wr.current.dev : null
            },
            hideNametag() {
              var rr;
              return Mr.current++, null === (rr = wr.current) || void 0 === rr || rr.setNametag(null), () => {
                var rr, Wr;
                (Mr.current--, 0 === Mr.current) && (null === (rr = wr.current) || void 0 === rr || rr.setNametag(null !== (Wr = vr.current) && void 0 !== Wr ? Wr : null))
              }
            }
          }
        }), [Kr, pr, Hr]), (0, mr.useEffect)((() => {
          const rr = gr.e.register(Dr);
          let Wr = !0;
          const or = rr => {
            const or = wr.current,
              mr = Rr.j.openCharacter(ar.current, pr);
            if (wr.current = mr, Br = mr, or) {
              or.close();
              const {
                width: rr,
                height: Wr
              } = fr.current;
              rr > 0 && Wr > 0 && mr.resize(rr, Wr)
            }
            kr.current = {}, cr(!1), mr.ready.then((() => {
              if (Wr && wr.current === mr)
                if (cr(!0), rr) {
                  mr.resetCamera();
                  for (const rr of Vr.p) {
                    var or;
                    mr.setCosmetic(rr, null !== (or = Or.current[rr]) && void 0 !== or ? or : (0, Zr.b)(rr))
                  }
                } else br.current()
            })).catch((rr => {
              var or;
              (console.error("Failed to set up the character preview", rr), Wr && wr.current === mr) && (Er("setup", rr, qr.current), null === (or = tr.current) || void 0 === or || or.call(tr))
            }))
          };
          or(!1);
          const mr = {
            reopen: () => {
              or(!0)
            }
          };
          return Nr.push(mr), () => {
            Wr = !1, rr();
            const or = wr.current;
            Br === or && (or.resetCamera(), Br = null), or.close(), wr.current = null;
            const xr = Nr.indexOf(mr);
            if (Nr.splice(xr, 1), xr === Nr.length && xr > 0) {
              const rr = Nr[xr - 1];
              queueMicrotask((() => {
                Nr.at(-1) === rr && null === Br && Rr.j.sharesCharacter() && rr.reopen()
              }))
            }
          }
        }), []), (0, mr.useEffect)((() => {
          Cr <= 0 || Ar <= 0 || wr.current.resize(Cr, Ar)
        }), [Cr, Ar]), (0, mr.useEffect)((() => {
          if (!hr) return;
          const rr = kr.current;
          for (const Wr of Vr.p) {
            const or = null === Kr || void 0 === Kr ? void 0 : Kr[Wr],
              mr = rr[Wr];
            or && or !== mr ? wr.current.setCosmetic(Wr, or) : !or && mr && Or.current[Wr] && wr.current.setCosmetic(Wr, Or.current[Wr])
          }
          kr.current = {
            ...Kr
          }, Jr.current = !0, Hr()
        }), [Kr, hr, Hr]), (0, mr.useEffect)((() => {
          hr && wr.current.playEmote(null !== Lr && void 0 !== Lr ? Lr : null)
        }), [Lr, lr, hr]), (0, mr.useEffect)((() => {
          hr && 0 === Mr.current && wr.current.setNametag(null !== Fr && void 0 !== Fr ? Fr : null)
        }), [Fr, hr]), (0, mr.useEffect)((() => {
          if (!hr || null === Qr) return;
          const rr = wr.current,
            {
              pitch: Wr,
              radius: or
            } = dr.c[pr];
          if ((0, Xr.e)()) return rr.setOrbit({
            yaw: Qr + Ur,
            pitch: Wr,
            radius: or
          }), () => {
            Br === rr && rr.resetCamera()
          };
          const mr = performance.now();
          let xr = 0;
          const Vr = Zr => {
            wr.current === rr && (rr.setOrbit({
              yaw: Qr + (Zr - mr) / 6e3 * 2 * Math.PI,
              pitch: Wr,
              radius: or
            }), xr = requestAnimationFrame(Vr))
          };
          return xr = requestAnimationFrame(Vr), () => {
            cancelAnimationFrame(xr), Br === rr && rr.resetCamera()
          }
        }), [hr, Qr]), (0, Sr.jsx)("div", {
          className: "CharCustomisationPreview",
          ref: ar
        })
      })))
  },
  37486: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Vr
    });
    const mr = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      xr = {
        ...mr,
        radius: 33,
        target: [0, 3.9, 0]
      },
      Vr = {
        player: mr,
        store: xr,
        showcase: {
          ...xr,
          target: [0, 1.9, 0]
        }
      }
  },
  37478: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Vr,
      d: () => gr
    });
    var mr = or(1856),
      xr = or(37486);

    function Vr(rr) {
      var Wr;
      return {
        ...xr.c.store,
        yaw: xr.c.store.yaw + (null !== (Wr = mr.b[rr].previewYaw) && void 0 !== Wr ? Wr : 0)
      }
    }

    function Zr(rr, Wr) {
      rr instanceof Promise ? rr.then(Wr).catch((rr => {
        console.error("Couldn't open the preview", rr)
      })) : Wr(rr)
    }
    class dr {
      constructor(rr) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Zr(rr, (rr => {
          this.closed ? rr.close() : (this.opened = rr, null !== this.size && rr.resize(this.size.width, this.size.height), null !== this.view && rr.show(this.view))
        }))
      }
      show(rr) {
        var Wr;
        this.view = rr, null === (Wr = this.opened) || void 0 === Wr || Wr.show(rr)
      }
      resize(rr, Wr) {
        var or;
        this.size = {
          width: rr,
          height: Wr
        }, null === (or = this.opened) || void 0 === or || or.resize(rr, Wr)
      }
      close() {
        var rr;
        this.closed = !0, null === (rr = this.opened) || void 0 === rr || rr.close(), this.opened = null
      }
    }
    class Rr {
      constructor(rr) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(rr).then((rr => rr.ready)), Zr(rr, (rr => {
          if (this.closed) rr.close();
          else {
            this.opened = rr, null !== this.size && rr.resize(...this.size);
            for (const [Wr, or] of this.cosmetics) rr.setCosmetic(Wr, or);
            null !== this.armour && rr.setArmour(this.armour), this.still && rr.setStill(!0), this.parked && rr.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var rr, Wr;
        return null !== (rr = null === (Wr = this.opened) || void 0 === Wr ? void 0 : Wr.isReady()) && void 0 !== rr && rr
      }
      setCosmetic(rr, Wr) {
        var or;
        this.cosmetics.set(rr, Wr), null === (or = this.opened) || void 0 === or || or.setCosmetic(rr, Wr)
      }
      setNametag(rr) {
        var Wr;
        null === (Wr = this.opened) || void 0 === Wr || Wr.setNametag(rr)
      }
      playEmote(rr) {
        var Wr;
        null === (Wr = this.opened) || void 0 === Wr || Wr.playEmote(rr)
      }
      setArmour(rr) {
        var Wr;
        this.armour = rr, null === (Wr = this.opened) || void 0 === Wr || Wr.setArmour(rr)
      }
      setParked(rr) {
        var Wr;
        this.parked = rr, null === (Wr = this.opened) || void 0 === Wr || Wr.setParked(rr)
      }
      setStill(rr) {
        var Wr;
        this.still = rr, null === (Wr = this.opened) || void 0 === Wr || Wr.setStill(rr)
      }
      setOrbit(rr) {
        var Wr;
        null === (Wr = this.opened) || void 0 === Wr || Wr.setOrbit(rr)
      }
      resetCamera() {
        var rr;
        null === (rr = this.opened) || void 0 === rr || rr.resetCamera()
      }
      async untilDrawn(rr) {
        var Wr;
        await this.ready, await (null === (Wr = this.opened) || void 0 === Wr ? void 0 : Wr.untilDrawn(rr))
      }
      resize() {
        for (var rr, Wr = arguments.length, or = new Array(Wr), mr = 0; mr < Wr; mr++) or[mr] = arguments[mr];
        this.size = or, null === (rr = this.opened) || void 0 === rr || rr.resize(...or)
      }
      close() {
        var rr;
        this.closed = !0, null === (rr = this.opened) || void 0 === rr || rr.close(), this.opened = null
      }
    }
    const gr = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(rr) {
        this.host = rr
      }
      setDefaultHost(rr) {
        this.makeDefault = rr
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(rr) {
        return new dr(this.current().openMob(rr))
      }
      openPet(rr) {
        return new dr(this.current().openPet(rr))
      }
      openMobLineup(rr) {
        return new dr(this.current().openMobLineup(rr))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(rr, Wr) {
        return new Rr(this.current().openCharacter(rr, Wr))
      }
    }
  },
  37476: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => mr.c,
      f: () => Zr,
      j: () => mr.d
    });
    var mr = or(37478);
    class xr {
      constructor(rr) {
        this.load = rr, this.loaded = null, this.loading = null
      }
      run(rr) {
        return null !== this.loaded ? rr(this.loaded) : (this.loading ??= this.load().then((rr => (this.loaded = rr, rr)), (rr => {
          throw this.loading = null, rr
        })), this.loading.then(rr))
      }
    }
    class Vr {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new xr((() => Promise.all([or.e(97), or.e(131), or.e(101), or.e(98), or.e(100), or.e(102), or.e(99), or.e(319), or.e(299), or.e(298), or.e(104), or.e(284), or.e(129), or.e(287), or.e(233), or.e(153), or.e(198), or.e(103), or.e(318), or.e(121), or.e(277)]).then((() => or(42472))))), this.characterScene = new xr((() => Promise.all([or.e(97), or.e(131), or.e(101), or.e(98), or.e(100), or.e(102), or.e(99), or.e(190), or.e(319), or.e(299), or.e(298), or.e(104), or.e(253), or.e(284), or.e(129), or.e(287), or.e(125), or.e(233), or.e(153), or.e(198), or.e(103), or.e(318), or.e(121), or.e(197)]).then((() => or(43432)))))
      }
      openMob(rr) {
        return this.mobScene.run((Wr => Wr.openMobPreview(rr)))
      }
      openPet(rr) {
        return this.mobScene.run((Wr => Wr.openPetPreview(rr)))
      }
      openMobLineup(rr) {
        return this.mobScene.run((Wr => Wr.openMobLineupPreview(rr)))
      }
      openCharacter(rr, Wr) {
        return this.characterScene.run((or => or.openCharacterPreview(rr, Wr)))
      }
    }

    function Zr(rr) {
      return mr.d.openMobLineup(rr)
    }
    mr.d.setDefaultHost((() => new Vr))
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);