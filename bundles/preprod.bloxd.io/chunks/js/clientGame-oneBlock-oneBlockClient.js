export const id = 27;
export const ids = [27];
export const modules = {
  37009: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => fb,
      h: () => mb,
      i: () => Ab,
      k: () => Fb,
      l: () => wb,
      m: () => lb
    });
    var Yb = Qb(73),
      Vb = Qb(4409),
      Hb = Qb(3961),
      Sb = Qb(30),
      rb = Qb(5724);
    const fb = 8,
      mb = "InGameHeaderContainer",
      Ab = "TopRightElements",
      Fb = "TopRightAlerts";

    function wb(bb) {
      const [Lb] = (0, Vb.e)(), [Qb, Hb] = (0, Yb.useState)(!1);
      return (0, Yb.useLayoutEffect)((() => {
        if (!bb) return;
        const Lb = document.querySelector(`.${mb}`),
          Qb = document.querySelector(`.${Ab}`),
          Yb = () => {
            const Yb = bb.getBoundingClientRect(),
              Vb = Lb ? Lb.getBoundingClientRect().right : 0,
              Sb = Qb ? Qb.getBoundingClientRect().left : window.innerWidth,
              rb = Yb.left < Vb + fb,
              mb = Yb.right > Sb - fb;
            Hb(rb || mb)
          };
        Yb();
        const Vb = new ResizeObserver(Yb);
        return Vb.observe(bb), Lb && Vb.observe(Lb), Qb && Vb.observe(Qb), () => {
          Vb.disconnect()
        }
      }), [bb, Lb]), Qb
    }
    const Xb = `.InGameUi .${mb}`,
      Gb = [Xb, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Tb = `.InGameUi .${Ab}`,
      kb = `${Tb} .${rb.e}`,
      ib = 1e3,
      ab = {
        top: null,
        bottom: null,
        belowToasts: null
      };

    function lb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bb,
        Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Vb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [rb, mb] = (0, Yb.useState)(ab), Ab = (0, Yb.useRef)(null);
      return (0, Yb.useLayoutEffect)((() => {
        if (!bb) return;
        const Yb = new ResizeObserver((() => {
          Nb()
        }));
        Yb.observe(bb), Lb && Lb !== bb && Yb.observe(Lb);
        let rb = [],
          wb = null;

        function ab(bb, Lb, Qb) {
          mb((Yb => Yb.top === bb && Yb.bottom === Lb && Yb.belowToasts === Qb ? Yb : {
            top: bb,
            bottom: Lb,
            belowToasts: Qb
          }))
        }

        function lb(bb) {
          var Qb, Yb;
          const Vb = null !== (Qb = null === Lb || void 0 === Lb || null === (Yb = Lb.offsetParent) || void 0 === Yb ? void 0 : Yb.getBoundingClientRect().top) && void 0 !== Qb ? Qb : 0;
          return Math.ceil(bb + fb / 2) - Math.round(Vb)
        }

        function Nb() {
          var Lb;
          const Hb = bb.getBoundingClientRect(),
            Sb = Math.ceil(Hb.bottom),
            mb = function() {
              var bb, Lb;
              const Qb = Gb.map((bb => document.querySelector(bb))).filter((bb => null !== bb));
              wb = Vb ? document.querySelector(kb) : null;
              const Hb = null === (bb = wb) || void 0 === bb ? void 0 : bb.closest(Tb),
                Sb = null === (Lb = wb) || void 0 === Lb ? void 0 : Lb.closest(`.${Fb}`),
                fb = wb && Hb && Sb ? [...Qb, wb, Hb, Sb] : Qb;
              for (const Vb of fb) rb.includes(Vb) || Yb.observe(Vb);
              for (const Vb of rb) fb.includes(Vb) || Yb.unobserve(Vb);
              return rb = fb, Qb
            }(),
            Ab = function(bb) {
              if (!wb) return null;
              const Lb = wb.getBoundingClientRect();
              return Lb.height <= 0 ? null : Array.from(wb.querySelectorAll(".NotificationToast")).some((Lb => {
                const Qb = Lb.getBoundingClientRect();
                return Qb.width > 0 && bb.left < Qb.right + fb && bb.right > Qb.left - fb
              })) ? lb(Lb.bottom) : null
            }(Hb),
            ib = mb.filter((bb => {
              const Lb = bb.getBoundingClientRect();
              return Lb.width > 0 && Lb.height > 0 && Hb.left < Lb.right + fb && Hb.right > Lb.left - fb
            }));
          if (0 === ib.length && !Qb) return void ab(null, Sb, Ab);
          const Nb = mb.find((bb => bb.matches(Xb)));
          ab(lb(Math.max(null !== (Lb = null === Nb || void 0 === Nb ? void 0 : Nb.getBoundingClientRect().bottom) && void 0 !== Lb ? Lb : 0, ...ib.map((bb => bb.getBoundingClientRect().bottom)))), Sb, Ab)
        }
        Ab.current = Nb;
        const sb = setInterval(Nb, ib);
        Nb(), window.addEventListener("resize", Nb);
        const xb = (0, Sb.j)(Hb.f, Nb);
        return () => {
          Ab.current = null, Yb.disconnect(), clearInterval(sb), window.removeEventListener("resize", Nb), xb()
        }
      }), [bb, Lb, Qb, Vb]), (0, Yb.useLayoutEffect)((() => {
        var bb;
        null === (bb = Ab.current) || void 0 === bb || bb.call(Ab)
      }), [rb.top, rb.belowToasts]), rb
    }
  },
  42140: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => fb,
      f: () => Sb,
      h: () => rb,
      j: () => mb,
      n: () => Fb,
      p: () => wb,
      r: () => Ab
    });
    const Yb = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      Vb = [0, 1, 2, 0, 2, 3],
      Hb = [4, 5];

    function Sb(bb, Lb, Qb, Yb, Vb) {
      for (let Sb = 0; Sb < 6; Sb++) Hb.includes(Sb) === Vb && Xb(bb, Lb, Qb, Yb, Sb)
    }

    function rb(bb, Lb, Qb, Yb) {
      for (let Vb = 0; Vb < 6; Vb++) Xb(bb, Lb, Qb, Yb, Vb)
    }

    function fb(bb, Lb, Qb, Yb, Vb) {
      for (let Hb = 0; Hb < 3; Hb++) {
        const [Sb, fb] = [(Hb + 1) % 3, (Hb + 2) % 3];
        for (const mb of [-1, 1])
          for (const Ab of [-1, 1]) {
            const Fb = [Qb[0], Qb[1], Qb[2]];
            Fb[Sb] += mb * Yb[Sb] / 2, Fb[fb] += Ab * Yb[fb] / 2;
            const wb = [Vb, Vb, Vb];
            wb[Hb] = Yb[Hb] + Vb, rb(bb, Lb, Fb, wb)
          }
      }
    }

    function mb(bb, Lb, Qb, Hb, Sb) {
      for (let rb = 0; rb < 6; rb++)
        for (const fb of [0, 1]) {
          const [mb, Ab, Fb] = [fb + 2, fb + 1, (fb + 3) % 4], wb = bb.length / 3;
          for (const [Lb, Vb] of [
              [fb, Ab],
              [mb, Ab],
              [mb, Fb],
              [fb, Fb]
            ])
            for (let fb = 0; fb < 3; fb++) {
              const mb = Yb[3 * (4 * rb + Lb) + fb],
                Ab = Yb[3 * (4 * rb + Vb) + fb];
              bb.push((mb + (Ab - mb) * Sb) * Hb / 2 + Qb[fb])
            }
          for (const bb of Vb) Lb.push(wb + bb)
        }
    }

    function Ab(bb, Lb, Qb) {
      const Yb = [Lb[0] - bb[0], Lb[1] - bb[1], Lb[2] - bb[2]],
        Vb = [(bb[0] + Lb[0]) / 2, (bb[1] + Lb[1]) / 2, (bb[2] + Lb[2]) / 2],
        Hb = [];
      for (let Sb = 0; Sb < 3; Sb++) {
        const rb = (Sb + 1) % 3,
          fb = (Sb + 2) % 3;
        for (const mb of [bb[rb], Lb[rb]])
          for (const Ab of [bb[fb], Lb[fb]]) {
            const bb = [0, 0, 0],
              Lb = [Qb, Qb, Qb];
            bb[Sb] = Vb[Sb], Lb[Sb] = Yb[Sb] + Qb, bb[rb] = mb, bb[fb] = Ab, Hb.push([bb, Lb])
          }
      }
      return Hb
    }

    function Fb(bb, Lb, Qb) {
      const Yb = Lb[0][0],
        Vb = [],
        Hb = [];
      for (const [Sb, fb] of Lb) rb(Vb, Hb, [Sb[0] - Yb[0], Sb[1] - Yb[1], Sb[2] - Yb[2]], fb);
      return bb.createGameMesh({
        positions: Vb,
        indices: Hb
      }, Qb, Yb)
    }

    function wb(bb, Lb, Qb, Yb) {
      const Vb = [],
        Hb = [];
      for (const [Sb, fb, mb, Ab, Fb, wb] of Lb) rb(Vb, Hb, [Ab + .5, Fb + .5, wb + .5], [Sb, fb, mb]);
      return bb.createGameMesh({
        positions: Vb,
        indices: Hb
      }, Qb, Yb)
    }

    function Xb(bb, Lb, Qb, Hb, Sb) {
      let [rb, fb, mb] = Qb, [Ab, Fb, wb] = Hb;
      const Xb = bb.length / 3;
      for (let Vb = 4 * Sb; Vb < 4 * Sb + 4; Vb++) bb.push(Yb[3 * Vb] * Ab / 2 + rb, Yb[3 * Vb + 1] * Fb / 2 + fb, Yb[3 * Vb + 2] * wb / 2 + mb);
      for (const Yb of Vb) Lb.push(Xb + Yb)
    }
  },
  43332: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      default: () => Eb
    });
    var Yb = Qb(73),
      Vb = Qb(3852),
      Hb = Qb(43341);
    const Sb = [1, .62, .05],
      rb = [.35, .45, .55, .65, .55, .45].map((bb => ({
        size: .85,
        alpha: bb,
        crossed: !1
      })));
    class fb {
      constructor(bb) {
        this.api = bb, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new Hb.o(bb)
      }
      JF(bb) {
        this.cells = bb, this.shown = "", 0 === bb.length && this.meshes.dispose()
      }
      afterRender(bb) {
        if (0 === this.cells.length) return;
        this.pulseMs += bb;
        const Lb = rb[Math.floor(this.pulseMs / 160) % rb.length],
          Qb = new Hb.m,
          Yb = [];
        for (let Hb = 0; Hb < this.cells.length; Hb += 3) {
          const [bb, Vb, rb] = [this.cells[Hb], this.cells[Hb + 1], this.cells[Hb + 2]];
          this.api.isBlockInLoadedChunk(bb, Vb, rb) && 0 === this.api.getBlockId(bb, Vb, rb) && (Qb.add(bb, Vb, rb, Sb, Lb), Yb.push(bb, Vb, rb))
        }
        const Vb = `${rb.indexOf(Lb)}|${Yb.join(",")}`;
        Vb !== this.shown && (this.shown = Vb, this.meshes.show(Qb.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var mb = Qb(30),
      Ab = Qb(42103);
    const Fb = "obQuestCardChanged",
      wb = "obBlockPop",
      Xb = "obPhaseParty";
    class Gb {
      constructor(bb) {
        this.getOneBlockPos = bb, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(bb) {
        null === this.holdTimeout ? (this.card = bb, mb.i.YF(Fb, bb, !0), "task" === bb[0] && bb[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const bb = this.pending;
          this.pending = null, null !== bb && this.receiveCard(bb)
        }), 1e3))) : this.pending = bb
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(bb) {
        mb.i.YF(wb, bb, !0)
      }
      receiveParty(bb) {
        mb.i.YF(Xb, bb, !0)
      }
      setPointer(bb) {
        this.pointer = bb
      }
      afterRender(bb) {
        const Lb = this.pointer;
        if (null === Lb) return;
        const Qb = this.getOneBlockPos(),
          Yb = null === Qb ? null : bb.projectWorldPosToViewport([Qb[0] + .5, Qb[1] + 1.9, Qb[2] + .5]),
          Vb = null !== Yb && Yb.x >= 0 && Yb.x <= 100 && Yb.y >= 0 && Yb.y <= 100;
        (0, Ab.h)(Lb, !Vb), Vb && (0, Ab.d)(Lb, Math.round(100 * Yb.x) / 100, Math.round(100 * Yb.y) / 100)
      }
    }
    var Tb = Qb(2556),
      kb = Qb(1804),
      ib = Qb(1477),
      ab = Qb(1569);
    let lb = 1;

    function Nb() {
      const [bb, Lb] = (0, Yb.useState)([]), [Qb, Vb] = (0, Yb.useState)(null);
      return (0, kb.d)(wb, (() => {
        const bb = {
          id: lb++,
          driftRem: 6 * (Math.random() - .5)
        };
        Lb((Lb => [...Lb.slice(-4), bb])), setTimeout((() => {
          Lb((Lb => Lb.filter((Lb => Lb.id !== bb.id))))
        }), 900)
      })), (0, kb.d)(Xb, (bb => {
        Vb({
          id: lb++,
          wire: bb
        })
      })), (0, ab.jsxs)(ab.Fragment, {
        children: [(0, ab.jsx)("div", {
          className: "OBBlockPops",
          children: bb.map((bb => (0, ab.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${bb.driftRem}rem`
            },
            children: (0, ab.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, bb.id)))
        }), null !== Qb && (0, ab.jsx)(xb, {
          wire: Qb.wire,
          onDone: () => {
            Vb((bb => (null === bb || void 0 === bb ? void 0 : bb.id) === Qb.id ? null : bb))
          }
        }, Qb.id)]
      })
    }
    const sb = {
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

    function xb(bb) {
      let {
        wire: Lb,
        onDone: Qb
      } = bb;
      const {
        t: Vb
      } = (0, ib.F)(), [Hb, Sb, rb, fb] = Lb, mb = Object.hasOwn(sb, Hb) ? Vb(sb[Hb]) : Hb, Ab = (0, Yb.useRef)(Qb);
      return Ab.current = Qb, (0, Yb.useEffect)((() => {
        const bb = setTimeout((() => {
          Ab.current()
        }), 5200);
        return () => {
          clearTimeout(bb)
        }
      }), []), (0, ab.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, ab.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((bb, Lb) => (0, ab.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * Lb % 100 + "%",
              "--ob-confetti-delay": Lb % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (Lb % 2 === 0 ? 1 : -1)
            }
          }, Lb)))
        }), (0, ab.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": Sb
          },
          children: [(0, ab.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: Vb("oneblockGame:obPartyUnlocked", {
              phase: mb
            })
          }), rb.length > 0 && (0, ab.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, ab.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: Vb("oneblockGame:obPartyNewBlocks")
            }), rb.map((bb => (0, ab.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, ab.jsx)(Tb.c, {
                itemName: bb,
                amount: 1
              })
            }, bb)))]
          }), fb && (0, ab.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, ab.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, ab.jsx)(Tb.c, {
                itemName: "Chest",
                amount: 1
              })
            }), Vb("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var zb = Qb(1385),
      Pb = Qb.n(zb),
      gb = Qb(37009);
    const Jb = {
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

    function eb(bb) {
      let {
        hud: Lb
      } = bb;
      const Qb = (0, kb.h)(Fb, Lb.getCard());
      if ("none" === Qb[0] || void 0 === Jb[Qb[1]]) return null;
      const [, Yb, Vb, Hb, Sb, rb, fb, mb, Ab, wb] = Qb;
      return (0, ab.jsxs)(ab.Fragment, {
        children: [(0, ab.jsx)(Kb, {
          task: Jb[Yb],
          progress: Vb,
          goal: Hb,
          completed: Sb,
          mineFirst: rb,
          pickBlockKey: wb,
          plains: "reach_plains" === Yb ? null : {
            blocksMined: fb,
            plainsAt: mb
          },
          touch: Ab
        }, Yb), "mine_1" === Yb && 0 === Vb && !Sb && (0, ab.jsx)(Mb, {
          hud: Lb
        })]
      })
    }

    function Kb(bb) {
      let {
        task: Lb,
        progress: Qb,
        goal: Vb,
        completed: Hb,
        mineFirst: Sb,
        pickBlockKey: rb,
        plains: fb,
        touch: mb
      } = bb;
      const {
        t: Ab
      } = (0, ib.F)(), [Fb, wb] = (0, Yb.useState)(null), Xb = (0, gb.l)(Fb);
      let Gb = Ab(mb && Lb.touchKey ? Lb.touchKey : Lb.key);
      return null !== rb ? Gb = Ab("oneblockGame:obPickABlock", {
        key: rb
      }) : Sb > 0 && (Gb = Ab("oneblockGame:obMineFirst", {
        count: Sb
      })), (0, ab.jsx)("div", {
        className: Pb()("OBQuestCardContainer", {
          Below: Xb
        }),
        children: (0, ab.jsxs)("div", {
          ref: wb,
          className: Pb()("OBQuestCard", {
            Completed: Hb,
            Short: Sb > 0 || null !== rb
          }),
          role: "status",
          children: [(0, ab.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, ab.jsx)(Tb.c, {
              itemName: Lb.icon,
              amount: 1
            }), Hb && (0, ab.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, ab.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, ab.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: Gb
            }), Vb > 1 && (0, ab.jsx)(pb, {
              className: "OBQuestCardTaskBar",
              progress: Qb,
              goal: Vb
            }), null !== fb && fb.blocksMined < fb.plainsAt && (0, ab.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, ab.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: Ab("oneblockGame:obCardPlainsIn", {
                  count: fb.plainsAt - fb.blocksMined
                })
              }), (0, ab.jsx)(pb, {
                className: "OBQuestCardPlainsBar",
                progress: fb.blocksMined,
                goal: fb.plainsAt,
                hideCount: !0
              })]
            })]
          }), Hb && (0, ab.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function pb(bb) {
      let {
        className: Lb,
        progress: Qb,
        goal: Yb,
        hideCount: Vb = !1
      } = bb;
      const Hb = Math.min(Qb, Yb);
      return (0, ab.jsxs)("div", {
        className: Pb()("OBQuestCardBar", Lb),
        children: [(0, ab.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": Yb,
          "aria-valuenow": Hb,
          children: (0, ab.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${Yb>0?Hb/Yb:0})`
            }
          })
        }), !Vb && (0, ab.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [Hb, "/", Yb]
        })]
      })
    }

    function Mb(bb) {
      let {
        hud: Lb
      } = bb;
      return (0, ab.jsx)("div", {
        ref: bb => {
          Lb.setPointer(bb)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, ab.jsx)("span", {
          className: "OBBlockPointerArrow"
        })
      })
    }
    const ob = {
      Maverick: "Portal Config",
      "Bling Bling": "Bank",
      Fred: "Farmer",
      Spencer: "Painter's Guild",
      Lorenzo: "Monster Hunter's Guild",
      Gill: "Farmer's Guild",
      Wren: "Travelling Trader"
    };
    const jb = 6400;

    function Ib(bb, Lb) {
      const Qb = Math.ceil((bb - 3200) / jb);
      if (Qb !== Math.ceil((Lb - 3200) / jb) || Qb <= 0) return null;
      const Yb = Qb * jb + 6;
      return [Yb, 10, Yb]
    }
    const Eb = function(bb, Lb, Qb, Hb) {
      let Sb, {
          localPlayerId: rb
        } = Hb,
        mb = [],
        Ab = null,
        Fb = null;
      const wb = new Gb((() => {
        const bb = Sb.getPositionView(rb);
        return null === bb ? null : Ib(bb[0], bb[2])
      }));
      return {
        onCreate: bb => {
          Sb = bb, Ab = new fb(Sb), Fb = (0, Vb.J)((0, Yb.createElement)(Yb.Fragment, null, (0, Yb.createElement)(eb, {
            hud: wb
          }), (0, Yb.createElement)(Nb)))
        },
        onClose: () => {
          var bb, Lb;
          null === (bb = Fb) || void 0 === bb || bb(), wb.dispose(), null === (Lb = Ab) || void 0 === Lb || Lb.dispose(), Ab = null
        },
        onReceivedMessageFromServer: (bb, Lb) => {
          if ("oneBlockNextBlocks" === bb) mb = Lb.blocks.map((bb => Sb.blockNameToBlockId(bb)));
          else if ("obQuestCard" === bb) wb.receiveCard(Lb);
          else if ("obGhostLedge" === bb) {
            var Qb;
            null === (Qb = Ab) || void 0 === Qb || Qb.JF(Lb)
          } else "obBlockPop" === bb ? wb.receivePop(Lb) : "obPhaseParty" === bb && wb.receiveParty(Lb)
        },
        onAfterRender: (bb, Lb) => {
          var Qb;
          null === (Qb = Ab) || void 0 === Qb || Qb.afterRender(bb), wb.afterRender(Lb)
        },
        pF: () => {
          if (0 === mb.length) return;
          const bb = Sb.getPositionView(rb),
            Lb = Ib(bb[0], bb[2]);
          if (!Lb) return;
          const [Qb, Yb, Vb] = Lb;
          if (Sb.isBlockInLoadedChunk(Qb, Yb, Vb) && 0 === Sb.getBlockId(Qb, Yb, Vb)) {
            const bb = mb.shift();
            Sb.setBlockId(Qb, Yb, Vb, bb)
          }
        },
        onPlayerAltAction: (bb, Lb, Qb, Yb, Vb, Hb) => {
          ! function(bb, Lb, Qb, Yb) {
            if (!Qb || "Mesh" !== bb.getEntityType(Qb)) return !1;
            const Vb = ob[bb.getEntityName(Qb)];
            !!Vb && bb.openShop(Lb, Yb, Vb)
          }(Sb, bb, Hb, !1)
        }
      }
    }
  },
  43341: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => rb,
      h: () => fb,
      j: () => Sb,
      m: () => mb,
      o: () => Ab
    });
    var Yb = Qb(43349),
      Vb = Qb(42140);
    const Hb = .35,
      Sb = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      rb = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      fb = [.95, .2, .15];
    class mb {
      constructor() {
        this.groups = []
      }
      add(bb, Lb, Qb, Vb, Hb) {
        let Sb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Yb.e;
        for (const Yb of this.groups)
          if (wb(Yb, Vb, Hb)) return Yb.cells.push(bb, Lb, Qb), void Yb.boxes.push(Sb);
        this.groups.push({
          rgb: Vb,
          look: Hb,
          cells: [bb, Lb, Qb],
          boxes: [Sb]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class Ab {
      constructor(bb) {
        this.api = bb, this.shown = []
      }
      show(bb) {
        const Lb = [];
        for (const Qb of bb) {
          const bb = this.shown.findIndex((bb => {
            let {
              group: Lb
            } = bb;
            return wb(Lb, Qb.rgb, Qb.look) && Xb(Lb, Qb)
          })); - 1 === bb ? Lb.push(this.build(Qb)) : (Lb.push(this.shown[bb]), this.shown.splice(bb, 1))
        }
        this.dispose(), this.shown = Lb
      }
      dispose() {
        for (const {
            meshes: bb
          }
          of this.shown)
          for (const Lb of bb) this.api.disposeGameMesh(Lb);
        this.shown = []
      }
      build(bb) {
        const {
          rgb: Lb,
          look: Qb,
          boxes: Yb
        } = bb, Sb = [Lb[0] + (1 - Lb[0]) * Hb, Lb[1] + (1 - Lb[1]) * Hb, Lb[2] + (1 - Lb[2]) * Hb], rb = [this.buildMesh(bb.cells, Lb, Qb.alpha, ((bb, Lb, Vb, Hb) => {
          Fb(bb, Lb, Vb, Yb[Hb], Qb.size, !1)
        })), this.buildMesh(bb.cells, Sb, Qb.alpha, ((bb, Lb, Vb, Hb) => {
          Fb(bb, Lb, Vb, Yb[Hb], Qb.size, !0)
        }))];
        return Qb.crossed && rb.push(this.buildMesh(bb.cells, Lb, .9, ((bb, Lb, Yb) => {
          (0, Vb.j)(bb, Lb, Yb, Qb.size + .01, .12)
        }))), {
          group: bb,
          meshes: rb
        }
      }
      buildMesh(bb, Lb, Qb, Yb) {
        const Vb = [bb[0], bb[1], bb[2]],
          Hb = [],
          Sb = [];
        for (let rb = 0; rb < bb.length; rb += 3) Yb(Hb, Sb, [bb[rb] - Vb[0] + .5, bb[rb + 1] - Vb[1] + .5, bb[rb + 2] - Vb[2] + .5], rb / 3);
        return this.api.createGameMesh({
          positions: Hb,
          indices: Sb
        }, {
          rgb: [Lb[0], Lb[1], Lb[2]],
          alpha: Qb
        }, Vb)
      }
    }

    function Fb(bb, Lb, Qb, Yb, Hb, Sb) {
      for (let rb = 0; rb < Yb.length; rb += 6) {
        const fb = [0, 0, 0],
          mb = [0, 0, 0];
        for (let bb = 0; bb < 3; bb++) fb[bb] = Qb[bb] + ((Yb[rb + bb] + Yb[rb + bb + 3]) / 2 - .5) * Hb, mb[bb] = (Yb[rb + bb + 3] - Yb[rb + bb]) * Hb;
        (0, Vb.f)(bb, Lb, fb, mb, Sb)
      }
    }

    function wb(bb, Lb, Qb) {
      return bb.rgb[0] === Lb[0] && bb.rgb[1] === Lb[1] && bb.rgb[2] === Lb[2] && bb.look === Qb
    }

    function Xb(bb, Lb) {
      if (bb.cells.length !== Lb.cells.length) return !1;
      for (let Qb = 0; Qb < bb.cells.length; Qb++)
        if (bb.cells[Qb] !== Lb.cells[Qb]) return !1;
      return bb.boxes.every(((bb, Qb) => bb === Lb.boxes[Qb]))
    }
  },
  42103: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Sb,
      h: () => Hb
    });
    const Yb = new WeakMap;

    function Vb(bb) {
      let Lb = Yb.get(bb);
      return Lb || (Lb = {
        hidden: bb.hidden,
        x: NaN,
        y: NaN
      }, Yb.set(bb, Lb)), Lb
    }

    function Hb(bb, Lb) {
      const Qb = Vb(bb);
      Qb.hidden !== Lb && (Qb.hidden = Lb, bb.hidden = Lb)
    }

    function Sb(bb, Lb, Qb) {
      const Yb = Vb(bb);
      Yb.x === Lb && Yb.y === Qb || (Yb.x = Lb, Yb.y = Qb, bb.style.translate = `${Lb}vw ${Qb}vh`)
    }
  },
  43349: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Sb,
      i: () => Fb
    });
    var Yb = Qb(11506),
      Vb = Qb(11523),
      Hb = Qb(11533);
    const Sb = [0, 0, 0, 1, 1, 1],
      rb = (0, Vb.e)([
        [2, 0, 2, 6, 6, 6]
      ]),
      fb = (0, Vb.e)([
        [3, 0, 3, 5, 5, 5]
      ]),
      mb = (0, Vb.e)([
        [3, 3, 3, 5, 8, 5]
      ]),
      Ab = [0, 1, 2, 3].map((bb => (0, Vb.e)((0, Vb.n)([
        [3, 2, 0, 5, 7, 3]
      ], bb))));

    function Fb(bb) {
      const {
        Ak: Lb,
        model: Qb,
        blockModel: Vb,
        meta: Fb
      } = Yb.f[bb];
      return void 0 !== Lb ? Lb : "CentreCross" === Qb ? rb : null !== Vb && void 0 !== Vb && Vb.startsWith("torch") ? Fb.halfblockPlacement === Hb.c.side ? Ab[Fb.rot - 1] : Fb.halfblockPlacement === Hb.c.top ? mb : fb : Sb
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);