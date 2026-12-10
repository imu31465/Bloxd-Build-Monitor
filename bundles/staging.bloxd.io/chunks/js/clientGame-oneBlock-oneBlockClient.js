export const id = 28;
export const ids = [28];
export const modules = {
  37595: (rr, Wr, or) => {
    or.d(Wr, {
      A: () => Lr,
      E: () => Sr,
      G: () => ar,
      e: () => Dr,
      h: () => zr,
      k: () => Nr,
      o: () => Ur,
      p: () => Rr,
      q: () => gr,
      r: () => Xr,
      u: () => nr,
      x: () => pr,
      z: () => Kr
    });
    var mr = or(68),
      xr = or(4571),
      Vr = or(4074),
      Zr = or(25),
      dr = or(5974);
    const Rr = 8,
      gr = "InGameHeaderContainer",
      Xr = "TopRightElements",
      nr = "TopRightAlerts";

    function Sr(rr) {
      const [Wr] = (0, xr.e)(), [or, Vr] = (0, mr.useState)(!1);
      return (0, mr.useLayoutEffect)((() => {
        if (!rr) return;
        const Wr = document.querySelector(`.${gr}`),
          or = document.querySelector(`.${Xr}`),
          mr = () => {
            const mr = rr.getBoundingClientRect(),
              xr = Wr ? Wr.getBoundingClientRect().right : 0,
              Zr = or ? or.getBoundingClientRect().left : window.innerWidth,
              dr = mr.left < xr + Rr,
              gr = mr.right > Zr - Rr;
            Vr(dr || gr)
          };
        mr();
        const xr = new ResizeObserver(mr);
        return xr.observe(rr), Wr && xr.observe(Wr), or && xr.observe(or), () => {
          xr.disconnect()
        }
      }), [rr, Wr]), or
    }
    const Er = `.InGameUi .${gr}`,
      Br = [Er, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Nr = `.InGameUi .${Xr}`,
      Ur = `${Nr} .${dr.c}`,
      zr = "cornerPushed",
      Dr = 1e3;

    function pr(rr, Wr, or) {
      for (const mr of or) Wr.includes(mr) || rr.observe(mr);
      for (const mr of Wr) or.includes(mr) || rr.unobserve(mr);
      return or
    }

    function Kr(rr, Wr) {
      return lr(rr).some((rr => Qr(rr, Wr)))
    }

    function Lr(rr, Wr) {
      return lr(rr).some((rr => {
        var or;
        return rr.getBoundingClientRect().bottom > Wr.top && 0 !== (null === (or = rr.closest(`.${dr.h}-exit`)) || void 0 === or ? void 0 : or.getBoundingClientRect().height) && Qr(rr, Wr)
      }))
    }

    function lr(rr) {
      return Array.from(rr.querySelectorAll(`:scope > .${dr.h} .NotificationToast`))
    }

    function Qr(rr, Wr) {
      const or = rr.getBoundingClientRect(),
        mr = new DOMMatrixReadOnly(getComputedStyle(rr).transform).m41;
      return or.width > 0 && Wr.left < or.right - mr + Rr && Wr.right > or.left - mr - Rr
    }
    const Fr = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function ar(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr,
        or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        xr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [dr, gr] = (0, mr.useState)(Fr), Xr = (0, mr.useRef)(null);
      return (0, mr.useLayoutEffect)((() => {
        if (!rr) return;
        const mr = new ResizeObserver((() => {
          lr()
        }));
        mr.observe(rr), Wr && Wr !== rr && mr.observe(Wr);
        let dr = [],
          Sr = null;

        function zr(rr, Wr, or) {
          gr((mr => mr.top === rr && mr.bottom === Wr && mr.belowToasts === or ? mr : {
            top: rr,
            bottom: Wr,
            belowToasts: or
          }))
        }

        function Lr(rr) {
          var or, mr;
          const xr = null !== (or = null === Wr || void 0 === Wr || null === (mr = Wr.offsetParent) || void 0 === mr ? void 0 : mr.getBoundingClientRect().top) && void 0 !== or ? or : 0;
          return Math.ceil(rr + Rr / 2) - Math.round(xr)
        }

        function lr() {
          var Wr;
          const Vr = rr.getBoundingClientRect(),
            Zr = Math.ceil(Vr.bottom),
            gr = function() {
              var rr, Wr;
              const or = Br.map((rr => document.querySelector(rr))).filter((rr => null !== rr));
              Sr = xr ? document.querySelector(Ur) : null;
              const Vr = null === (rr = Sr) || void 0 === rr ? void 0 : rr.closest(Nr),
                Zr = null === (Wr = Sr) || void 0 === Wr ? void 0 : Wr.closest(`.${nr}`);
              return dr = pr(mr, dr, Sr && Vr && Zr ? [...or, Sr, Vr, Zr] : or), or
            }(),
            Xr = function(rr) {
              if (!Sr) return null;
              const Wr = Sr.getBoundingClientRect();
              return Wr.height <= 0 ? null : Kr(Sr, rr) ? Lr(Wr.bottom) : null
            }(Vr),
            Dr = gr.filter((rr => {
              const Wr = rr.getBoundingClientRect();
              return Wr.width > 0 && Wr.height > 0 && Vr.left < Wr.right + Rr && Vr.right > Wr.left - Rr
            }));
          if (0 === Dr.length && !or) return void zr(null, Zr, Xr);
          const lr = gr.find((rr => rr.matches(Er)));
          zr(Lr(Math.max(null !== (Wr = null === lr || void 0 === lr ? void 0 : lr.getBoundingClientRect().bottom) && void 0 !== Wr ? Wr : 0, ...Dr.map((rr => rr.getBoundingClientRect().bottom)))), Zr, Xr)
        }
        Xr.current = lr;
        const Qr = setInterval(lr, Dr);
        lr(), window.addEventListener("resize", lr);
        const Fr = (0, Zr.m)(Vr.c, lr);
        return () => {
          Xr.current = null, mr.disconnect(), clearInterval(Qr), window.removeEventListener("resize", lr), Fr()
        }
      }), [rr, Wr, or, xr]), (0, mr.useLayoutEffect)((() => {
        var rr;
        null === (rr = Xr.current) || void 0 === rr || rr.call(Xr)
      }), [dr.top, dr.belowToasts]), dr
    }
  },
  63902: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Rr,
      d: () => Zr,
      e: () => dr,
      f: () => gr,
      h: () => nr,
      j: () => Sr,
      m: () => Xr
    });
    const mr = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      xr = [0, 1, 2, 0, 2, 3],
      Vr = [4, 5];

    function Zr(rr, Wr, or, mr, xr) {
      for (let Zr = 0; Zr < 6; Zr++) Vr.includes(Zr) === xr && Er(rr, Wr, or, mr, Zr)
    }

    function dr(rr, Wr, or, mr) {
      for (let xr = 0; xr < 6; xr++) Er(rr, Wr, or, mr, xr)
    }

    function Rr(rr, Wr, or, mr, xr) {
      for (let Vr = 0; Vr < 3; Vr++) {
        const [Zr, Rr] = [(Vr + 1) % 3, (Vr + 2) % 3];
        for (const gr of [-1, 1])
          for (const Xr of [-1, 1]) {
            const nr = [or[0], or[1], or[2]];
            nr[Zr] += gr * mr[Zr] / 2, nr[Rr] += Xr * mr[Rr] / 2;
            const Sr = [xr, xr, xr];
            Sr[Vr] = mr[Vr] + xr, dr(rr, Wr, nr, Sr)
          }
      }
    }

    function gr(rr, Wr, or, Vr, Zr) {
      for (let dr = 0; dr < 6; dr++)
        for (const Rr of [0, 1]) {
          const [gr, Xr, nr] = [Rr + 2, Rr + 1, (Rr + 3) % 4], Sr = rr.length / 3;
          for (const [Wr, xr] of [
              [Rr, Xr],
              [gr, Xr],
              [gr, nr],
              [Rr, nr]
            ])
            for (let Rr = 0; Rr < 3; Rr++) {
              const gr = mr[3 * (4 * dr + Wr) + Rr],
                Xr = mr[3 * (4 * dr + xr) + Rr];
              rr.push((gr + (Xr - gr) * Zr) * Vr / 2 + or[Rr])
            }
          for (const rr of xr) Wr.push(Sr + rr)
        }
    }

    function Xr(rr, Wr, or) {
      const mr = [Wr[0] - rr[0], Wr[1] - rr[1], Wr[2] - rr[2]],
        xr = [(rr[0] + Wr[0]) / 2, (rr[1] + Wr[1]) / 2, (rr[2] + Wr[2]) / 2],
        Vr = [];
      for (let Zr = 0; Zr < 3; Zr++) {
        const dr = (Zr + 1) % 3,
          Rr = (Zr + 2) % 3;
        for (const gr of [rr[dr], Wr[dr]])
          for (const Xr of [rr[Rr], Wr[Rr]]) {
            const rr = [0, 0, 0],
              Wr = [or, or, or];
            rr[Zr] = xr[Zr], Wr[Zr] = mr[Zr] + or, rr[dr] = gr, rr[Rr] = Xr, Vr.push([rr, Wr])
          }
      }
      return Vr
    }

    function nr(rr, Wr, or) {
      const mr = Wr[0][0],
        xr = [],
        Vr = [];
      for (const [Zr, Rr] of Wr) dr(xr, Vr, [Zr[0] - mr[0], Zr[1] - mr[1], Zr[2] - mr[2]], Rr);
      return rr.createGameMesh({
        positions: xr,
        indices: Vr
      }, or, mr)
    }

    function Sr(rr, Wr, or, mr) {
      const xr = [],
        Vr = [];
      for (const [Zr, Rr, gr, Xr, nr, Sr] of Wr) dr(xr, Vr, [Xr + .5, nr + .5, Sr + .5], [Zr, Rr, gr]);
      return rr.createGameMesh({
        positions: xr,
        indices: Vr
      }, or, mr)
    }

    function Er(rr, Wr, or, Vr, Zr) {
      let [dr, Rr, gr] = or, [Xr, nr, Sr] = Vr;
      const Er = rr.length / 3;
      for (let xr = 4 * Zr; xr < 4 * Zr + 4; xr++) rr.push(mr[3 * xr] * Xr / 2 + dr, mr[3 * xr + 1] * nr / 2 + Rr, mr[3 * xr + 2] * Sr / 2 + gr);
      for (const mr of xr) Wr.push(Er + mr)
    }
  },
  64431: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      default: () => br
    });
    var mr = or(68),
      xr = or(3976),
      Vr = or(64437);
    const Zr = [1, .62, .05],
      dr = [.35, .45, .55, .65, .55, .45].map((rr => ({
        size: .85,
        alpha: rr,
        crossed: !1
      })));
    class Rr {
      constructor(rr) {
        this.api = rr, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new Vr.l(rr)
      }
      Tn(rr) {
        this.cells = rr, this.shown = "", 0 === rr.length && this.meshes.dispose()
      }
      afterRender(rr) {
        if (0 === this.cells.length) return;
        this.pulseMs += rr;
        const Wr = dr[Math.floor(this.pulseMs / 160) % dr.length],
          or = new Vr.k,
          mr = [];
        for (let Vr = 0; Vr < this.cells.length; Vr += 3) {
          const [rr, xr, dr] = [this.cells[Vr], this.cells[Vr + 1], this.cells[Vr + 2]];
          this.api.isBlockInLoadedChunk(rr, xr, dr) && 0 === this.api.getBlockId(rr, xr, dr) && (or.add(rr, xr, dr, Zr, Wr), mr.push(rr, xr, dr))
        }
        const xr = `${dr.indexOf(Wr)}|${mr.join(",")}`;
        xr !== this.shown && (this.shown = xr, this.meshes.show(or.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var gr = or(25),
      Xr = or(64064);
    const nr = "obQuestCardChanged",
      Sr = "obBlockPop",
      Er = "obPhaseParty";
    class Br {
      constructor(rr) {
        this.getOneBlockPos = rr, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(rr) {
        null === this.holdTimeout ? (this.card = rr, gr.l.Un(nr, rr, !0), "task" === rr[0] && rr[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const rr = this.pending;
          this.pending = null, null !== rr && this.receiveCard(rr)
        }), 1e3))) : this.pending = rr
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(rr) {
        gr.l.Un(Sr, rr, !0)
      }
      receiveParty(rr) {
        gr.l.Un(Er, rr, !0)
      }
      setPointer(rr) {
        this.pointer = rr
      }
      afterRender(rr) {
        const Wr = this.pointer;
        if (null === Wr) return;
        const or = this.getOneBlockPos(),
          mr = null === or ? null : rr.projectWorldPosToViewport([or[0] + .5, or[1] + 1.9, or[2] + .5]),
          xr = null !== mr && mr.x >= 0 && mr.x <= 100 && mr.y >= 0 && mr.y <= 100;
        (0, Xr.h)(Wr, !xr), xr && (0, Xr.d)(Wr, Math.round(100 * mr.x) / 100, Math.round(100 * mr.y) / 100)
      }
    }
    var Nr = or(2439),
      Ur = or(1725),
      zr = or(1329),
      Dr = or(1425);
    let pr = 1;

    function Kr() {
      const [rr, Wr] = (0, mr.useState)([]), [or, xr] = (0, mr.useState)(null);
      return (0, Ur.e)(Sr, (() => {
        const rr = {
          id: pr++,
          driftRem: 6 * (Math.random() - .5)
        };
        Wr((Wr => [...Wr.slice(-4), rr])), setTimeout((() => {
          Wr((Wr => Wr.filter((Wr => Wr.id !== rr.id))))
        }), 900)
      })), (0, Ur.e)(Er, (rr => {
        xr({
          id: pr++,
          wire: rr
        })
      })), (0, Dr.jsxs)(Dr.Fragment, {
        children: [(0, Dr.jsx)("div", {
          className: "OBBlockPops",
          children: rr.map((rr => (0, Dr.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${rr.driftRem}rem`
            },
            children: (0, Dr.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, rr.id)))
        }), null !== or && (0, Dr.jsx)(lr, {
          wire: or.wire,
          onDone: () => {
            xr((rr => (null === rr || void 0 === rr ? void 0 : rr.id) === or.id ? null : rr))
          }
        }, or.id)]
      })
    }
    const Lr = {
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

    function lr(rr) {
      let {
        wire: Wr,
        onDone: or
      } = rr;
      const {
        t: xr
      } = (0, zr.v)(), [Vr, Zr, dr, Rr] = Wr, gr = Object.hasOwn(Lr, Vr) ? xr(Lr[Vr]) : Vr, Xr = (0, mr.useRef)(or);
      return Xr.current = or, (0, mr.useEffect)((() => {
        const rr = setTimeout((() => {
          Xr.current()
        }), 5200);
        return () => {
          clearTimeout(rr)
        }
      }), []), (0, Dr.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, Dr.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((rr, Wr) => (0, Dr.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * Wr % 100 + "%",
              "--ob-confetti-delay": Wr % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (Wr % 2 === 0 ? 1 : -1)
            }
          }, Wr)))
        }), (0, Dr.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": Zr
          },
          children: [(0, Dr.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: xr("oneblockGame:obPartyUnlocked", {
              phase: gr
            })
          }), dr.length > 0 && (0, Dr.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, Dr.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: xr("oneblockGame:obPartyNewBlocks")
            }), dr.map((rr => (0, Dr.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, Dr.jsx)(Nr.b, {
                itemName: rr,
                amount: 1
              })
            }, rr)))]
          }), Rr && (0, Dr.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, Dr.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, Dr.jsx)(Nr.b, {
                itemName: "Chest",
                amount: 1
              })
            }), xr("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var Qr = or(1247),
      Fr = or.n(Qr),
      ar = or(37595);
    const Cr = {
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

    function Ar(rr) {
      let {
        hud: Wr
      } = rr;
      const or = (0, Ur.i)(nr, Wr.getCard());
      if ("none" === or[0] || void 0 === Cr[or[1]]) return null;
      const [, mr, xr, Vr, Zr, dr, Rr, gr, Xr, Sr] = or;
      return (0, Dr.jsxs)(Dr.Fragment, {
        children: [(0, Dr.jsx)(fr, {
          task: Cr[mr],
          progress: xr,
          goal: Vr,
          completed: Zr,
          mineFirst: dr,
          pickBlockKey: Sr,
          plains: "reach_plains" === mr ? null : {
            blocksMined: Rr,
            plainsAt: gr
          },
          touch: Xr
        }, mr), "mine_1" === mr && 0 === xr && !Zr && (0, Dr.jsx)(Or, {
          hud: Wr
        })]
      })
    }

    function fr(rr) {
      let {
        task: Wr,
        progress: or,
        goal: xr,
        completed: Vr,
        mineFirst: Zr,
        pickBlockKey: dr,
        plains: Rr,
        touch: gr
      } = rr;
      const {
        t: Xr
      } = (0, zr.v)(), [nr, Sr] = (0, mr.useState)(null), Er = (0, ar.E)(nr);
      let Br = Xr(gr && Wr.touchKey ? Wr.touchKey : Wr.key);
      return null !== dr ? Br = Xr("oneblockGame:obPickABlock", {
        key: dr
      }) : Zr > 0 && (Br = Xr("oneblockGame:obMineFirst", {
        count: Zr
      })), (0, Dr.jsx)("div", {
        className: Fr()("OBQuestCardContainer", {
          Below: Er
        }),
        children: (0, Dr.jsxs)("div", {
          ref: Sr,
          className: Fr()("OBQuestCard", {
            Completed: Vr,
            Short: Zr > 0 || null !== dr
          }),
          role: "status",
          children: [(0, Dr.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, Dr.jsx)(Nr.b, {
              itemName: Wr.icon,
              amount: 1
            }), Vr && (0, Dr.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, Dr.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, Dr.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: Br
            }), xr > 1 && (0, Dr.jsx)(wr, {
              className: "OBQuestCardTaskBar",
              progress: or,
              goal: xr
            }), null !== Rr && Rr.blocksMined < Rr.plainsAt && (0, Dr.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, Dr.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: Xr("oneblockGame:obCardPlainsIn", {
                  count: Rr.plainsAt - Rr.blocksMined
                })
              }), (0, Dr.jsx)(wr, {
                className: "OBQuestCardPlainsBar",
                progress: Rr.blocksMined,
                goal: Rr.plainsAt,
                hideCount: !0
              })]
            })]
          }), Vr && (0, Dr.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function wr(rr) {
      let {
        className: Wr,
        progress: or,
        goal: mr,
        hideCount: xr = !1
      } = rr;
      const Vr = Math.min(or, mr);
      return (0, Dr.jsxs)("div", {
        className: Fr()("OBQuestCardBar", Wr),
        children: [(0, Dr.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": mr,
          "aria-valuenow": Vr,
          children: (0, Dr.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${mr>0?Vr/mr:0})`
            }
          })
        }), !xr && (0, Dr.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [Vr, "/", mr]
        })]
      })
    }

    function Or(rr) {
      let {
        hud: Wr
      } = rr;
      return (0, Dr.jsx)("div", {
        ref: rr => {
          Wr.setPointer(rr)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, Dr.jsx)("span", {
          className: "OBBlockPointerArrow"
        })
      })
    }
    const kr = {
      Maverick: "Portal Config",
      "Bling Bling": "Bank",
      Fred: "Farmer",
      Spencer: "Painter's Guild",
      Lorenzo: "Monster Hunter's Guild",
      Gill: "Farmer's Guild",
      Wren: "Travelling Trader"
    };
    const hr = 6400;

    function cr(rr, Wr) {
      const or = Math.ceil((rr - 3200) / hr);
      if (or !== Math.ceil((Wr - 3200) / hr) || or <= 0) return null;
      const mr = or * hr + 6;
      return [mr, 10, mr]
    }
    const br = function(rr, Wr, or, Vr) {
      let Zr, {
          localPlayerId: dr
        } = Vr,
        gr = [],
        Xr = null,
        nr = null;
      const Sr = new Br((() => {
        const rr = Zr.getPositionView(dr);
        return null === rr ? null : cr(rr[0], rr[2])
      }));
      return {
        onCreate: rr => {
          Zr = rr, Xr = new Rr(Zr), nr = (0, xr.P)((0, mr.createElement)(mr.Fragment, null, (0, mr.createElement)(Ar, {
            hud: Sr
          }), (0, mr.createElement)(Kr)))
        },
        onClose: () => {
          var rr, Wr;
          null === (rr = nr) || void 0 === rr || rr(), Sr.dispose(), null === (Wr = Xr) || void 0 === Wr || Wr.dispose(), Xr = null
        },
        onReceivedMessageFromServer: (rr, Wr) => {
          if ("oneBlockNextBlocks" === rr) gr = Wr.blocks.map((rr => Zr.blockNameToBlockId(rr)));
          else if ("obQuestCard" === rr) Sr.receiveCard(Wr);
          else if ("obGhostLedge" === rr) {
            var or;
            null === (or = Xr) || void 0 === or || or.Tn(Wr)
          } else "obBlockPop" === rr ? Sr.receivePop(Wr) : "obPhaseParty" === rr && Sr.receiveParty(Wr)
        },
        onAfterRender: (rr, Wr) => {
          var or;
          null === (or = Xr) || void 0 === or || or.afterRender(rr), Sr.afterRender(Wr)
        },
        yn: () => {
          if (0 === gr.length) return;
          const rr = Zr.getPositionView(dr),
            Wr = cr(rr[0], rr[2]);
          if (!Wr) return;
          const [or, mr, xr] = Wr;
          if (Zr.isBlockInLoadedChunk(or, mr, xr) && 0 === Zr.getBlockId(or, mr, xr)) {
            const rr = gr.shift();
            Zr.setBlockId(or, mr, xr, rr)
          }
        },
        onPlayerAltAction: (rr, Wr, or, mr, xr, Vr) => {
          ! function(rr, Wr, or, mr) {
            if (!or || "Mesh" !== rr.getEntityType(or)) return !1;
            const xr = kr[rr.getEntityName(or)];
            !!xr && rr.openShop(Wr, mr, xr)
          }(Zr, rr, Vr, !1)
        }
      }
    }
  },
  64437: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => dr,
      e: () => Rr,
      h: () => Zr,
      k: () => gr,
      l: () => Xr
    });
    var mr = or(64441),
      xr = or(63902);
    const Vr = .35,
      Zr = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      dr = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      Rr = [.95, .2, .15];
    class gr {
      constructor() {
        this.groups = []
      }
      add(rr, Wr, or, xr, Vr) {
        let Zr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : mr.e;
        for (const mr of this.groups)
          if (Sr(mr, xr, Vr)) return mr.cells.push(rr, Wr, or), void mr.boxes.push(Zr);
        this.groups.push({
          rgb: xr,
          look: Vr,
          cells: [rr, Wr, or],
          boxes: [Zr]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class Xr {
      constructor(rr) {
        this.api = rr, this.shown = []
      }
      show(rr) {
        const Wr = [];
        for (const or of rr) {
          const rr = this.shown.findIndex((rr => {
            let {
              group: Wr
            } = rr;
            return Sr(Wr, or.rgb, or.look) && Er(Wr, or)
          })); - 1 === rr ? Wr.push(this.build(or)) : (Wr.push(this.shown[rr]), this.shown.splice(rr, 1))
        }
        this.dispose(), this.shown = Wr
      }
      dispose() {
        for (const {
            meshes: rr
          }
          of this.shown)
          for (const Wr of rr) this.api.disposeGameMesh(Wr);
        this.shown = []
      }
      build(rr) {
        const {
          rgb: Wr,
          look: or,
          boxes: mr
        } = rr, Zr = [Wr[0] + (1 - Wr[0]) * Vr, Wr[1] + (1 - Wr[1]) * Vr, Wr[2] + (1 - Wr[2]) * Vr], dr = [this.buildMesh(rr.cells, Wr, or.alpha, ((rr, Wr, xr, Vr) => {
          nr(rr, Wr, xr, mr[Vr], or.size, !1)
        })), this.buildMesh(rr.cells, Zr, or.alpha, ((rr, Wr, xr, Vr) => {
          nr(rr, Wr, xr, mr[Vr], or.size, !0)
        }))];
        return or.crossed && dr.push(this.buildMesh(rr.cells, Wr, .9, ((rr, Wr, mr) => {
          (0, xr.f)(rr, Wr, mr, or.size + .01, .12)
        }))), {
          group: rr,
          meshes: dr
        }
      }
      buildMesh(rr, Wr, or, mr) {
        const xr = [rr[0], rr[1], rr[2]],
          Vr = [],
          Zr = [];
        for (let dr = 0; dr < rr.length; dr += 3) mr(Vr, Zr, [rr[dr] - xr[0] + .5, rr[dr + 1] - xr[1] + .5, rr[dr + 2] - xr[2] + .5], dr / 3);
        return this.api.createGameMesh({
          positions: Vr,
          indices: Zr
        }, {
          rgb: [Wr[0], Wr[1], Wr[2]],
          alpha: or
        }, xr)
      }
    }

    function nr(rr, Wr, or, mr, Vr, Zr) {
      for (let dr = 0; dr < mr.length; dr += 6) {
        const Rr = [0, 0, 0],
          gr = [0, 0, 0];
        for (let rr = 0; rr < 3; rr++) Rr[rr] = or[rr] + ((mr[dr + rr] + mr[dr + rr + 3]) / 2 - .5) * Vr, gr[rr] = (mr[dr + rr + 3] - mr[dr + rr]) * Vr;
        (0, xr.d)(rr, Wr, Rr, gr, Zr)
      }
    }

    function Sr(rr, Wr, or) {
      return rr.rgb[0] === Wr[0] && rr.rgb[1] === Wr[1] && rr.rgb[2] === Wr[2] && rr.look === or
    }

    function Er(rr, Wr) {
      if (rr.cells.length !== Wr.cells.length) return !1;
      for (let or = 0; or < rr.cells.length; or++)
        if (rr.cells[or] !== Wr.cells[or]) return !1;
      return rr.boxes.every(((rr, or) => rr === Wr.boxes[or]))
    }
  },
  64064: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Zr,
      h: () => Vr
    });
    const mr = new WeakMap;

    function xr(rr) {
      let Wr = mr.get(rr);
      return Wr || (Wr = {
        hidden: rr.hidden,
        x: NaN,
        y: NaN
      }, mr.set(rr, Wr)), Wr
    }

    function Vr(rr, Wr) {
      const or = xr(rr);
      or.hidden !== Wr && (or.hidden = Wr, rr.hidden = Wr)
    }

    function Zr(rr, Wr, or) {
      const mr = xr(rr);
      mr.x === Wr && mr.y === or || (mr.x = Wr, mr.y = or, rr.style.translate = `${Wr}vw ${or}vh`)
    }
  },
  64441: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Zr,
      i: () => nr
    });
    var mr = or(11845),
      xr = or(11871),
      Vr = or(11896);
    const Zr = [0, 0, 0, 1, 1, 1],
      dr = (0, xr.d)([
        [2, 0, 2, 6, 6, 6]
      ]),
      Rr = (0, xr.d)([
        [3, 0, 3, 5, 5, 5]
      ]),
      gr = (0, xr.d)([
        [3, 3, 3, 5, 8, 5]
      ]),
      Xr = [0, 1, 2, 3].map((rr => (0, xr.d)((0, xr.i)([
        [3, 2, 0, 5, 7, 3]
      ], rr))));

    function nr(rr) {
      const {
        dU: Wr,
        model: or,
        blockModel: xr,
        meta: nr
      } = mr.g[rr];
      return void 0 !== Wr ? Wr : "CentreCross" === or ? dr : null !== xr && void 0 !== xr && xr.startsWith("torch") ? nr.halfblockPlacement === Vr.b.side ? Xr[nr.rot - 1] : nr.halfblockPlacement === Vr.b.top ? gr : Rr : Zr
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);