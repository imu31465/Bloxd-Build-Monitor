export const id = 230;
export const ids = [230];
export const modules = {
  43062: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Pk,
      f: () => ck,
      g: () => Kk,
      h: () => yk,
      k: () => uk,
      m: () => Ak,
      p: () => xk
    });
    var Xk = Ck(40088),
      Sk = Ck(4791),
      Tk = Ck(4796),
      wk = Ck(13606),
      ik = Ck(1994),
      Gk = Ck(7345),
      Vk = Ck(62),
      Yk = Ck(83),
      dk = Ck(1402);

    function uk() {
      var kk;
      return (0, ik.i)(Sk.e, (0, Sk.x)()), (0, dk.jsx)(dk.Fragment, {
        children: null === (kk = (0, Sk.x)()) || void 0 === kk ? void 0 : kk.content
      })
    }

    function Kk(kk) {
      var ek;
      let {
        show: Ck
      } = kk;
      (0, ik.i)(Sk.e, (0, Sk.x)());
      const Gk = null === (ek = (0, Sk.x)()) || void 0 === ek ? void 0 : ek.menu;
      return (0, Vk.useEffect)((() => {
        var kk;
        Ck || (null === Gk || void 0 === Gk || null === (kk = Gk.onClose) || void 0 === kk || kk.call(Gk), (0, Tk.n)())
      }), [Ck, Gk]), (0, Vk.useEffect)((() => Ck ? (0, wk.f)(Tk.s, Tk.e) : void 0), [Ck]), (0, dk.jsx)(Xk.d, {
        showing: Ck,
        globallyUniqueKey: "clientGameMenu",
        children: null === Gk || void 0 === Gk ? void 0 : Gk.content
      })
    }
    const Qk = new Map;

    function Jk(kk) {
      let ek = Qk.get(kk);
      return ek || (ek = new Gk.d, Qk.set(kk, ek)), ek
    }

    function Pk(kk) {
      let {
        placement: ek = "bottom"
      } = kk;
      const Ck = (0, Vk.useRef)(null);
      return (0, Vk.useLayoutEffect)((() => Jk(ek).claim(Ck.current)), [ek]), (0, dk.jsx)("div", {
        ref: Ck,
        id: `clientGameHud-${ek}`,
        style: {
          display: "contents"
        }
      })
    }

    function xk(kk) {
      return (0, Gk.f)(Jk(kk))
    }

    function ck(kk) {
      let {
        children: ek,
        placement: Ck = "bottom"
      } = kk;
      const Xk = xk(Ck);
      return Xk ? (0, Yk.createPortal)(ek, Xk) : null
    }
    const Ak = new Gk.d;

    function yk() {
      const kk = (0, Gk.f)(Ak);
      return (0, dk.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === kk ? void 0 : {
          "--top-hud-floor": `${kk}px`
        },
        children: (0, dk.jsx)(Pk, {
          placement: "topCentre"
        })
      })
    }
  },
  40088: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Tk
    });
    var Xk = Ck(7716),
      Sk = Ck(7706);

    function Tk(kk) {
      let {
        children: ek,
        showing: Ck,
        globallyUniqueKey: Tk,
        alwaysMountChildren: wk = !1,
        doGameplayStartStopOnShow: ik = !0,
        keepsMovement: Gk = !1
      } = kk;
      return (0, Sk.e)(!0, Ck, Tk, Gk), (0, Xk.e)(ik, Ck), Ck || wk ? ek : null
    }
  },
  13606: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Tk,
      f: () => Sk
    });
    let Xk = null;
    const Sk = function(kk) {
        const ek = {
          cycle: kk,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Xk = ek, () => {
          Xk === ek && (Xk = null)
        }
      },
      Tk = () => {
        var kk;
        return null !== (kk = Xk) && void 0 !== kk && kk.canCycle() ? Xk.cycle : null
      }
  },
  66154: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Gk,
      f: () => wk,
      j: () => ik,
      k: () => Vk,
      m: () => dk,
      q: () => uk,
      u: () => Yk
    });
    const Xk = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      Sk = [0, 1, 2, 0, 2, 3],
      Tk = [4, 5];

    function wk(kk, ek, Ck, Xk, Sk) {
      for (let wk = 0; wk < 6; wk++) Tk.includes(wk) === Sk && Kk(kk, ek, Ck, Xk, wk)
    }

    function ik(kk, ek, Ck, Xk) {
      for (let Sk = 0; Sk < 6; Sk++) Kk(kk, ek, Ck, Xk, Sk)
    }

    function Gk(kk, ek, Ck, Xk, Sk) {
      for (let Tk = 0; Tk < 3; Tk++) {
        const [wk, Gk] = [(Tk + 1) % 3, (Tk + 2) % 3];
        for (const Vk of [-1, 1])
          for (const Yk of [-1, 1]) {
            const dk = [Ck[0], Ck[1], Ck[2]];
            dk[wk] += Vk * Xk[wk] / 2, dk[Gk] += Yk * Xk[Gk] / 2;
            const uk = [Sk, Sk, Sk];
            uk[Tk] = Xk[Tk] + Sk, ik(kk, ek, dk, uk)
          }
      }
    }

    function Vk(kk, ek, Ck, Tk, wk) {
      for (let ik = 0; ik < 6; ik++)
        for (const Gk of [0, 1]) {
          const [Vk, Yk, dk] = [Gk + 2, Gk + 1, (Gk + 3) % 4], uk = kk.length / 3;
          for (const [ek, Sk] of [
              [Gk, Yk],
              [Vk, Yk],
              [Vk, dk],
              [Gk, dk]
            ])
            for (let Gk = 0; Gk < 3; Gk++) {
              const Vk = Xk[3 * (4 * ik + ek) + Gk],
                Yk = Xk[3 * (4 * ik + Sk) + Gk];
              kk.push((Vk + (Yk - Vk) * wk) * Tk / 2 + Ck[Gk])
            }
          for (const kk of Sk) ek.push(uk + kk)
        }
    }

    function Yk(kk, ek, Ck) {
      const Xk = [ek[0] - kk[0], ek[1] - kk[1], ek[2] - kk[2]],
        Sk = [(kk[0] + ek[0]) / 2, (kk[1] + ek[1]) / 2, (kk[2] + ek[2]) / 2],
        Tk = [];
      for (let wk = 0; wk < 3; wk++) {
        const ik = (wk + 1) % 3,
          Gk = (wk + 2) % 3;
        for (const Vk of [kk[ik], ek[ik]])
          for (const Yk of [kk[Gk], ek[Gk]]) {
            const kk = [0, 0, 0],
              ek = [Ck, Ck, Ck];
            kk[wk] = Sk[wk], ek[wk] = Xk[wk] + Ck, kk[ik] = Vk, kk[Gk] = Yk, Tk.push([kk, ek])
          }
      }
      return Tk
    }

    function dk(kk, ek, Ck) {
      const Xk = ek[0][0],
        Sk = [],
        Tk = [];
      for (const [wk, Gk] of ek) ik(Sk, Tk, [wk[0] - Xk[0], wk[1] - Xk[1], wk[2] - Xk[2]], Gk);
      return kk.createGameMesh({
        positions: Sk,
        indices: Tk
      }, Ck, Xk)
    }

    function uk(kk, ek, Ck, Xk) {
      const Sk = [],
        Tk = [];
      for (const [wk, Gk, Vk, Yk, dk, uk] of ek) ik(Sk, Tk, [Yk + .5, dk + .5, uk + .5], [wk, Gk, Vk]);
      return kk.createGameMesh({
        positions: Sk,
        indices: Tk
      }, Ck, Xk)
    }

    function Kk(kk, ek, Ck, Tk, wk) {
      let [ik, Gk, Vk] = Ck, [Yk, dk, uk] = Tk;
      const Kk = kk.length / 3;
      for (let Sk = 4 * wk; Sk < 4 * wk + 4; Sk++) kk.push(Xk[3 * Sk] * Yk / 2 + ik, Xk[3 * Sk + 1] * dk / 2 + Gk, Xk[3 * Sk + 2] * uk / 2 + Vk);
      for (const Xk of Sk) ek.push(Kk + Xk)
    }
  },
  66366: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => ik
    });
    var Xk = Ck(66359);
    const Sk = 5,
      Tk = [0, 0, 0],
      wk = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function ik(kk, ek, Ck, ik, Gk, Vk) {
      let [Yk, dk, uk] = ik;
      const Kk = (Yk + .5 - Ck[0]) ** 2 + (dk - Ck[1]) ** 2 + (uk + .5 - Ck[2]) ** 2;
      let Qk = null;
      Kk <= Vk ** 2 && (Tk[0] = Yk + .5, Tk[1] = dk + Gk, Tk[2] = uk + .5, Qk = ek.projectWorldPosToViewport(Tk));
      const Jk = null !== Qk && Qk.x > -Sk && Qk.x < 100 + Sk && Qk.y > -Sk && Qk.y < 100 + Sk;
      return (0, Xk.g)(kk, !Jk), Jk ? (wk.x = Qk.x, wk.y = Qk.y, wk.distSq = Kk, wk) : null
    }
  },
  66359: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => wk,
      g: () => Tk
    });
    const Xk = new WeakMap;

    function Sk(kk) {
      let ek = Xk.get(kk);
      return ek || (ek = {
        hidden: kk.hidden,
        x: NaN,
        y: NaN
      }, Xk.set(kk, ek)), ek
    }

    function Tk(kk, ek) {
      const Ck = Sk(kk);
      Ck.hidden !== ek && (Ck.hidden = ek, kk.hidden = ek)
    }

    function wk(kk, ek, Ck) {
      const Xk = Sk(kk);
      Xk.x === ek && Xk.y === Ck || (Xk.x = ek, Xk.y = Ck, kk.style.translate = `${ek}vw ${Ck}vh`)
    }
  },
  66351: (kk, ek, Ck) => {
    Ck.d(ek, {
      C: () => lk,
      G: () => Uk,
      H: () => yk,
      I: () => uk,
      J: () => Jk,
      L: () => xk,
      M: () => Sk,
      d: () => Yk,
      e: () => Gk,
      f: () => Ak,
      i: () => Vk,
      k: () => ik,
      n: () => wk,
      r: () => Tk,
      v: () => Kk,
      z: () => Rk
    });
    var Xk = Ck(10648);

    function Sk(kk) {
      return Math.floor(kk).toLocaleString("en-US")
    }
    const Tk = 2e3,
      wk = .005,
      ik = .001,
      Gk = 2,
      Vk = "Fluid Tank",
      Yk = "Coolant Mixer",
      dk = 144;

    function uk(kk) {
      const ek = kk.split("|")[0];
      return (0, Xk.i)(ek) ? ek === Xk.b ? "cryo" : "water" : null
    }
    const Kk = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      Qk = 63;

    function Jk(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const Ck = ek ? function(kk, ek, Ck) {
        const Xk = Kk.findIndex((Xk => {
          let [Sk, Tk, wk] = Xk;
          return Sk === kk && Tk === ek && wk === Ck
        }));
        return Xk < 0 ? 0 : 1 << Xk
      }(ek[0], ek[1], ek[2]) : 0;
      return "maker" === kk ? {
        kind: kk,
        faces: Ck
      } : "user" === kk ? {
        kind: kk,
        faces: Qk & ~Ck
      } : {
        kind: kk,
        faces: Qk
      }
    }

    function Pk(kk) {
      return "pipe" === kk || "tank" === kk || "maker" === kk
    }

    function xk(kk, ek, Ck) {
      return 0 !== (kk.faces & 1 << Ck) && 0 !== (ek.faces & 1 << (1 ^ Ck)) && (Pk(kk.kind) || Pk(ek.kind))
    }
    const ck = (kk, ek, Ck, Xk) => ({
        input: kk,
        inputAmount: Xk,
        output: ek,
        outputAmount: Ck
      }),
      Ak = {
        Condenser: {
          kind: "Condenser",
          opMs: 2e3,
          inputSlot: null,
          fuelSlot: null,
          outputSlots: [],
          recipes: [],
          powerPerOp: 60,
          fluidMade: 12,
          couplable: !0,
          couplerSlot: 0
        },
        Centrifuge: {
          kind: "Centrifuge",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [ck("Uranium Grit", "Uranium Pellet", 1, 12), ck("Spent Pellet", "Plutonium Pellet", 1, 4)],
          powerPerOp: 600,
          waterPerOp: 24
        },
        Synthesizer: {
          kind: "Synthesizer",
          opMs: 6e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [],
          powerPerOp: 120,
          waterPerOp: 12,
          synth: !0
        },
        "Coolant Mixer": {
          kind: "Coolant Mixer",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [],
          recipes: [ck("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: dk,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function yk(kk, ek) {
      return 1e3 * (null !== ek && void 0 !== ek ? ek : 0) / kk.opMs
    }

    function Uk(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const Ck = yk(Ak["Coolant Mixer"], dk) * ek;
      return kk <= 0 ? 0 : Math.ceil(kk / Ck - 1e-9)
    }
    const Rk = "baf2Water",
      lk = "baf2WaterRequest"
  },
  66395: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => nk,
      f: () => yk,
      h: () => Ak
    });
    var Xk = Ck(10567),
      Sk = Ck(10582),
      Tk = Ck(10648),
      wk = Ck(66351),
      ik = Ck(10639);
    const Gk = (0, wk.J)("pipe"),
      Vk = (0, wk.J)("tank"),
      Yk = (0, wk.J)("port"),
      dk = "Reactor Port";

    function uk(kk, ek, Ck) {
      const Xk = new Set([Tk.e, Tk.b, dk, ...ek, ...Ck, ...kk ? [wk.i] : []]);
      return {
        makers: new Set(ek),
        roots: Xk
      }
    }
    const Kk = {
        water: uk(!0, ["Condenser"], ["Centrifuge", "Synthesizer", wk.d]),
        cryo: uk(!1, [wk.d], [])
      },
      Qk = new Set([...Kk.water.roots, ...Kk.cryo.roots]),
      Jk = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      Pk = Sk.c.map((kk => Jk[kk])),
      xk = Pk.map((kk => {
        let [ek, Ck, Xk] = kk;
        return wk.v.findIndex((kk => {
          let [Sk, Tk, wk] = kk;
          return Sk === ek && Tk === Ck && wk === Xk
        }))
      }));

    function ck(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const Ck = Xk.h[kk],
        Sk = null === Ck || void 0 === Ck ? void 0 : Ck.meta.rootName,
        uk = Kk[ek];
      if (!Sk || !uk.roots.has(Sk)) return null;
      if ((0, Tk.i)(Sk)) return (0, wk.I)(Ck.name) === ek ? Gk : null;
      if (Sk === wk.i) return Vk;
      if (Sk === dk) return Ck.name.endsWith("|Water") ? Yk : null;
      const [Qk, Jk] = ik.d[(Ck.meta.rot || 1) - 1];
      return (0, wk.J)(uk.makers.has(Sk) ? "maker" : "user", [-Qk, 0, -Jk])
    }

    function Ak(kk, ek, Ck, Sk) {
      let Tk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: ik
      } = Kk[Tk];
      return Pk.some(((Vk, Yk) => {
        var dk, uk;
        let [Kk, Qk, Jk] = Vk;
        const Pk = kk(ek + Kk, Ck + Qk, Sk + Jk),
          Ak = ck(Pk, Tk);
        return null !== Ak && ik.has(null !== (dk = null === (uk = Xk.h[Pk]) || void 0 === uk ? void 0 : uk.meta.rootName) && void 0 !== dk ? dk : "") && !(0, wk.L)(Gk, Ak, xk[Yk])
      }))
    }

    function yk(kk) {
      const ek = Xk.h[kk];
      return ek ? (0, wk.I)(ek.name) : null
    }
    let Uk = null;

    function Rk(kk) {
      if (!Uk) {
        Uk = new Map;
        for (const kk of ["water", "cryo"])
          for (let ek = 0; ek < 64; ek++)
            for (const Ck of [!1, !0]) Uk.set((0, Tk.l)(kk, ek, Ck), {
              Md: kk,
              mask: ek,
              full: Ck
            })
      }
      return Uk.get(kk)
    }
    const lk = new Map(Array.from({
      length: Tk.g + 1
    }, ((kk, ek) => [(0, Tk.n)(ek), ek])));

    function pk(kk, ek, Ck, Sk, Tk, wk) {
      return Pk.some(((ik, Gk) => {
        var Vk, Yk, dk;
        let [uk, Kk, Qk] = ik;
        if (0 === (wk >> Gk & 1)) return !1;
        const Jk = null !== (Vk = null === (Yk = Xk.h[kk(ek + uk, Ck + Kk, Sk + Qk)]) || void 0 === Yk ? void 0 : Yk.name) && void 0 !== Vk ? Vk : "",
          Pk = Rk(Jk);
        return Pk ? Pk.Md === Tk && Pk.full : (null !== (dk = function(kk) {
          var ek;
          return null !== (ek = lk.get(kk)) && void 0 !== ek ? ek : null
        }(Jk)) && void 0 !== dk ? dk : 0) > 0
      }))
    }
    class nk {
      constructor() {
        this.reshapeOffsets = Pk
      }
      handles(kk) {
        return null !== yk(kk)
      }
      affects(kk) {
        var ek, Ck;
        return Qk.has(null !== (ek = null === (Ck = Xk.h[kk]) || void 0 === Ck ? void 0 : Ck.meta.rootName) && void 0 !== ek ? ek : "")
      }
      placedBy(kk) {
        var ek;
        return (null === (ek = Xk.h[kk]) || void 0 === ek ? void 0 : ek.meta.rootName) === Tk.b ? Tk.e : null
      }
      shape(kk, ek, Ck, Sk, ik, Vk) {
        var Yk, dk, uk;
        const Kk = null !== (Yk = null === (dk = Xk.h[ik]) || void 0 === dk ? void 0 : dk.name) && void 0 !== Yk ? Yk : "",
          Qk = Vk || Kk !== Tk.e ? null !== (uk = (0, wk.I)(Kk)) && void 0 !== uk ? uk : "water" : function(kk, ek, Ck, Xk) {
            return Pk.some(((Sk, Tk) => {
              let [ik, Vk, Yk] = Sk;
              const dk = ck(kk(ek + ik, Ck + Vk, Xk + Yk), "cryo");
              return null !== dk && "port" !== dk.kind && (0, wk.L)(Gk, dk, xk[Tk])
            })) ? "cryo" : "water"
          }(kk, ek, Ck, Sk),
          Jk = function(kk, ek, Ck, Xk) {
            let Sk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              Tk = 0;
            return Pk.forEach(((ik, Vk) => {
              let [Yk, dk, uk] = ik;
              const Kk = ck(kk(ek + Yk, Ck + dk, Xk + uk), Sk);
              Kk && (0, wk.L)(Gk, Kk, xk[Vk]) && (Tk |= 1 << Vk)
            })), Tk
          }(kk, ek, Ck, Sk, Qk),
          Ak = Vk ? function(kk) {
            var ek;
            return !0 === (null === (ek = Rk(kk)) || void 0 === ek ? void 0 : ek.full)
          }(Kk) : pk(kk, ek, Ck, Sk, Qk, Jk);
        return (0, Xk.k)((0, Tk.l)(Qk, Jk, Ak))
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);