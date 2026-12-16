export const id = 28;
export const ids = [28];
export const modules = {
  42038: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      A: () => Hw,
      b: () => Ww,
      d: () => gw,
      h: () => Ew,
      i: () => Zw,
      j: () => ow,
      l: () => Lw,
      o: () => Kw,
      p: () => tw,
      s: () => nw,
      t: () => sw,
      x: () => aw,
      y: () => ew
    });
    var Fw = Uw(76),
      Dw = Uw(5033),
      uw = Uw(4447),
      jw = Uw(25),
      pw = Uw(6600);
    const ow = 8,
      Lw = "InGameHeaderContainer",
      Kw = "TopRightElements",
      tw = "TopRightAlerts";

    function ew(ww) {
      const [Pw] = (0, Dw.d)(), [Uw, uw] = (0, Fw.useState)(!1);
      return (0, Fw.useLayoutEffect)((() => {
        if (!ww) return;
        const Pw = document.querySelector(`.${Lw}`),
          Uw = document.querySelector(`.${Kw}`),
          Fw = () => {
            const Fw = ww.getBoundingClientRect(),
              Dw = Pw ? Pw.getBoundingClientRect().right : 0,
              jw = Uw ? Uw.getBoundingClientRect().left : window.innerWidth,
              pw = Fw.left < Dw + ow,
              Lw = Fw.right > jw - ow;
            uw(pw || Lw)
          };
        Fw();
        const Dw = new ResizeObserver(Fw);
        return Dw.observe(ww), Pw && Dw.observe(Pw), Uw && Dw.observe(Uw), () => {
          Dw.disconnect()
        }
      }), [ww, Pw]), Uw
    }
    const Qw = `.InGameUi .${Lw}`,
      hw = [Qw, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Ew = `.InGameUi .${Kw}`,
      Zw = `${Ew} .${pw.e}`,
      gw = "cornerPushed",
      Ww = 1e3;

    function nw(ww, Pw, Uw) {
      for (const Fw of Uw) Pw.includes(Fw) || ww.observe(Fw);
      for (const Fw of Pw) Uw.includes(Fw) || ww.unobserve(Fw);
      return Uw
    }

    function sw(ww, Pw) {
      return Aw(ww).some((ww => lw(ww, Pw)))
    }

    function aw(ww, Pw) {
      return Aw(ww).some((ww => {
        var Uw;
        return ww.getBoundingClientRect().bottom > Pw.top && 0 !== (null === (Uw = ww.closest(`.${pw.k}-exit`)) || void 0 === Uw ? void 0 : Uw.getBoundingClientRect().height) && lw(ww, Pw)
      }))
    }

    function Aw(ww) {
      return Array.from(ww.querySelectorAll(`:scope > .${pw.k} .NotificationToast`))
    }

    function lw(ww, Pw) {
      const Uw = ww.getBoundingClientRect(),
        Fw = new DOMMatrixReadOnly(getComputedStyle(ww).transform).m41;
      return Uw.width > 0 && Pw.left < Uw.right - Fw + ow && Pw.right > Uw.left - Fw - ow
    }
    const dw = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function Hw(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ww,
        Uw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Dw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [pw, Lw] = (0, Fw.useState)(dw), Kw = (0, Fw.useRef)(null);
      return (0, Fw.useLayoutEffect)((() => {
        if (!ww) return;
        const Fw = new ResizeObserver((() => {
          Aw()
        }));
        Fw.observe(ww), Pw && Pw !== ww && Fw.observe(Pw);
        let pw = [],
          ew = null;

        function gw(ww, Pw, Uw) {
          Lw((Fw => Fw.top === ww && Fw.bottom === Pw && Fw.belowToasts === Uw ? Fw : {
            top: ww,
            bottom: Pw,
            belowToasts: Uw
          }))
        }

        function aw(ww) {
          var Uw, Fw;
          const Dw = null !== (Uw = null === Pw || void 0 === Pw || null === (Fw = Pw.offsetParent) || void 0 === Fw ? void 0 : Fw.getBoundingClientRect().top) && void 0 !== Uw ? Uw : 0;
          return Math.ceil(ww + ow / 2) - Math.round(Dw)
        }

        function Aw() {
          var Pw;
          const uw = ww.getBoundingClientRect(),
            jw = Math.ceil(uw.bottom),
            Lw = function() {
              var ww, Pw;
              const Uw = hw.map((ww => document.querySelector(ww))).filter((ww => null !== ww));
              ew = Dw ? document.querySelector(Zw) : null;
              const uw = null === (ww = ew) || void 0 === ww ? void 0 : ww.closest(Ew),
                jw = null === (Pw = ew) || void 0 === Pw ? void 0 : Pw.closest(`.${tw}`);
              return pw = nw(Fw, pw, ew && uw && jw ? [...Uw, ew, uw, jw] : Uw), Uw
            }(),
            Kw = function(ww) {
              if (!ew) return null;
              const Pw = ew.getBoundingClientRect();
              return Pw.height <= 0 ? null : sw(ew, ww) ? aw(Pw.bottom) : null
            }(uw),
            Ww = Lw.filter((ww => {
              const Pw = ww.getBoundingClientRect();
              return Pw.width > 0 && Pw.height > 0 && uw.left < Pw.right + ow && uw.right > Pw.left - ow
            }));
          if (0 === Ww.length && !Uw) return void gw(null, jw, Kw);
          const Aw = Lw.find((ww => ww.matches(Qw)));
          gw(aw(Math.max(null !== (Pw = null === Aw || void 0 === Aw ? void 0 : Aw.getBoundingClientRect().bottom) && void 0 !== Pw ? Pw : 0, ...Ww.map((ww => ww.getBoundingClientRect().bottom)))), jw, Kw)
        }
        Kw.current = Aw;
        const lw = setInterval(Aw, Ww);
        Aw(), window.addEventListener("resize", Aw);
        const dw = (0, jw.o)(uw.f, Aw);
        return () => {
          Kw.current = null, Fw.disconnect(), clearInterval(lw), window.removeEventListener("resize", Aw), dw()
        }
      }), [ww, Pw, Uw, Dw]), (0, Fw.useLayoutEffect)((() => {
        var ww;
        null === (ww = Kw.current) || void 0 === ww || ww.call(Kw)
      }), [pw.top, pw.belowToasts]), pw
    }
  },
  66223: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => ow,
      e: () => jw,
      i: () => pw,
      j: () => Lw,
      n: () => tw,
      q: () => ew,
      r: () => Kw
    });
    const Fw = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      Dw = [0, 1, 2, 0, 2, 3],
      uw = [4, 5];

    function jw(ww, Pw, Uw, Fw, Dw) {
      for (let jw = 0; jw < 6; jw++) uw.includes(jw) === Dw && Qw(ww, Pw, Uw, Fw, jw)
    }

    function pw(ww, Pw, Uw, Fw) {
      for (let Dw = 0; Dw < 6; Dw++) Qw(ww, Pw, Uw, Fw, Dw)
    }

    function ow(ww, Pw, Uw, Fw, Dw) {
      for (let uw = 0; uw < 3; uw++) {
        const [jw, ow] = [(uw + 1) % 3, (uw + 2) % 3];
        for (const Lw of [-1, 1])
          for (const Kw of [-1, 1]) {
            const tw = [Uw[0], Uw[1], Uw[2]];
            tw[jw] += Lw * Fw[jw] / 2, tw[ow] += Kw * Fw[ow] / 2;
            const ew = [Dw, Dw, Dw];
            ew[uw] = Fw[uw] + Dw, pw(ww, Pw, tw, ew)
          }
      }
    }

    function Lw(ww, Pw, Uw, uw, jw) {
      for (let pw = 0; pw < 6; pw++)
        for (const ow of [0, 1]) {
          const [Lw, Kw, tw] = [ow + 2, ow + 1, (ow + 3) % 4], ew = ww.length / 3;
          for (const [Pw, Dw] of [
              [ow, Kw],
              [Lw, Kw],
              [Lw, tw],
              [ow, tw]
            ])
            for (let ow = 0; ow < 3; ow++) {
              const Lw = Fw[3 * (4 * pw + Pw) + ow],
                Kw = Fw[3 * (4 * pw + Dw) + ow];
              ww.push((Lw + (Kw - Lw) * jw) * uw / 2 + Uw[ow])
            }
          for (const ww of Dw) Pw.push(ew + ww)
        }
    }

    function Kw(ww, Pw, Uw) {
      const Fw = [Pw[0] - ww[0], Pw[1] - ww[1], Pw[2] - ww[2]],
        Dw = [(ww[0] + Pw[0]) / 2, (ww[1] + Pw[1]) / 2, (ww[2] + Pw[2]) / 2],
        uw = [];
      for (let jw = 0; jw < 3; jw++) {
        const pw = (jw + 1) % 3,
          ow = (jw + 2) % 3;
        for (const Lw of [ww[pw], Pw[pw]])
          for (const Kw of [ww[ow], Pw[ow]]) {
            const ww = [0, 0, 0],
              Pw = [Uw, Uw, Uw];
            ww[jw] = Dw[jw], Pw[jw] = Fw[jw] + Uw, ww[pw] = Lw, ww[ow] = Kw, uw.push([ww, Pw])
          }
      }
      return uw
    }

    function tw(ww, Pw, Uw) {
      const Fw = Pw[0][0],
        Dw = [],
        uw = [];
      for (const [jw, ow] of Pw) pw(Dw, uw, [jw[0] - Fw[0], jw[1] - Fw[1], jw[2] - Fw[2]], ow);
      return ww.createGameMesh({
        positions: Dw,
        indices: uw
      }, Uw, Fw)
    }

    function ew(ww, Pw, Uw, Fw) {
      const Dw = [],
        uw = [];
      for (const [jw, ow, Lw, Kw, tw, ew] of Pw) pw(Dw, uw, [Kw + .5, tw + .5, ew + .5], [jw, ow, Lw]);
      return ww.createGameMesh({
        positions: Dw,
        indices: uw
      }, Uw, Fw)
    }

    function Qw(ww, Pw, Uw, uw, jw) {
      let [pw, ow, Lw] = Uw, [Kw, tw, ew] = uw;
      const Qw = ww.length / 3;
      for (let Dw = 4 * jw; Dw < 4 * jw + 4; Dw++) ww.push(Fw[3 * Dw] * Kw / 2 + pw, Fw[3 * Dw + 1] * tw / 2 + ow, Fw[3 * Dw + 2] * ew / 2 + Lw);
      for (const Fw of Dw) Pw.push(Qw + Fw)
    }
  },
  66773: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      default: () => iw
    });
    var Fw = Uw(76),
      Dw = Uw(4349),
      uw = Uw(66775);
    const jw = [1, .62, .05],
      pw = [.35, .45, .55, .65, .55, .45].map((ww => ({
        size: .85,
        alpha: ww,
        crossed: !1
      })));
    class ow {
      constructor(ww) {
        this.api = ww, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new uw.m(ww)
      }
      Gt(ww) {
        this.cells = ww, this.shown = "", 0 === ww.length && this.meshes.dispose()
      }
      afterRender(ww) {
        if (0 === this.cells.length) return;
        this.pulseMs += ww;
        const Pw = pw[Math.floor(this.pulseMs / 160) % pw.length],
          Uw = new uw.k,
          Fw = [];
        for (let uw = 0; uw < this.cells.length; uw += 3) {
          const [ww, Dw, pw] = [this.cells[uw], this.cells[uw + 1], this.cells[uw + 2]];
          this.api.isBlockInLoadedChunk(ww, Dw, pw) && 0 === this.api.getBlockId(ww, Dw, pw) && (Uw.add(ww, Dw, pw, jw, Pw), Fw.push(ww, Dw, pw))
        }
        const Dw = `${pw.indexOf(Pw)}|${Fw.join(",")}`;
        Dw !== this.shown && (this.shown = Dw, this.meshes.show(Uw.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var Lw = Uw(25),
      Kw = Uw(66406);
    const tw = "obQuestCardChanged",
      ew = "obBlockPop",
      Qw = "obPhaseParty";
    class hw {
      constructor(ww) {
        this.getOneBlockPos = ww, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(ww) {
        null === this.holdTimeout ? (this.card = ww, Lw.l.Kt(tw, ww, !0), "task" === ww[0] && ww[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const ww = this.pending;
          this.pending = null, null !== ww && this.receiveCard(ww)
        }), 1e3))) : this.pending = ww
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(ww) {
        Lw.l.Kt(ew, ww, !0)
      }
      receiveParty(ww) {
        Lw.l.Kt(Qw, ww, !0)
      }
      setPointer(ww) {
        this.pointer = ww
      }
      afterRender(ww) {
        const Pw = this.pointer;
        if (null === Pw) return;
        const Uw = this.getOneBlockPos(),
          Fw = null === Uw ? null : ww.projectWorldPosToViewport([Uw[0] + .5, Uw[1] + 1.9, Uw[2] + .5]),
          Dw = null !== Fw && Fw.x >= 0 && Fw.x <= 100 && Fw.y >= 0 && Fw.y <= 100;
        (0, Kw.f)(Pw, !Dw), Dw && (0, Kw.e)(Pw, Math.round(100 * Fw.x) / 100, Math.round(100 * Fw.y) / 100)
      }
    }
    var Ew = Uw(2780),
      Zw = Uw(1938),
      gw = Uw(1527),
      Ww = Uw(1428);
    let nw = 1;

    function sw() {
      const [ww, Pw] = (0, Fw.useState)([]), [Uw, Dw] = (0, Fw.useState)(null);
      return (0, Zw.i)(ew, (() => {
        const ww = {
          id: nw++,
          driftRem: 6 * (Math.random() - .5)
        };
        Pw((Pw => [...Pw.slice(-4), ww])), setTimeout((() => {
          Pw((Pw => Pw.filter((Pw => Pw.id !== ww.id))))
        }), 900)
      })), (0, Zw.i)(Qw, (ww => {
        Dw({
          id: nw++,
          wire: ww
        })
      })), (0, Ww.jsxs)(Ww.Fragment, {
        children: [(0, Ww.jsx)("div", {
          className: "OBBlockPops",
          children: ww.map((ww => (0, Ww.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${ww.driftRem}rem`
            },
            children: (0, Ww.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, ww.id)))
        }), null !== Uw && (0, Ww.jsx)(Aw, {
          wire: Uw.wire,
          onDone: () => {
            Dw((ww => (null === ww || void 0 === ww ? void 0 : ww.id) === Uw.id ? null : ww))
          }
        }, Uw.id)]
      })
    }
    const aw = {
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

    function Aw(ww) {
      let {
        wire: Pw,
        onDone: Uw
      } = ww;
      const {
        t: Dw
      } = (0, gw.F)(), [uw, jw, pw, ow] = Pw, Lw = Object.hasOwn(aw, uw) ? Dw(aw[uw]) : uw, Kw = (0, Fw.useRef)(Uw);
      return Kw.current = Uw, (0, Fw.useEffect)((() => {
        const ww = setTimeout((() => {
          Kw.current()
        }), 5200);
        return () => {
          clearTimeout(ww)
        }
      }), []), (0, Ww.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, Ww.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((ww, Pw) => (0, Ww.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * Pw % 100 + "%",
              "--ob-confetti-delay": Pw % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (Pw % 2 === 0 ? 1 : -1)
            }
          }, Pw)))
        }), (0, Ww.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": jw
          },
          children: [(0, Ww.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: Dw("oneblockGame:obPartyUnlocked", {
              phase: Lw
            })
          }), pw.length > 0 && (0, Ww.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, Ww.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: Dw("oneblockGame:obPartyNewBlocks")
            }), pw.map((ww => (0, Ww.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, Ww.jsx)(Ew.e, {
                itemName: ww,
                amount: 1
              })
            }, ww)))]
          }), ow && (0, Ww.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, Ww.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, Ww.jsx)(Ew.e, {
                itemName: "Chest",
                amount: 1
              })
            }), Dw("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var lw = Uw(1390),
      dw = Uw.n(lw),
      Hw = Uw(42038);
    const qw = {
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

    function Mw(ww) {
      let {
        hud: Pw
      } = ww;
      const Uw = (0, Zw.m)(tw, Pw.getCard());
      if ("none" === Uw[0] || void 0 === qw[Uw[1]]) return null;
      const [, Fw, Dw, uw, jw, pw, ow, Lw, Kw, ew] = Uw;
      return (0, Ww.jsxs)(Ww.Fragment, {
        children: [(0, Ww.jsx)(mw, {
          task: qw[Fw],
          progress: Dw,
          goal: uw,
          completed: jw,
          mineFirst: pw,
          pickBlockKey: ew,
          plains: "reach_plains" === Fw ? null : {
            blocksMined: ow,
            plainsAt: Lw
          },
          touch: Kw
        }, Fw), "mine_1" === Fw && 0 === Dw && !jw && (0, Ww.jsx)(Bw, {
          hud: Pw
        })]
      })
    }

    function mw(ww) {
      let {
        task: Pw,
        progress: Uw,
        goal: Dw,
        completed: uw,
        mineFirst: jw,
        pickBlockKey: pw,
        plains: ow,
        touch: Lw
      } = ww;
      const {
        t: Kw
      } = (0, gw.F)(), [tw, ew] = (0, Fw.useState)(null), Qw = (0, Hw.y)(tw);
      let hw = Kw(Lw && Pw.touchKey ? Pw.touchKey : Pw.key);
      return null !== pw ? hw = Kw("oneblockGame:obPickABlock", {
        key: pw
      }) : jw > 0 && (hw = Kw("oneblockGame:obMineFirst", {
        count: jw
      })), (0, Ww.jsx)("div", {
        className: dw()("OBQuestCardContainer", {
          Below: Qw
        }),
        children: (0, Ww.jsxs)("div", {
          ref: ew,
          className: dw()("OBQuestCard", {
            Completed: uw,
            Short: jw > 0 || null !== pw
          }),
          role: "status",
          children: [(0, Ww.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, Ww.jsx)(Ew.e, {
              itemName: Pw.icon,
              amount: 1
            }), uw && (0, Ww.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, Ww.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, Ww.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: hw
            }), Dw > 1 && (0, Ww.jsx)(fw, {
              className: "OBQuestCardTaskBar",
              progress: Uw,
              goal: Dw
            }), null !== ow && ow.blocksMined < ow.plainsAt && (0, Ww.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, Ww.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: Kw("oneblockGame:obCardPlainsIn", {
                  count: ow.plainsAt - ow.blocksMined
                })
              }), (0, Ww.jsx)(fw, {
                className: "OBQuestCardPlainsBar",
                progress: ow.blocksMined,
                goal: ow.plainsAt,
                hideCount: !0
              })]
            })]
          }), uw && (0, Ww.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function fw(ww) {
      let {
        className: Pw,
        progress: Uw,
        goal: Fw,
        hideCount: Dw = !1
      } = ww;
      const uw = Math.min(Uw, Fw);
      return (0, Ww.jsxs)("div", {
        className: dw()("OBQuestCardBar", Pw),
        children: [(0, Ww.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": Fw,
          "aria-valuenow": uw,
          children: (0, Ww.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${Fw>0?uw/Fw:0})`
            }
          })
        }), !Dw && (0, Ww.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [uw, "/", Fw]
        })]
      })
    }

    function Bw(ww) {
      let {
        hud: Pw
      } = ww;
      return (0, Ww.jsx)("div", {
        ref: ww => {
          Pw.setPointer(ww)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, Ww.jsx)("span", {
          className: "OBBlockPointerArrow"
        })
      })
    }
    const zw = {
      Maverick: "Portal Config",
      "Bling Bling": "Bank",
      Fred: "Farmer",
      Spencer: "Painter's Guild",
      Lorenzo: "Monster Hunter's Guild",
      Gill: "Farmer's Guild",
      Wren: "Travelling Trader"
    };
    const Yw = 6400;

    function Sw(ww, Pw) {
      const Uw = Math.ceil((ww - 3200) / Yw);
      if (Uw !== Math.ceil((Pw - 3200) / Yw) || Uw <= 0) return null;
      const Fw = Uw * Yw + 6;
      return [Fw, 10, Fw]
    }
    const iw = function(ww, Pw, Uw, uw) {
      let jw, {
          localPlayerId: pw
        } = uw,
        Lw = [],
        Kw = null,
        tw = null;
      const ew = new hw((() => {
        const ww = jw.getPositionView(pw);
        return null === ww ? null : Sw(ww[0], ww[2])
      }));
      return {
        onCreate: ww => {
          jw = ww, Kw = new ow(jw), tw = (0, Dw.W)((0, Fw.createElement)(Fw.Fragment, null, (0, Fw.createElement)(Mw, {
            hud: ew
          }), (0, Fw.createElement)(sw)))
        },
        onClose: () => {
          var ww, Pw;
          null === (ww = tw) || void 0 === ww || ww(), ew.dispose(), null === (Pw = Kw) || void 0 === Pw || Pw.dispose(), Kw = null
        },
        onReceivedMessageFromServer: (ww, Pw) => {
          if ("oneBlockNextBlocks" === ww) Lw = Pw.blocks.map((ww => jw.blockNameToBlockId(ww)));
          else if ("obQuestCard" === ww) ew.receiveCard(Pw);
          else if ("obGhostLedge" === ww) {
            var Uw;
            null === (Uw = Kw) || void 0 === Uw || Uw.Gt(Pw)
          } else "obBlockPop" === ww ? ew.receivePop(Pw) : "obPhaseParty" === ww && ew.receiveParty(Pw)
        },
        onAfterRender: (ww, Pw) => {
          var Uw;
          null === (Uw = Kw) || void 0 === Uw || Uw.afterRender(ww), ew.afterRender(Pw)
        },
        yt: () => {
          if (0 === Lw.length) return;
          const ww = jw.getPositionView(pw),
            Pw = Sw(ww[0], ww[2]);
          if (!Pw) return;
          const [Uw, Fw, Dw] = Pw;
          if (jw.isBlockInLoadedChunk(Uw, Fw, Dw) && 0 === jw.getBlockId(Uw, Fw, Dw)) {
            const ww = Lw.shift();
            jw.setBlockId(Uw, Fw, Dw, ww)
          }
        },
        onPlayerAltAction: (ww, Pw, Uw, Fw, Dw, uw) => {
          ! function(ww, Pw, Uw, Fw) {
            if (!Uw || "Mesh" !== ww.getEntityType(Uw)) return !1;
            const Dw = zw[ww.getEntityName(Uw)];
            !!Dw && ww.openShop(Pw, Fw, Dw)
          }(jw, ww, uw, !1)
        }
      }
    }
  },
  66775: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => pw,
      h: () => ow,
      j: () => jw,
      k: () => Lw,
      m: () => Kw
    });
    var Fw = Uw(66783),
      Dw = Uw(66223);
    const uw = .35,
      jw = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      pw = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      ow = [.95, .2, .15];
    class Lw {
      constructor() {
        this.groups = []
      }
      add(ww, Pw, Uw, Dw, uw) {
        let jw = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Fw.d;
        for (const Fw of this.groups)
          if (ew(Fw, Dw, uw)) return Fw.cells.push(ww, Pw, Uw), void Fw.boxes.push(jw);
        this.groups.push({
          rgb: Dw,
          look: uw,
          cells: [ww, Pw, Uw],
          boxes: [jw]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class Kw {
      constructor(ww) {
        this.api = ww, this.shown = []
      }
      show(ww) {
        const Pw = [];
        for (const Uw of ww) {
          const ww = this.shown.findIndex((ww => {
            let {
              group: Pw
            } = ww;
            return ew(Pw, Uw.rgb, Uw.look) && Qw(Pw, Uw)
          })); - 1 === ww ? Pw.push(this.build(Uw)) : (Pw.push(this.shown[ww]), this.shown.splice(ww, 1))
        }
        this.dispose(), this.shown = Pw
      }
      dispose() {
        for (const {
            meshes: ww
          }
          of this.shown)
          for (const Pw of ww) this.api.disposeGameMesh(Pw);
        this.shown = []
      }
      build(ww) {
        const {
          rgb: Pw,
          look: Uw,
          boxes: Fw
        } = ww, jw = [Pw[0] + (1 - Pw[0]) * uw, Pw[1] + (1 - Pw[1]) * uw, Pw[2] + (1 - Pw[2]) * uw], pw = [this.buildMesh(ww.cells, Pw, Uw.alpha, ((ww, Pw, Dw, uw) => {
          tw(ww, Pw, Dw, Fw[uw], Uw.size, !1)
        })), this.buildMesh(ww.cells, jw, Uw.alpha, ((ww, Pw, Dw, uw) => {
          tw(ww, Pw, Dw, Fw[uw], Uw.size, !0)
        }))];
        return Uw.crossed && pw.push(this.buildMesh(ww.cells, Pw, .9, ((ww, Pw, Fw) => {
          (0, Dw.j)(ww, Pw, Fw, Uw.size + .01, .12)
        }))), {
          group: ww,
          meshes: pw
        }
      }
      buildMesh(ww, Pw, Uw, Fw) {
        const Dw = [ww[0], ww[1], ww[2]],
          uw = [],
          jw = [];
        for (let pw = 0; pw < ww.length; pw += 3) Fw(uw, jw, [ww[pw] - Dw[0] + .5, ww[pw + 1] - Dw[1] + .5, ww[pw + 2] - Dw[2] + .5], pw / 3);
        return this.api.createGameMesh({
          positions: uw,
          indices: jw
        }, {
          rgb: [Pw[0], Pw[1], Pw[2]],
          alpha: Uw
        }, Dw)
      }
    }

    function tw(ww, Pw, Uw, Fw, uw, jw) {
      for (let pw = 0; pw < Fw.length; pw += 6) {
        const ow = [0, 0, 0],
          Lw = [0, 0, 0];
        for (let ww = 0; ww < 3; ww++) ow[ww] = Uw[ww] + ((Fw[pw + ww] + Fw[pw + ww + 3]) / 2 - .5) * uw, Lw[ww] = (Fw[pw + ww + 3] - Fw[pw + ww]) * uw;
        (0, Dw.e)(ww, Pw, ow, Lw, jw)
      }
    }

    function ew(ww, Pw, Uw) {
      return ww.rgb[0] === Pw[0] && ww.rgb[1] === Pw[1] && ww.rgb[2] === Pw[2] && ww.look === Uw
    }

    function Qw(ww, Pw) {
      if (ww.cells.length !== Pw.cells.length) return !1;
      for (let Uw = 0; Uw < ww.cells.length; Uw++)
        if (ww.cells[Uw] !== Pw.cells[Uw]) return !1;
      return ww.boxes.every(((ww, Uw) => ww === Pw.boxes[Uw]))
    }
  },
  66406: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => jw,
      f: () => uw
    });
    const Fw = new WeakMap;

    function Dw(ww) {
      let Pw = Fw.get(ww);
      return Pw || (Pw = {
        hidden: ww.hidden,
        x: NaN,
        y: NaN
      }, Fw.set(ww, Pw)), Pw
    }

    function uw(ww, Pw) {
      const Uw = Dw(ww);
      Uw.hidden !== Pw && (Uw.hidden = Pw, ww.hidden = Pw)
    }

    function jw(ww, Pw, Uw) {
      const Fw = Dw(ww);
      Fw.x === Pw && Fw.y === Uw || (Fw.x = Pw, Fw.y = Uw, ww.style.translate = `${Pw}vw ${Uw}vh`)
    }
  },
  66783: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => jw,
      g: () => tw
    });
    var Fw = Uw(12813),
      Dw = Uw(12840),
      uw = Uw(12857);
    const jw = [0, 0, 0, 1, 1, 1],
      pw = (0, Dw.d)([
        [2, 0, 2, 6, 6, 6]
      ]),
      ow = (0, Dw.d)([
        [3, 0, 3, 5, 5, 5]
      ]),
      Lw = (0, Dw.d)([
        [3, 3, 3, 5, 8, 5]
      ]),
      Kw = [0, 1, 2, 3].map((ww => (0, Dw.d)((0, Dw.o)([
        [3, 2, 0, 5, 7, 3]
      ], ww))));

    function tw(ww) {
      const {
        UZ: Pw,
        model: Uw,
        blockModel: Dw,
        meta: tw
      } = Fw.h[ww];
      return void 0 !== Pw ? Pw : "CentreCross" === Uw ? pw : null !== Dw && void 0 !== Dw && Dw.startsWith("torch") ? tw.halfblockPlacement === uw.e.side ? Kw[tw.rot - 1] : tw.halfblockPlacement === uw.e.top ? Lw : ow : jw
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);