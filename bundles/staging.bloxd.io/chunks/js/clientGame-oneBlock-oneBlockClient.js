export const id = 28;
export const ids = [28];
export const modules = {
  42278: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Bk,
      c: () => bk,
      g: () => Lk,
      i: () => Dk,
      k: () => ck,
      l: () => yk,
      n: () => Uk,
      q: () => Ak,
      r: () => Ik,
      s: () => dk,
      v: () => lk,
      x: () => Ck,
      y: () => Kk
    });
    var rk = jk(76),
      Yk = jk(5015),
      Qk = jk(4435),
      wk = jk(29),
      Tk = jk(6657);
    const ck = 8,
      yk = "InGameHeaderContainer",
      Uk = "TopRightElements",
      Ak = "TopRightAlerts";

    function Ck(kk) {
      const [Rk] = (0, Yk.c)(), [jk, Qk] = (0, rk.useState)(!1);
      return (0, rk.useLayoutEffect)((() => {
        if (!kk) return;
        const Rk = document.querySelector(`.${yk}`),
          jk = document.querySelector(`.${Uk}`),
          rk = () => {
            const rk = kk.getBoundingClientRect(),
              Yk = Rk ? Rk.getBoundingClientRect().right : 0,
              wk = jk ? jk.getBoundingClientRect().left : window.innerWidth,
              Tk = rk.left < Yk + ck,
              yk = rk.right > wk - ck;
            Qk(Tk || yk)
          };
        rk();
        const Yk = new ResizeObserver(rk);
        return Yk.observe(kk), Rk && Yk.observe(Rk), jk && Yk.observe(jk), () => {
          Yk.disconnect()
        }
      }), [kk, Rk]), jk
    }
    const Ek = `.InGameUi .${yk}`,
      Gk = [Ek, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Lk = `.InGameUi .${Uk}`,
      Dk = `${Lk} .${Tk.b}`,
      bk = "cornerPushed",
      Bk = 1e3;

    function Ik(kk, Rk, jk) {
      for (const rk of jk) Rk.includes(rk) || kk.observe(rk);
      for (const rk of Rk) jk.includes(rk) || kk.unobserve(rk);
      return jk
    }

    function dk(kk, Rk) {
      return Sk(kk).some((kk => qk(kk, Rk)))
    }

    function lk(kk, Rk) {
      return Sk(kk).some((kk => {
        var jk;
        return kk.getBoundingClientRect().bottom > Rk.top && 0 !== (null === (jk = kk.closest(`.${Tk.g}-exit`)) || void 0 === jk ? void 0 : jk.getBoundingClientRect().height) && qk(kk, Rk)
      }))
    }

    function Sk(kk) {
      return Array.from(kk.querySelectorAll(`:scope > .${Tk.g} .NotificationToast`))
    }

    function qk(kk, Rk) {
      const jk = kk.getBoundingClientRect(),
        rk = new DOMMatrixReadOnly(getComputedStyle(kk).transform).m41;
      return jk.width > 0 && Rk.left < jk.right - rk + ck && Rk.right > jk.left - rk - ck
    }
    const nk = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function Kk(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk,
        jk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Yk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [Tk, yk] = (0, rk.useState)(nk), Uk = (0, rk.useRef)(null);
      return (0, rk.useLayoutEffect)((() => {
        if (!kk) return;
        const rk = new ResizeObserver((() => {
          Sk()
        }));
        rk.observe(kk), Rk && Rk !== kk && rk.observe(Rk);
        let Tk = [],
          Ck = null;

        function bk(kk, Rk, jk) {
          yk((rk => rk.top === kk && rk.bottom === Rk && rk.belowToasts === jk ? rk : {
            top: kk,
            bottom: Rk,
            belowToasts: jk
          }))
        }

        function lk(kk) {
          var jk, rk;
          const Yk = null !== (jk = null === Rk || void 0 === Rk || null === (rk = Rk.offsetParent) || void 0 === rk ? void 0 : rk.getBoundingClientRect().top) && void 0 !== jk ? jk : 0;
          return Math.ceil(kk + ck / 2) - Math.round(Yk)
        }

        function Sk() {
          var Rk;
          const Qk = kk.getBoundingClientRect(),
            wk = Math.ceil(Qk.bottom),
            yk = function() {
              var kk, Rk;
              const jk = Gk.map((kk => document.querySelector(kk))).filter((kk => null !== kk));
              Ck = Yk ? document.querySelector(Dk) : null;
              const Qk = null === (kk = Ck) || void 0 === kk ? void 0 : kk.closest(Lk),
                wk = null === (Rk = Ck) || void 0 === Rk ? void 0 : Rk.closest(`.${Ak}`);
              return Tk = Ik(rk, Tk, Ck && Qk && wk ? [...jk, Ck, Qk, wk] : jk), jk
            }(),
            Uk = function(kk) {
              if (!Ck) return null;
              const Rk = Ck.getBoundingClientRect();
              return Rk.height <= 0 ? null : dk(Ck, kk) ? lk(Rk.bottom) : null
            }(Qk),
            Bk = yk.filter((kk => {
              const Rk = kk.getBoundingClientRect();
              return Rk.width > 0 && Rk.height > 0 && Qk.left < Rk.right + ck && Qk.right > Rk.left - ck
            }));
          if (0 === Bk.length && !jk) return void bk(null, wk, Uk);
          const Sk = yk.find((kk => kk.matches(Ek)));
          bk(lk(Math.max(null !== (Rk = null === Sk || void 0 === Sk ? void 0 : Sk.getBoundingClientRect().bottom) && void 0 !== Rk ? Rk : 0, ...Bk.map((kk => kk.getBoundingClientRect().bottom)))), wk, Uk)
        }
        Uk.current = Sk;
        const qk = setInterval(Sk, Bk);
        Sk(), window.addEventListener("resize", Sk);
        const nk = (0, wk.p)(Qk.i, Sk);
        return () => {
          Uk.current = null, rk.disconnect(), clearInterval(qk), window.removeEventListener("resize", Sk), nk()
        }
      }), [kk, Rk, jk, Yk]), (0, rk.useLayoutEffect)((() => {
        var kk;
        null === (kk = Uk.current) || void 0 === kk || kk.call(Uk)
      }), [Tk.top, Tk.belowToasts]), Tk
    }
  },
  66161: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => ck,
      f: () => wk,
      j: () => Tk,
      n: () => yk,
      p: () => Ak,
      r: () => Ck,
      v: () => Uk
    });
    const rk = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      Yk = [0, 1, 2, 0, 2, 3],
      Qk = [4, 5];

    function wk(kk, Rk, jk, rk, Yk) {
      for (let wk = 0; wk < 6; wk++) Qk.includes(wk) === Yk && Ek(kk, Rk, jk, rk, wk)
    }

    function Tk(kk, Rk, jk, rk) {
      for (let Yk = 0; Yk < 6; Yk++) Ek(kk, Rk, jk, rk, Yk)
    }

    function ck(kk, Rk, jk, rk, Yk) {
      for (let Qk = 0; Qk < 3; Qk++) {
        const [wk, ck] = [(Qk + 1) % 3, (Qk + 2) % 3];
        for (const yk of [-1, 1])
          for (const Uk of [-1, 1]) {
            const Ak = [jk[0], jk[1], jk[2]];
            Ak[wk] += yk * rk[wk] / 2, Ak[ck] += Uk * rk[ck] / 2;
            const Ck = [Yk, Yk, Yk];
            Ck[Qk] = rk[Qk] + Yk, Tk(kk, Rk, Ak, Ck)
          }
      }
    }

    function yk(kk, Rk, jk, Qk, wk) {
      for (let Tk = 0; Tk < 6; Tk++)
        for (const ck of [0, 1]) {
          const [yk, Uk, Ak] = [ck + 2, ck + 1, (ck + 3) % 4], Ck = kk.length / 3;
          for (const [Rk, Yk] of [
              [ck, Uk],
              [yk, Uk],
              [yk, Ak],
              [ck, Ak]
            ])
            for (let ck = 0; ck < 3; ck++) {
              const yk = rk[3 * (4 * Tk + Rk) + ck],
                Uk = rk[3 * (4 * Tk + Yk) + ck];
              kk.push((yk + (Uk - yk) * wk) * Qk / 2 + jk[ck])
            }
          for (const kk of Yk) Rk.push(Ck + kk)
        }
    }

    function Uk(kk, Rk, jk) {
      const rk = [Rk[0] - kk[0], Rk[1] - kk[1], Rk[2] - kk[2]],
        Yk = [(kk[0] + Rk[0]) / 2, (kk[1] + Rk[1]) / 2, (kk[2] + Rk[2]) / 2],
        Qk = [];
      for (let wk = 0; wk < 3; wk++) {
        const Tk = (wk + 1) % 3,
          ck = (wk + 2) % 3;
        for (const yk of [kk[Tk], Rk[Tk]])
          for (const Uk of [kk[ck], Rk[ck]]) {
            const kk = [0, 0, 0],
              Rk = [jk, jk, jk];
            kk[wk] = Yk[wk], Rk[wk] = rk[wk] + jk, kk[Tk] = yk, kk[ck] = Uk, Qk.push([kk, Rk])
          }
      }
      return Qk
    }

    function Ak(kk, Rk, jk) {
      const rk = Rk[0][0],
        Yk = [],
        Qk = [];
      for (const [wk, ck] of Rk) Tk(Yk, Qk, [wk[0] - rk[0], wk[1] - rk[1], wk[2] - rk[2]], ck);
      return kk.createGameMesh({
        positions: Yk,
        indices: Qk
      }, jk, rk)
    }

    function Ck(kk, Rk, jk, rk) {
      const Yk = [],
        Qk = [];
      for (const [wk, ck, yk, Uk, Ak, Ck] of Rk) Tk(Yk, Qk, [Uk + .5, Ak + .5, Ck + .5], [wk, ck, yk]);
      return kk.createGameMesh({
        positions: Yk,
        indices: Qk
      }, jk, rk)
    }

    function Ek(kk, Rk, jk, Qk, wk) {
      let [Tk, ck, yk] = jk, [Uk, Ak, Ck] = Qk;
      const Ek = kk.length / 3;
      for (let Yk = 4 * wk; Yk < 4 * wk + 4; Yk++) kk.push(rk[3 * Yk] * Uk / 2 + Tk, rk[3 * Yk + 1] * Ak / 2 + ck, rk[3 * Yk + 2] * Ck / 2 + yk);
      for (const rk of Yk) Rk.push(Ek + rk)
    }
  },
  66684: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      default: () => xk
    });
    var rk = jk(76),
      Yk = jk(4343),
      Qk = jk(66688);
    const wk = [1, .62, .05],
      Tk = [.35, .45, .55, .65, .55, .45].map((kk => ({
        size: .85,
        alpha: kk,
        crossed: !1
      })));
    class ck {
      constructor(kk) {
        this.api = kk, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new Qk.r(kk)
      }
      xA(kk) {
        this.cells = kk, this.shown = "", 0 === kk.length && this.meshes.dispose()
      }
      afterRender(kk) {
        if (0 === this.cells.length) return;
        this.pulseMs += kk;
        const Rk = Tk[Math.floor(this.pulseMs / 160) % Tk.length],
          jk = new Qk.p,
          rk = [];
        for (let Qk = 0; Qk < this.cells.length; Qk += 3) {
          const [kk, Yk, Tk] = [this.cells[Qk], this.cells[Qk + 1], this.cells[Qk + 2]];
          this.api.isBlockInLoadedChunk(kk, Yk, Tk) && 0 === this.api.getBlockId(kk, Yk, Tk) && (jk.add(kk, Yk, Tk, wk, Rk), rk.push(kk, Yk, Tk))
        }
        const Yk = `${Tk.indexOf(Rk)}|${rk.join(",")}`;
        Yk !== this.shown && (this.shown = Yk, this.meshes.show(jk.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var yk = jk(29),
      Uk = jk(66342);
    const Ak = "obQuestCardChanged",
      Ck = "obBlockPop",
      Ek = "obPhaseParty";
    class Gk {
      constructor(kk) {
        this.getOneBlockPos = kk, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(kk) {
        null === this.holdTimeout ? (this.card = kk, yk.l.EA(Ak, kk, !0), "task" === kk[0] && kk[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const kk = this.pending;
          this.pending = null, null !== kk && this.receiveCard(kk)
        }), 1e3))) : this.pending = kk
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(kk) {
        yk.l.EA(Ck, kk, !0)
      }
      receiveParty(kk) {
        yk.l.EA(Ek, kk, !0)
      }
      setPointer(kk) {
        this.pointer = kk
      }
      afterRender(kk) {
        const Rk = this.pointer;
        if (null === Rk) return;
        const jk = this.getOneBlockPos(),
          rk = null === jk ? null : kk.projectWorldPosToViewport([jk[0] + .5, jk[1] + 1.9, jk[2] + .5]),
          Yk = null !== rk && rk.x >= 0 && rk.x <= 100 && rk.y >= 0 && rk.y <= 100;
        (0, Uk.d)(Rk, !Yk), Yk && (0, Uk.c)(Rk, Math.round(100 * rk.x) / 100, Math.round(100 * rk.y) / 100)
      }
    }
    var Lk = jk(2757),
      Dk = jk(1963),
      bk = jk(1528),
      Bk = jk(1413);
    let Ik = 1;

    function dk() {
      const [kk, Rk] = (0, rk.useState)([]), [jk, Yk] = (0, rk.useState)(null);
      return (0, Dk.e)(Ck, (() => {
        const kk = {
          id: Ik++,
          driftRem: 6 * (Math.random() - .5)
        };
        Rk((Rk => [...Rk.slice(-4), kk])), setTimeout((() => {
          Rk((Rk => Rk.filter((Rk => Rk.id !== kk.id))))
        }), 900)
      })), (0, Dk.e)(Ek, (kk => {
        Yk({
          id: Ik++,
          wire: kk
        })
      })), (0, Bk.jsxs)(Bk.Fragment, {
        children: [(0, Bk.jsx)("div", {
          className: "OBBlockPops",
          children: kk.map((kk => (0, Bk.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${kk.driftRem}rem`
            },
            children: (0, Bk.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, kk.id)))
        }), null !== jk && (0, Bk.jsx)(Sk, {
          wire: jk.wire,
          onDone: () => {
            Yk((kk => (null === kk || void 0 === kk ? void 0 : kk.id) === jk.id ? null : kk))
          }
        }, jk.id)]
      })
    }
    const lk = {
      Forest: "oneblockGame:phaseForest",
      Plains: "oneblockGame:phasePlains",
      Hills: "oneblockGame:phaseHills",
      Village: "oneblockGame:phaseVillage",
      Ocean: "oneblockGame:phaseOcean",
      Blossom: "oneblockGame:phaseBlossom",
      Caves: "oneblockGame:phaseCaves",
      Jungle: "oneblockGame:phaseJungle",
      Desert: "oneblockGame:phaseDesert",
      Ruins: "oneblockGame:phaseRuins",
      Swamp: "oneblockGame:phaseSwamp",
      Dungeon: "oneblockGame:phaseDungeon",
      Frozen: "oneblockGame:phaseFrozen",
      Mountains: "oneblockGame:phaseMountains",
      Rainbow: "oneblockGame:phaseRainbow",
      Volcano: "oneblockGame:phaseVolcano",
      Moon: "oneblockGame:phaseMoon",
      Canyon: "oneblockGame:phaseCanyon",
      Abyss: "oneblockGame:phaseAbyss"
    };

    function Sk(kk) {
      let {
        wire: Rk,
        onDone: jk
      } = kk;
      const {
        t: Yk
      } = (0, bk.D)(), [Qk, wk, Tk, ck] = Rk, yk = Object.hasOwn(lk, Qk) ? Yk(lk[Qk]) : Qk, Uk = (0, rk.useRef)(jk);
      return Uk.current = jk, (0, rk.useEffect)((() => {
        const kk = setTimeout((() => {
          Uk.current()
        }), 5200);
        return () => {
          clearTimeout(kk)
        }
      }), []), (0, Bk.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, Bk.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((kk, Rk) => (0, Bk.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * Rk % 100 + "%",
              "--ob-confetti-delay": Rk % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (Rk % 2 === 0 ? 1 : -1)
            }
          }, Rk)))
        }), (0, Bk.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": wk
          },
          children: [(0, Bk.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: Yk("oneblockGame:obPartyUnlocked", {
              phase: yk
            })
          }), Tk.length > 0 && (0, Bk.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, Bk.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: Yk("oneblockGame:obPartyNewBlocks")
            }), Tk.map((kk => (0, Bk.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, Bk.jsx)(Lk.c, {
                itemName: kk,
                amount: 1
              })
            }, kk)))]
          }), ck && (0, Bk.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, Bk.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, Bk.jsx)(Lk.c, {
                itemName: "Chest",
                amount: 1
              })
            }), Yk("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var qk = jk(1383),
      nk = jk.n(qk),
      Kk = jk(42278);
    const ak = {
      mine_1: {
        icon: "Wood Pickaxe",
        key: "oneblockGame:obCardMineFirst",
        touchKey: "oneblockGame:obCardMineFirstTouch"
      },
      mine_5: {
        icon: "Wood Pickaxe",
        key: "oneblockGame:obCardMine"
      },
      mine_10: {
        icon: "Wood Pickaxe",
        key: "oneblockGame:obCardMine"
      },
      collect_dirt: {
        icon: "Dirt",
        key: "oneblockGame:obCardCollect"
      },
      place_5: {
        icon: "Dirt",
        key: "oneblockGame:obPlaceHint",
        touchKey: "oneblockGame:obPlaceHintTouch"
      },
      place_3: {
        icon: "Dirt",
        key: "oneblockGame:obPlaceHint",
        touchKey: "oneblockGame:obPlaceHintTouch"
      },
      reach_plains: {
        icon: "Grass Block",
        key: "oneblockGame:obCardPlains"
      },
      collect_coins: {
        icon: "Gold Coin",
        key: "oneblockGame:obCardCoins"
      }
    };

    function pk(kk) {
      let {
        hud: Rk
      } = kk;
      const jk = (0, Dk.h)(Ak, Rk.getCard());
      if ("none" === jk[0] || void 0 === ak[jk[1]]) return null;
      const [, rk, Yk, Qk, wk, Tk, ck, yk, Uk, Ck] = jk;
      return (0, Bk.jsxs)(Bk.Fragment, {
        children: [(0, Bk.jsx)(zk, {
          task: ak[rk],
          progress: Yk,
          goal: Qk,
          completed: wk,
          mineFirst: Tk,
          pickBlockKey: Ck,
          plains: "reach_plains" === rk ? null : {
            blocksMined: ck,
            plainsAt: yk
          },
          touch: Uk
        }, rk), "mine_1" === rk && 0 === Yk && !wk && (0, Bk.jsx)(Hk, {
          hud: Rk
        })]
      })
    }

    function zk(kk) {
      let {
        task: Rk,
        progress: jk,
        goal: Yk,
        completed: Qk,
        mineFirst: wk,
        pickBlockKey: Tk,
        plains: ck,
        touch: yk
      } = kk;
      const {
        t: Uk
      } = (0, bk.D)(), [Ak, Ck] = (0, rk.useState)(null), Ek = (0, Kk.x)(Ak);
      let Gk = Uk(yk && Rk.touchKey ? Rk.touchKey : Rk.key);
      return null !== Tk ? Gk = Uk("oneblockGame:obPickABlock", {
        key: Tk
      }) : wk > 0 && (Gk = Uk("oneblockGame:obMineFirst", {
        count: wk
      })), (0, Bk.jsx)("div", {
        className: nk()("OBQuestCardContainer", {
          Below: Ek
        }),
        children: (0, Bk.jsxs)("div", {
          ref: Ck,
          className: nk()("OBQuestCard", {
            Completed: Qk,
            Short: wk > 0 || null !== Tk
          }),
          role: "status",
          children: [(0, Bk.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, Bk.jsx)(Lk.c, {
              itemName: Rk.icon,
              amount: 1
            }), Qk && (0, Bk.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, Bk.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, Bk.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: Gk
            }), Yk > 1 && (0, Bk.jsx)(Fk, {
              className: "OBQuestCardTaskBar",
              progress: jk,
              goal: Yk
            }), null !== ck && ck.blocksMined < ck.plainsAt && (0, Bk.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, Bk.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: Uk("oneblockGame:obCardPlainsIn", {
                  count: ck.plainsAt - ck.blocksMined
                })
              }), (0, Bk.jsx)(Fk, {
                className: "OBQuestCardPlainsBar",
                progress: ck.blocksMined,
                goal: ck.plainsAt,
                hideCount: !0
              })]
            })]
          }), Qk && (0, Bk.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function Fk(kk) {
      let {
        className: Rk,
        progress: jk,
        goal: rk,
        hideCount: Yk = !1
      } = kk;
      const Qk = Math.min(jk, rk);
      return (0, Bk.jsxs)("div", {
        className: nk()("OBQuestCardBar", Rk),
        children: [(0, Bk.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": rk,
          "aria-valuenow": Qk,
          children: (0, Bk.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${rk>0?Qk/rk:0})`
            }
          })
        }), !Yk && (0, Bk.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [Qk, "/", rk]
        })]
      })
    }

    function Hk(kk) {
      let {
        hud: Rk
      } = kk;
      return (0, Bk.jsx)("div", {
        ref: kk => {
          Rk.setPointer(kk)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, Bk.jsx)("span", {
          className: "OBBlockPointerArrow"
        })
      })
    }
    const Zk = {
      Maverick: "Portal Config",
      "Bling Bling": "Bank",
      Fred: "Farmer",
      Spencer: "Painter's Guild",
      Lorenzo: "Monster Hunter's Guild",
      Gill: "Farmer's Guild",
      Wren: "Travelling Trader"
    };
    const tk = 6400;

    function Xk(kk, Rk) {
      const jk = Math.ceil((kk - 3200) / tk);
      if (jk !== Math.ceil((Rk - 3200) / tk) || jk <= 0) return null;
      const rk = jk * tk + 6;
      return [rk, 10, rk]
    }
    const xk = function(kk, Rk, jk, Qk) {
      let wk, {
          localPlayerId: Tk
        } = Qk,
        yk = [],
        Uk = null,
        Ak = null;
      const Ck = new Gk((() => {
        const kk = wk.getPositionView(Tk);
        return null === kk ? null : Xk(kk[0], kk[2])
      }));
      return {
        onCreate: kk => {
          wk = kk, Uk = new ck(wk), Ak = (0, Yk.V)((0, rk.createElement)(rk.Fragment, null, (0, rk.createElement)(pk, {
            hud: Ck
          }), (0, rk.createElement)(dk)))
        },
        onClose: () => {
          var kk, Rk;
          null === (kk = Ak) || void 0 === kk || kk(), Ck.dispose(), null === (Rk = Uk) || void 0 === Rk || Rk.dispose(), Uk = null
        },
        onReceivedMessageFromServer: (kk, Rk) => {
          if ("oneBlockNextBlocks" === kk) yk = Rk.blocks.map((kk => wk.blockNameToBlockId(kk)));
          else if ("obQuestCard" === kk) Ck.receiveCard(Rk);
          else if ("obGhostLedge" === kk) {
            var jk;
            null === (jk = Uk) || void 0 === jk || jk.xA(Rk)
          } else "obBlockPop" === kk ? Ck.receivePop(Rk) : "obPhaseParty" === kk && Ck.receiveParty(Rk)
        },
        onAfterRender: (kk, Rk) => {
          var jk;
          null === (jk = Uk) || void 0 === jk || jk.afterRender(kk), Ck.afterRender(Rk)
        },
        vA: () => {
          if (0 === yk.length) return;
          const kk = wk.getPositionView(Tk),
            Rk = Xk(kk[0], kk[2]);
          if (!Rk) return;
          const [jk, rk, Yk] = Rk;
          if (wk.isBlockInLoadedChunk(jk, rk, Yk) && 0 === wk.getBlockId(jk, rk, Yk)) {
            const kk = yk.shift();
            wk.setBlockId(jk, rk, Yk, kk)
          }
        },
        onPlayerAltAction: (kk, Rk, jk, rk, Yk, Qk) => {
          ! function(kk, Rk, jk, rk) {
            if (!jk || "Mesh" !== kk.getEntityType(jk)) return !1;
            const Yk = Zk[kk.getEntityName(jk)];
            !!Yk && kk.openShop(Rk, rk, Yk)
          }(wk, kk, Qk, !1)
        }
      }
    }
  },
  66688: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Tk,
      i: () => ck,
      l: () => wk,
      p: () => yk,
      r: () => Uk
    });
    var rk = jk(66697),
      Yk = jk(66161);
    const Qk = .35,
      wk = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      Tk = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      ck = [.95, .2, .15];
    class yk {
      constructor() {
        this.groups = []
      }
      add(kk, Rk, jk, Yk, Qk) {
        let wk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : rk.d;
        for (const rk of this.groups)
          if (Ck(rk, Yk, Qk)) return rk.cells.push(kk, Rk, jk), void rk.boxes.push(wk);
        this.groups.push({
          rgb: Yk,
          look: Qk,
          cells: [kk, Rk, jk],
          boxes: [wk]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class Uk {
      constructor(kk) {
        this.api = kk, this.shown = []
      }
      show(kk) {
        const Rk = [];
        for (const jk of kk) {
          const kk = this.shown.findIndex((kk => {
            let {
              group: Rk
            } = kk;
            return Ck(Rk, jk.rgb, jk.look) && Ek(Rk, jk)
          })); - 1 === kk ? Rk.push(this.build(jk)) : (Rk.push(this.shown[kk]), this.shown.splice(kk, 1))
        }
        this.dispose(), this.shown = Rk
      }
      dispose() {
        for (const {
            meshes: kk
          }
          of this.shown)
          for (const Rk of kk) this.api.disposeGameMesh(Rk);
        this.shown = []
      }
      build(kk) {
        const {
          rgb: Rk,
          look: jk,
          boxes: rk
        } = kk, wk = [Rk[0] + (1 - Rk[0]) * Qk, Rk[1] + (1 - Rk[1]) * Qk, Rk[2] + (1 - Rk[2]) * Qk], Tk = [this.buildMesh(kk.cells, Rk, jk.alpha, ((kk, Rk, Yk, Qk) => {
          Ak(kk, Rk, Yk, rk[Qk], jk.size, !1)
        })), this.buildMesh(kk.cells, wk, jk.alpha, ((kk, Rk, Yk, Qk) => {
          Ak(kk, Rk, Yk, rk[Qk], jk.size, !0)
        }))];
        return jk.crossed && Tk.push(this.buildMesh(kk.cells, Rk, .9, ((kk, Rk, rk) => {
          (0, Yk.n)(kk, Rk, rk, jk.size + .01, .12)
        }))), {
          group: kk,
          meshes: Tk
        }
      }
      buildMesh(kk, Rk, jk, rk) {
        const Yk = [kk[0], kk[1], kk[2]],
          Qk = [],
          wk = [];
        for (let Tk = 0; Tk < kk.length; Tk += 3) rk(Qk, wk, [kk[Tk] - Yk[0] + .5, kk[Tk + 1] - Yk[1] + .5, kk[Tk + 2] - Yk[2] + .5], Tk / 3);
        return this.api.createGameMesh({
          positions: Qk,
          indices: wk
        }, {
          rgb: [Rk[0], Rk[1], Rk[2]],
          alpha: jk
        }, Yk)
      }
    }

    function Ak(kk, Rk, jk, rk, Qk, wk) {
      for (let Tk = 0; Tk < rk.length; Tk += 6) {
        const ck = [0, 0, 0],
          yk = [0, 0, 0];
        for (let kk = 0; kk < 3; kk++) ck[kk] = jk[kk] + ((rk[Tk + kk] + rk[Tk + kk + 3]) / 2 - .5) * Qk, yk[kk] = (rk[Tk + kk + 3] - rk[Tk + kk]) * Qk;
        (0, Yk.f)(kk, Rk, ck, yk, wk)
      }
    }

    function Ck(kk, Rk, jk) {
      return kk.rgb[0] === Rk[0] && kk.rgb[1] === Rk[1] && kk.rgb[2] === Rk[2] && kk.look === jk
    }

    function Ek(kk, Rk) {
      if (kk.cells.length !== Rk.cells.length) return !1;
      for (let jk = 0; jk < kk.cells.length; jk++)
        if (kk.cells[jk] !== Rk.cells[jk]) return !1;
      return kk.boxes.every(((kk, jk) => kk === Rk.boxes[jk]))
    }
  },
  66342: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => wk,
      d: () => Qk
    });
    const rk = new WeakMap;

    function Yk(kk) {
      let Rk = rk.get(kk);
      return Rk || (Rk = {
        hidden: kk.hidden,
        x: NaN,
        y: NaN
      }, rk.set(kk, Rk)), Rk
    }

    function Qk(kk, Rk) {
      const jk = Yk(kk);
      jk.hidden !== Rk && (jk.hidden = Rk, kk.hidden = Rk)
    }

    function wk(kk, Rk, jk) {
      const rk = Yk(kk);
      rk.x === Rk && rk.y === jk || (rk.x = Rk, rk.y = jk, kk.style.translate = `${Rk}vw ${jk}vh`)
    }
  },
  66697: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => wk,
      f: () => Ak
    });
    var rk = jk(9674),
      Yk = jk(9703),
      Qk = jk(9713);
    const wk = [0, 0, 0, 1, 1, 1],
      Tk = (0, Yk.d)([
        [2, 0, 2, 6, 6, 6]
      ]),
      ck = (0, Yk.d)([
        [3, 0, 3, 5, 5, 5]
      ]),
      yk = (0, Yk.d)([
        [3, 3, 3, 5, 8, 5]
      ]),
      Uk = [0, 1, 2, 3].map((kk => (0, Yk.d)((0, Yk.p)([
        [3, 2, 0, 5, 7, 3]
      ], kk))));

    function Ak(kk) {
      const {
        WL: Rk,
        model: jk,
        blockModel: Yk,
        meta: Ak
      } = rk.h[kk];
      return void 0 !== Rk ? Rk : "CentreCross" === jk ? Tk : null !== Yk && void 0 !== Yk && Yk.startsWith("torch") ? Ak.halfblockPlacement === Qk.d.side ? Uk[Ak.rot - 1] : Ak.halfblockPlacement === Qk.d.top ? yk : ck : wk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);