export const id = 28;
export const ids = [28];
export const modules = {
  38592: (pp, op, gp) => {
    gp.d(op, {
      D: () => vp,
      G: () => bp,
      I: () => Ap,
      d: () => rp,
      e: () => Up,
      i: () => Cp,
      j: () => ip,
      n: () => ap,
      o: () => Bp,
      q: () => Ip,
      u: () => lp,
      y: () => dp,
      z: () => Vp
    });
    var Zp = gp(64),
      Tp = gp(4870),
      zp = gp(4344),
      Op = gp(20),
      Dp = gp(6386);
    const ap = 8,
      Bp = "InGameHeaderContainer",
      Ip = "TopRightElements",
      lp = "TopRightAlerts";

    function bp(pp) {
      const [op] = (0, Tp.c)(), [gp, zp] = (0, Zp.useState)(!1);
      return (0, Zp.useLayoutEffect)((() => {
        if (!pp) return;
        const op = document.querySelector(`.${Bp}`),
          gp = document.querySelector(`.${Ip}`),
          Zp = () => {
            const Zp = pp.getBoundingClientRect(),
              Tp = op ? op.getBoundingClientRect().right : 0,
              Op = gp ? gp.getBoundingClientRect().left : window.innerWidth,
              Dp = Zp.left < Tp + ap,
              Bp = Zp.right > Op - ap;
            zp(Dp || Bp)
          };
        Zp();
        const Tp = new ResizeObserver(Zp);
        return Tp.observe(pp), op && Tp.observe(op), gp && Tp.observe(gp), () => {
          Tp.disconnect()
        }
      }), [pp, op]), gp
    }
    const jp = `.InGameUi .${Bp}`,
      qp = [jp, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Cp = `.InGameUi .${Ip}`,
      ip = `${Cp} .${Dp.b}`,
      Up = "cornerPushed",
      rp = 1e3;

    function dp(pp, op, gp) {
      for (const Zp of gp) op.includes(Zp) || pp.observe(Zp);
      for (const Zp of op) gp.includes(Zp) || pp.unobserve(Zp);
      return gp
    }

    function Vp(pp, op) {
      return Sp(pp).some((pp => Rp(pp, op)))
    }

    function vp(pp, op) {
      return Sp(pp).some((pp => {
        var gp;
        return pp.getBoundingClientRect().bottom > op.top && 0 !== (null === (gp = pp.closest(`.${Dp.g}-exit`)) || void 0 === gp ? void 0 : gp.getBoundingClientRect().height) && Rp(pp, op)
      }))
    }

    function Sp(pp) {
      return Array.from(pp.querySelectorAll(`:scope > .${Dp.g} .NotificationToast`))
    }

    function Rp(pp, op) {
      const gp = pp.getBoundingClientRect(),
        Zp = new DOMMatrixReadOnly(getComputedStyle(pp).transform).m41;
      return gp.width > 0 && op.left < gp.right - Zp + ap && op.right > gp.left - Zp - ap
    }
    const Fp = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function Ap(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pp,
        gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Tp = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [Dp, Bp] = (0, Zp.useState)(Fp), Ip = (0, Zp.useRef)(null);
      return (0, Zp.useLayoutEffect)((() => {
        if (!pp) return;
        const Zp = new ResizeObserver((() => {
          Sp()
        }));
        Zp.observe(pp), op && op !== pp && Zp.observe(op);
        let Dp = [],
          bp = null;

        function Up(pp, op, gp) {
          Bp((Zp => Zp.top === pp && Zp.bottom === op && Zp.belowToasts === gp ? Zp : {
            top: pp,
            bottom: op,
            belowToasts: gp
          }))
        }

        function vp(pp) {
          var gp, Zp;
          const Tp = null !== (gp = null === op || void 0 === op || null === (Zp = op.offsetParent) || void 0 === Zp ? void 0 : Zp.getBoundingClientRect().top) && void 0 !== gp ? gp : 0;
          return Math.ceil(pp + ap / 2) - Math.round(Tp)
        }

        function Sp() {
          var op;
          const zp = pp.getBoundingClientRect(),
            Op = Math.ceil(zp.bottom),
            Bp = function() {
              var pp, op;
              const gp = qp.map((pp => document.querySelector(pp))).filter((pp => null !== pp));
              bp = Tp ? document.querySelector(ip) : null;
              const zp = null === (pp = bp) || void 0 === pp ? void 0 : pp.closest(Cp),
                Op = null === (op = bp) || void 0 === op ? void 0 : op.closest(`.${lp}`);
              return Dp = dp(Zp, Dp, bp && zp && Op ? [...gp, bp, zp, Op] : gp), gp
            }(),
            Ip = function(pp) {
              if (!bp) return null;
              const op = bp.getBoundingClientRect();
              return op.height <= 0 ? null : Vp(bp, pp) ? vp(op.bottom) : null
            }(zp),
            rp = Bp.filter((pp => {
              const op = pp.getBoundingClientRect();
              return op.width > 0 && op.height > 0 && zp.left < op.right + ap && zp.right > op.left - ap
            }));
          if (0 === rp.length && !gp) return void Up(null, Op, Ip);
          const Sp = Bp.find((pp => pp.matches(jp)));
          Up(vp(Math.max(null !== (op = null === Sp || void 0 === Sp ? void 0 : Sp.getBoundingClientRect().bottom) && void 0 !== op ? op : 0, ...rp.map((pp => pp.getBoundingClientRect().bottom)))), Op, Ip)
        }
        Ip.current = Sp;
        const Rp = setInterval(Sp, rp);
        Sp(), window.addEventListener("resize", Sp);
        const Fp = (0, Op.f)(zp.f, Sp);
        return () => {
          Ip.current = null, Zp.disconnect(), clearInterval(Rp), window.removeEventListener("resize", Sp), Fp()
        }
      }), [pp, op, gp, Tp]), (0, Zp.useLayoutEffect)((() => {
        var pp;
        null === (pp = Ip.current) || void 0 === pp || pp.call(Ip)
      }), [Dp.top, Dp.belowToasts]), Dp
    }
  },
  65295: (pp, op, gp) => {
    gp.d(op, {
      d: () => ap,
      f: () => Op,
      j: () => Dp,
      m: () => Bp,
      n: () => lp,
      o: () => bp,
      r: () => Ip
    });
    const Zp = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      Tp = [0, 1, 2, 0, 2, 3],
      zp = [4, 5];

    function Op(pp, op, gp, Zp, Tp) {
      for (let Op = 0; Op < 6; Op++) zp.includes(Op) === Tp && jp(pp, op, gp, Zp, Op)
    }

    function Dp(pp, op, gp, Zp) {
      for (let Tp = 0; Tp < 6; Tp++) jp(pp, op, gp, Zp, Tp)
    }

    function ap(pp, op, gp, Zp, Tp) {
      for (let zp = 0; zp < 3; zp++) {
        const [Op, ap] = [(zp + 1) % 3, (zp + 2) % 3];
        for (const Bp of [-1, 1])
          for (const Ip of [-1, 1]) {
            const lp = [gp[0], gp[1], gp[2]];
            lp[Op] += Bp * Zp[Op] / 2, lp[ap] += Ip * Zp[ap] / 2;
            const bp = [Tp, Tp, Tp];
            bp[zp] = Zp[zp] + Tp, Dp(pp, op, lp, bp)
          }
      }
    }

    function Bp(pp, op, gp, zp, Op) {
      for (let Dp = 0; Dp < 6; Dp++)
        for (const ap of [0, 1]) {
          const [Bp, Ip, lp] = [ap + 2, ap + 1, (ap + 3) % 4], bp = pp.length / 3;
          for (const [op, Tp] of [
              [ap, Ip],
              [Bp, Ip],
              [Bp, lp],
              [ap, lp]
            ])
            for (let ap = 0; ap < 3; ap++) {
              const Bp = Zp[3 * (4 * Dp + op) + ap],
                Ip = Zp[3 * (4 * Dp + Tp) + ap];
              pp.push((Bp + (Ip - Bp) * Op) * zp / 2 + gp[ap])
            }
          for (const pp of Tp) op.push(bp + pp)
        }
    }

    function Ip(pp, op, gp) {
      const Zp = [op[0] - pp[0], op[1] - pp[1], op[2] - pp[2]],
        Tp = [(pp[0] + op[0]) / 2, (pp[1] + op[1]) / 2, (pp[2] + op[2]) / 2],
        zp = [];
      for (let Op = 0; Op < 3; Op++) {
        const Dp = (Op + 1) % 3,
          ap = (Op + 2) % 3;
        for (const Bp of [pp[Dp], op[Dp]])
          for (const Ip of [pp[ap], op[ap]]) {
            const pp = [0, 0, 0],
              op = [gp, gp, gp];
            pp[Op] = Tp[Op], op[Op] = Zp[Op] + gp, pp[Dp] = Bp, pp[ap] = Ip, zp.push([pp, op])
          }
      }
      return zp
    }

    function lp(pp, op, gp) {
      const Zp = op[0][0],
        Tp = [],
        zp = [];
      for (const [Op, ap] of op) Dp(Tp, zp, [Op[0] - Zp[0], Op[1] - Zp[1], Op[2] - Zp[2]], ap);
      return pp.createGameMesh({
        positions: Tp,
        indices: zp
      }, gp, Zp)
    }

    function bp(pp, op, gp, Zp) {
      const Tp = [],
        zp = [];
      for (const [Op, ap, Bp, Ip, lp, bp] of op) Dp(Tp, zp, [Ip + .5, lp + .5, bp + .5], [Op, ap, Bp]);
      return pp.createGameMesh({
        positions: Tp,
        indices: zp
      }, gp, Zp)
    }

    function jp(pp, op, gp, zp, Op) {
      let [Dp, ap, Bp] = gp, [Ip, lp, bp] = zp;
      const jp = pp.length / 3;
      for (let Tp = 4 * Op; Tp < 4 * Op + 4; Tp++) pp.push(Zp[3 * Tp] * Ip / 2 + Dp, Zp[3 * Tp + 1] * lp / 2 + ap, Zp[3 * Tp + 2] * bp / 2 + Bp);
      for (const Zp of Tp) op.push(jp + Zp)
    }
  },
  65799: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      default: () => mp
    });
    var Zp = gp(64),
      Tp = gp(4273),
      zp = gp(65803);
    const Op = [1, .62, .05],
      Dp = [.35, .45, .55, .65, .55, .45].map((pp => ({
        size: .85,
        alpha: pp,
        crossed: !1
      })));
    class ap {
      constructor(pp) {
        this.api = pp, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new zp.j(pp)
      }
      yl(pp) {
        this.cells = pp, this.shown = "", 0 === pp.length && this.meshes.dispose()
      }
      afterRender(pp) {
        if (0 === this.cells.length) return;
        this.pulseMs += pp;
        const op = Dp[Math.floor(this.pulseMs / 160) % Dp.length],
          gp = new zp.i,
          Zp = [];
        for (let zp = 0; zp < this.cells.length; zp += 3) {
          const [pp, Tp, Dp] = [this.cells[zp], this.cells[zp + 1], this.cells[zp + 2]];
          this.api.isBlockInLoadedChunk(pp, Tp, Dp) && 0 === this.api.getBlockId(pp, Tp, Dp) && (gp.add(pp, Tp, Dp, Op, op), Zp.push(pp, Tp, Dp))
        }
        const Tp = `${Dp.indexOf(op)}|${Zp.join(",")}`;
        Tp !== this.shown && (this.shown = Tp, this.meshes.show(gp.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var Bp = gp(20),
      Ip = gp(65455);
    const lp = "obQuestCardChanged",
      bp = "obBlockPop",
      jp = "obPhaseParty";
    class qp {
      constructor(pp) {
        this.getOneBlockPos = pp, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(pp) {
        null === this.holdTimeout ? (this.card = pp, Bp.e.Zl(lp, pp, !0), "task" === pp[0] && pp[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const pp = this.pending;
          this.pending = null, null !== pp && this.receiveCard(pp)
        }), 1e3))) : this.pending = pp
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(pp) {
        Bp.e.Zl(bp, pp, !0)
      }
      receiveParty(pp) {
        Bp.e.Zl(jp, pp, !0)
      }
      setPointer(pp) {
        this.pointer = pp
      }
      afterRender(pp) {
        const op = this.pointer;
        if (null === op) return;
        const gp = this.getOneBlockPos(),
          Zp = null === gp ? null : pp.projectWorldPosToViewport([gp[0] + .5, gp[1] + 1.9, gp[2] + .5]),
          Tp = null !== Zp && Zp.x >= 0 && Zp.x <= 100 && Zp.y >= 0 && Zp.y <= 100;
        (0, Ip.d)(op, !Tp), Tp && (0, Ip.c)(op, Math.round(100 * Zp.x) / 100, Math.round(100 * Zp.y) / 100)
      }
    }
    var Cp = gp(2759),
      ip = gp(1946),
      Up = gp(1521),
      rp = gp(1620);
    let dp = 1;

    function Vp() {
      const [pp, op] = (0, Zp.useState)([]), [gp, Tp] = (0, Zp.useState)(null);
      return (0, ip.f)(bp, (() => {
        const pp = {
          id: dp++,
          driftRem: 6 * (Math.random() - .5)
        };
        op((op => [...op.slice(-4), pp])), setTimeout((() => {
          op((op => op.filter((op => op.id !== pp.id))))
        }), 900)
      })), (0, ip.f)(jp, (pp => {
        Tp({
          id: dp++,
          wire: pp
        })
      })), (0, rp.jsxs)(rp.Fragment, {
        children: [(0, rp.jsx)("div", {
          className: "OBBlockPops",
          children: pp.map((pp => (0, rp.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${pp.driftRem}rem`
            },
            children: (0, rp.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, pp.id)))
        }), null !== gp && (0, rp.jsx)(Sp, {
          wire: gp.wire,
          onDone: () => {
            Tp((pp => (null === pp || void 0 === pp ? void 0 : pp.id) === gp.id ? null : pp))
          }
        }, gp.id)]
      })
    }
    const vp = {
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

    function Sp(pp) {
      let {
        wire: op,
        onDone: gp
      } = pp;
      const {
        t: Tp
      } = (0, Up.D)(), [zp, Op, Dp, ap] = op, Bp = Object.hasOwn(vp, zp) ? Tp(vp[zp]) : zp, Ip = (0, Zp.useRef)(gp);
      return Ip.current = gp, (0, Zp.useEffect)((() => {
        const pp = setTimeout((() => {
          Ip.current()
        }), 5200);
        return () => {
          clearTimeout(pp)
        }
      }), []), (0, rp.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, rp.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((pp, op) => (0, rp.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * op % 100 + "%",
              "--ob-confetti-delay": op % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (op % 2 === 0 ? 1 : -1)
            }
          }, op)))
        }), (0, rp.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": Op
          },
          children: [(0, rp.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: Tp("oneblockGame:obPartyUnlocked", {
              phase: Bp
            })
          }), Dp.length > 0 && (0, rp.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, rp.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: Tp("oneblockGame:obPartyNewBlocks")
            }), Dp.map((pp => (0, rp.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, rp.jsx)(Cp.b, {
                itemName: pp,
                amount: 1
              })
            }, pp)))]
          }), ap && (0, rp.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, rp.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, rp.jsx)(Cp.b, {
                itemName: "Chest",
                amount: 1
              })
            }), Tp("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var Rp = gp(1396),
      Fp = gp.n(Rp),
      Ap = gp(38592);
    const yp = {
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

    function sp(pp) {
      let {
        hud: op
      } = pp;
      const gp = (0, ip.h)(lp, op.getCard());
      if ("none" === gp[0] || void 0 === yp[gp[1]]) return null;
      const [, Zp, Tp, zp, Op, Dp, ap, Bp, Ip, bp] = gp;
      return (0, rp.jsxs)(rp.Fragment, {
        children: [(0, rp.jsx)(Jp, {
          task: yp[Zp],
          progress: Tp,
          goal: zp,
          completed: Op,
          mineFirst: Dp,
          pickBlockKey: bp,
          plains: "reach_plains" === Zp ? null : {
            blocksMined: ap,
            plainsAt: Bp
          },
          touch: Ip
        }, Zp), "mine_1" === Zp && 0 === Tp && !Op && (0, rp.jsx)(kp, {
          hud: op
        })]
      })
    }

    function Jp(pp) {
      let {
        task: op,
        progress: gp,
        goal: Tp,
        completed: zp,
        mineFirst: Op,
        pickBlockKey: Dp,
        plains: ap,
        touch: Bp
      } = pp;
      const {
        t: Ip
      } = (0, Up.D)(), [lp, bp] = (0, Zp.useState)(null), jp = (0, Ap.G)(lp);
      let qp = Ip(Bp && op.touchKey ? op.touchKey : op.key);
      return null !== Dp ? qp = Ip("oneblockGame:obPickABlock", {
        key: Dp
      }) : Op > 0 && (qp = Ip("oneblockGame:obMineFirst", {
        count: Op
      })), (0, rp.jsx)("div", {
        className: Fp()("OBQuestCardContainer", {
          Below: jp
        }),
        children: (0, rp.jsxs)("div", {
          ref: bp,
          className: Fp()("OBQuestCard", {
            Completed: zp,
            Short: Op > 0 || null !== Dp
          }),
          role: "status",
          children: [(0, rp.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, rp.jsx)(Cp.b, {
              itemName: op.icon,
              amount: 1
            }), zp && (0, rp.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, rp.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, rp.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: qp
            }), Tp > 1 && (0, rp.jsx)(Lp, {
              className: "OBQuestCardTaskBar",
              progress: gp,
              goal: Tp
            }), null !== ap && ap.blocksMined < ap.plainsAt && (0, rp.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, rp.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: Ip("oneblockGame:obCardPlainsIn", {
                  count: ap.plainsAt - ap.blocksMined
                })
              }), (0, rp.jsx)(Lp, {
                className: "OBQuestCardPlainsBar",
                progress: ap.blocksMined,
                goal: ap.plainsAt,
                hideCount: !0
              })]
            })]
          }), zp && (0, rp.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function Lp(pp) {
      let {
        className: op,
        progress: gp,
        goal: Zp,
        hideCount: Tp = !1
      } = pp;
      const zp = Math.min(gp, Zp);
      return (0, rp.jsxs)("div", {
        className: Fp()("OBQuestCardBar", op),
        children: [(0, rp.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": Zp,
          "aria-valuenow": zp,
          children: (0, rp.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${Zp>0?zp/Zp:0})`
            }
          })
        }), !Tp && (0, rp.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [zp, "/", Zp]
        })]
      })
    }

    function kp(pp) {
      let {
        hud: op
      } = pp;
      return (0, rp.jsx)("div", {
        ref: pp => {
          op.setPointer(pp)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, rp.jsx)("span", {
          className: "OBBlockPointerArrow"
        })
      })
    }
    const Mp = {
      Maverick: "Portal Config",
      "Bling Bling": "Bank",
      Fred: "Farmer",
      Spencer: "Painter's Guild",
      Lorenzo: "Monster Hunter's Guild",
      Gill: "Farmer's Guild",
      Wren: "Travelling Trader"
    };
    const np = 6400;

    function Xp(pp, op) {
      const gp = Math.ceil((pp - 3200) / np);
      if (gp !== Math.ceil((op - 3200) / np) || gp <= 0) return null;
      const Zp = gp * np + 6;
      return [Zp, 10, Zp]
    }
    const mp = function(pp, op, gp, zp) {
      let Op, {
          localPlayerId: Dp
        } = zp,
        Bp = [],
        Ip = null,
        lp = null;
      const bp = new qp((() => {
        const pp = Op.getPositionView(Dp);
        return null === pp ? null : Xp(pp[0], pp[2])
      }));
      return {
        onCreate: pp => {
          Op = pp, Ip = new ap(Op), lp = (0, Tp.Q)((0, Zp.createElement)(Zp.Fragment, null, (0, Zp.createElement)(sp, {
            hud: bp
          }), (0, Zp.createElement)(Vp)))
        },
        onClose: () => {
          var pp, op;
          null === (pp = lp) || void 0 === pp || pp(), bp.dispose(), null === (op = Ip) || void 0 === op || op.dispose(), Ip = null
        },
        onReceivedMessageFromServer: (pp, op) => {
          if ("oneBlockNextBlocks" === pp) Bp = op.blocks.map((pp => Op.blockNameToBlockId(pp)));
          else if ("obQuestCard" === pp) bp.receiveCard(op);
          else if ("obGhostLedge" === pp) {
            var gp;
            null === (gp = Ip) || void 0 === gp || gp.yl(op)
          } else "obBlockPop" === pp ? bp.receivePop(op) : "obPhaseParty" === pp && bp.receiveParty(op)
        },
        onAfterRender: (pp, op) => {
          var gp;
          null === (gp = Ip) || void 0 === gp || gp.afterRender(pp), bp.afterRender(op)
        },
        Ll: () => {
          if (0 === Bp.length) return;
          const pp = Op.getPositionView(Dp),
            op = Xp(pp[0], pp[2]);
          if (!op) return;
          const [gp, Zp, Tp] = op;
          if (Op.isBlockInLoadedChunk(gp, Zp, Tp) && 0 === Op.getBlockId(gp, Zp, Tp)) {
            const pp = Bp.shift();
            Op.setBlockId(gp, Zp, Tp, pp)
          }
        },
        onPlayerAltAction: (pp, op, gp, Zp, Tp, zp) => {
          ! function(pp, op, gp, Zp) {
            if (!gp || "Mesh" !== pp.getEntityType(gp)) return !1;
            const Tp = Mp[pp.getEntityName(gp)];
            !!Tp && pp.openShop(op, Zp, Tp)
          }(Op, pp, zp, !1)
        }
      }
    }
  },
  65803: (pp, op, gp) => {
    gp.d(op, {
      c: () => Dp,
      d: () => ap,
      f: () => Op,
      i: () => Bp,
      j: () => Ip
    });
    var Zp = gp(65810),
      Tp = gp(65295);
    const zp = .35,
      Op = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      Dp = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      ap = [.95, .2, .15];
    class Bp {
      constructor() {
        this.groups = []
      }
      add(pp, op, gp, Tp, zp) {
        let Op = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Zp.e;
        for (const Zp of this.groups)
          if (bp(Zp, Tp, zp)) return Zp.cells.push(pp, op, gp), void Zp.boxes.push(Op);
        this.groups.push({
          rgb: Tp,
          look: zp,
          cells: [pp, op, gp],
          boxes: [Op]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class Ip {
      constructor(pp) {
        this.api = pp, this.shown = []
      }
      show(pp) {
        const op = [];
        for (const gp of pp) {
          const pp = this.shown.findIndex((pp => {
            let {
              group: op
            } = pp;
            return bp(op, gp.rgb, gp.look) && jp(op, gp)
          })); - 1 === pp ? op.push(this.build(gp)) : (op.push(this.shown[pp]), this.shown.splice(pp, 1))
        }
        this.dispose(), this.shown = op
      }
      dispose() {
        for (const {
            meshes: pp
          }
          of this.shown)
          for (const op of pp) this.api.disposeGameMesh(op);
        this.shown = []
      }
      build(pp) {
        const {
          rgb: op,
          look: gp,
          boxes: Zp
        } = pp, Op = [op[0] + (1 - op[0]) * zp, op[1] + (1 - op[1]) * zp, op[2] + (1 - op[2]) * zp], Dp = [this.buildMesh(pp.cells, op, gp.alpha, ((pp, op, Tp, zp) => {
          lp(pp, op, Tp, Zp[zp], gp.size, !1)
        })), this.buildMesh(pp.cells, Op, gp.alpha, ((pp, op, Tp, zp) => {
          lp(pp, op, Tp, Zp[zp], gp.size, !0)
        }))];
        return gp.crossed && Dp.push(this.buildMesh(pp.cells, op, .9, ((pp, op, Zp) => {
          (0, Tp.m)(pp, op, Zp, gp.size + .01, .12)
        }))), {
          group: pp,
          meshes: Dp
        }
      }
      buildMesh(pp, op, gp, Zp) {
        const Tp = [pp[0], pp[1], pp[2]],
          zp = [],
          Op = [];
        for (let Dp = 0; Dp < pp.length; Dp += 3) Zp(zp, Op, [pp[Dp] - Tp[0] + .5, pp[Dp + 1] - Tp[1] + .5, pp[Dp + 2] - Tp[2] + .5], Dp / 3);
        return this.api.createGameMesh({
          positions: zp,
          indices: Op
        }, {
          rgb: [op[0], op[1], op[2]],
          alpha: gp
        }, Tp)
      }
    }

    function lp(pp, op, gp, Zp, zp, Op) {
      for (let Dp = 0; Dp < Zp.length; Dp += 6) {
        const ap = [0, 0, 0],
          Bp = [0, 0, 0];
        for (let pp = 0; pp < 3; pp++) ap[pp] = gp[pp] + ((Zp[Dp + pp] + Zp[Dp + pp + 3]) / 2 - .5) * zp, Bp[pp] = (Zp[Dp + pp + 3] - Zp[Dp + pp]) * zp;
        (0, Tp.f)(pp, op, ap, Bp, Op)
      }
    }

    function bp(pp, op, gp) {
      return pp.rgb[0] === op[0] && pp.rgb[1] === op[1] && pp.rgb[2] === op[2] && pp.look === gp
    }

    function jp(pp, op) {
      if (pp.cells.length !== op.cells.length) return !1;
      for (let gp = 0; gp < pp.cells.length; gp++)
        if (pp.cells[gp] !== op.cells[gp]) return !1;
      return pp.boxes.every(((pp, gp) => pp === op.boxes[gp]))
    }
  },
  65455: (pp, op, gp) => {
    gp.d(op, {
      c: () => Op,
      d: () => zp
    });
    const Zp = new WeakMap;

    function Tp(pp) {
      let op = Zp.get(pp);
      return op || (op = {
        hidden: pp.hidden,
        x: NaN,
        y: NaN
      }, Zp.set(pp, op)), op
    }

    function zp(pp, op) {
      const gp = Tp(pp);
      gp.hidden !== op && (gp.hidden = op, pp.hidden = op)
    }

    function Op(pp, op, gp) {
      const Zp = Tp(pp);
      Zp.x === op && Zp.y === gp || (Zp.x = op, Zp.y = gp, pp.style.translate = `${op}vw ${gp}vh`)
    }
  },
  65810: (pp, op, gp) => {
    gp.d(op, {
      e: () => Op,
      g: () => lp
    });
    var Zp = gp(12357),
      Tp = gp(12386),
      zp = gp(12404);
    const Op = [0, 0, 0, 1, 1, 1],
      Dp = (0, Tp.d)([
        [2, 0, 2, 6, 6, 6]
      ]),
      ap = (0, Tp.d)([
        [3, 0, 3, 5, 5, 5]
      ]),
      Bp = (0, Tp.d)([
        [3, 3, 3, 5, 8, 5]
      ]),
      Ip = [0, 1, 2, 3].map((pp => (0, Tp.d)((0, Tp.l)([
        [3, 2, 0, 5, 7, 3]
      ], pp))));

    function lp(pp) {
      const {
        nC: op,
        model: gp,
        blockModel: Tp,
        meta: lp
      } = Zp.k[pp];
      return void 0 !== op ? op : "CentreCross" === gp ? Dp : null !== Tp && void 0 !== Tp && Tp.startsWith("torch") ? lp.halfblockPlacement === zp.d.side ? Ip[lp.rot - 1] : lp.halfblockPlacement === zp.d.top ? Bp : ap : Op
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);