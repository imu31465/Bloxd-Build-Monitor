export const id = 27;
export const ids = [27];
export const modules = {
  36654: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => iF,
      h: () => bF,
      l: () => oF,
      n: () => rF,
      r: () => zF
    });
    var KF = IF(83),
      sF = IF(4905),
      AF = IF(3874),
      uF = IF(34);
    const iF = 8,
      bF = "InGameHeaderContainer",
      oF = "TopRightElements";

    function rF(FF) {
      const [cF] = (0, sF.e)(), [IF, AF] = (0, KF.useState)(!1);
      return (0, KF.useLayoutEffect)((() => {
        if (!FF) return;
        const cF = document.querySelector(`.${bF}`),
          IF = document.querySelector(`.${oF}`),
          KF = () => {
            const KF = FF.getBoundingClientRect(),
              sF = cF ? cF.getBoundingClientRect().right : 0,
              uF = IF ? IF.getBoundingClientRect().left : window.innerWidth,
              bF = KF.left < sF + iF,
              oF = KF.right > uF - iF;
            AF(bF || oF)
          };
        KF();
        const sF = new ResizeObserver(KF);
        return sF.observe(FF), cF && sF.observe(cF), IF && sF.observe(IF), () => {
          sF.disconnect()
        }
      }), [FF, cF]), IF
    }
    const GF = `.InGameUi .${bF}`,
      kF = [GF, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      QF = 1e3,
      YF = {
        top: null,
        bottom: null
      };

    function zF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF,
        IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [sF, bF] = (0, KF.useState)(YF), oF = (0, KF.useRef)(null);
      return (0, KF.useLayoutEffect)((() => {
        if (!FF) return;
        const KF = new ResizeObserver((() => {
          YF()
        }));
        KF.observe(FF), cF && cF !== FF && KF.observe(cF);
        let sF = [];

        function rF(FF, cF) {
          bF((IF => IF.top === FF && IF.bottom === cF ? IF : {
            top: FF,
            bottom: cF
          }))
        }

        function YF() {
          var AF, uF, bF;
          const oF = FF.getBoundingClientRect(),
            QF = Math.ceil(oF.bottom),
            YF = function() {
              const FF = kF.map((FF => document.querySelector(FF))).filter((FF => null !== FF));
              for (const cF of FF) sF.includes(cF) || KF.observe(cF);
              for (const cF of sF) FF.includes(cF) || KF.unobserve(cF);
              return sF = FF, FF
            }(),
            zF = YF.filter((FF => {
              const cF = FF.getBoundingClientRect();
              return cF.width > 0 && cF.height > 0 && oF.left < cF.right + iF && oF.right > cF.left - iF
            }));
          if (0 === zF.length && !IF) return void rF(null, QF);
          const BF = YF.find((FF => FF.matches(GF))),
            JF = Math.max(null !== (AF = null === BF || void 0 === BF ? void 0 : BF.getBoundingClientRect().bottom) && void 0 !== AF ? AF : 0, ...zF.map((FF => FF.getBoundingClientRect().bottom))),
            SF = null !== (uF = null === cF || void 0 === cF || null === (bF = cF.offsetParent) || void 0 === bF ? void 0 : bF.getBoundingClientRect().top) && void 0 !== uF ? uF : 0;
          rF(Math.ceil(JF + iF / 2) - Math.round(SF), QF)
        }
        oF.current = YF;
        const zF = setInterval(YF, QF);
        YF(), window.addEventListener("resize", YF);
        const BF = (0, uF.o)(AF.e, YF);
        return () => {
          oF.current = null, KF.disconnect(), clearInterval(zF), window.removeEventListener("resize", YF), BF()
        }
      }), [FF, cF, IF]), (0, KF.useLayoutEffect)((() => {
        var FF;
        null === (FF = oF.current) || void 0 === FF || FF.call(oF)
      }), [sF.top]), sF
    }
  },
  41536: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => bF,
      d: () => uF,
      g: () => iF,
      j: () => oF,
      k: () => GF,
      m: () => kF,
      n: () => rF
    });
    const KF = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      sF = [0, 1, 2, 0, 2, 3],
      AF = [4, 5];

    function uF(FF, cF, IF, KF, sF) {
      for (let uF = 0; uF < 6; uF++) AF.includes(uF) === sF && QF(FF, cF, IF, KF, uF)
    }

    function iF(FF, cF, IF, KF) {
      for (let sF = 0; sF < 6; sF++) QF(FF, cF, IF, KF, sF)
    }

    function bF(FF, cF, IF, KF, sF) {
      for (let AF = 0; AF < 3; AF++) {
        const [uF, bF] = [(AF + 1) % 3, (AF + 2) % 3];
        for (const oF of [-1, 1])
          for (const rF of [-1, 1]) {
            const GF = [IF[0], IF[1], IF[2]];
            GF[uF] += oF * KF[uF] / 2, GF[bF] += rF * KF[bF] / 2;
            const kF = [sF, sF, sF];
            kF[AF] = KF[AF] + sF, iF(FF, cF, GF, kF)
          }
      }
    }

    function oF(FF, cF, IF, AF, uF) {
      for (let iF = 0; iF < 6; iF++)
        for (const bF of [0, 1]) {
          const [oF, rF, GF] = [bF + 2, bF + 1, (bF + 3) % 4], kF = FF.length / 3;
          for (const [cF, sF] of [
              [bF, rF],
              [oF, rF],
              [oF, GF],
              [bF, GF]
            ])
            for (let bF = 0; bF < 3; bF++) {
              const oF = KF[3 * (4 * iF + cF) + bF],
                rF = KF[3 * (4 * iF + sF) + bF];
              FF.push((oF + (rF - oF) * uF) * AF / 2 + IF[bF])
            }
          for (const FF of sF) cF.push(kF + FF)
        }
    }

    function rF(FF, cF, IF) {
      const KF = [cF[0] - FF[0], cF[1] - FF[1], cF[2] - FF[2]],
        sF = [(FF[0] + cF[0]) / 2, (FF[1] + cF[1]) / 2, (FF[2] + cF[2]) / 2],
        AF = [];
      for (let uF = 0; uF < 3; uF++) {
        const iF = (uF + 1) % 3,
          bF = (uF + 2) % 3;
        for (const oF of [FF[iF], cF[iF]])
          for (const rF of [FF[bF], cF[bF]]) {
            const FF = [0, 0, 0],
              cF = [IF, IF, IF];
            FF[uF] = sF[uF], cF[uF] = KF[uF] + IF, FF[iF] = oF, FF[bF] = rF, AF.push([FF, cF])
          }
      }
      return AF
    }

    function GF(FF, cF, IF) {
      const KF = cF[0][0],
        sF = [],
        AF = [];
      for (const [uF, bF] of cF) iF(sF, AF, [uF[0] - KF[0], uF[1] - KF[1], uF[2] - KF[2]], bF);
      return FF.createGameMesh({
        positions: sF,
        indices: AF
      }, IF, KF)
    }

    function kF(FF, cF, IF, KF) {
      const sF = [],
        AF = [];
      for (const [uF, bF, oF, rF, GF, kF] of cF) iF(sF, AF, [rF + .5, GF + .5, kF + .5], [uF, bF, oF]);
      return FF.createGameMesh({
        positions: sF,
        indices: AF
      }, IF, KF)
    }

    function QF(FF, cF, IF, AF, uF) {
      let [iF, bF, oF] = IF, [rF, GF, kF] = AF;
      const QF = FF.length / 3;
      for (let sF = 4 * uF; sF < 4 * uF + 4; sF++) FF.push(KF[3 * sF] * rF / 2 + iF, KF[3 * sF + 1] * GF / 2 + bF, KF[3 * sF + 2] * kF / 2 + oF);
      for (const KF of sF) cF.push(QF + KF)
    }
  },
  42653: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      default: () => dF
    });
    var KF = IF(83),
      sF = IF(3793),
      AF = IF(42658);
    const uF = [1, .62, .05],
      iF = [.35, .45, .55, .65, .55, .45].map((FF => ({
        size: .85,
        alpha: FF,
        crossed: !1
      })));
    class bF {
      constructor(FF) {
        this.api = FF, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new AF.s(FF)
      }
      OG(FF) {
        this.cells = FF, this.shown = "", 0 === FF.length && this.meshes.dispose()
      }
      afterRender(FF) {
        if (0 === this.cells.length) return;
        this.pulseMs += FF;
        const cF = iF[Math.floor(this.pulseMs / 160) % iF.length],
          IF = new AF.o,
          KF = [];
        for (let AF = 0; AF < this.cells.length; AF += 3) {
          const [FF, sF, iF] = [this.cells[AF], this.cells[AF + 1], this.cells[AF + 2]];
          this.api.isBlockInLoadedChunk(FF, sF, iF) && 0 === this.api.getBlockId(FF, sF, iF) && (IF.add(FF, sF, iF, uF, cF), KF.push(FF, sF, iF))
        }
        const sF = `${iF.indexOf(cF)}|${KF.join(",")}`;
        sF !== this.shown && (this.shown = sF, this.meshes.show(IF.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var oF = IF(34),
      rF = IF(41517);
    const GF = "obQuestCardChanged",
      kF = "obBlockPop",
      QF = "obPhaseParty";
    class YF {
      constructor(FF) {
        this.getOneBlockPos = FF, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(FF) {
        null === this.holdTimeout ? (this.card = FF, oF.k.YG(GF, FF, !0), "task" === FF[0] && FF[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const FF = this.pending;
          this.pending = null, null !== FF && this.receiveCard(FF)
        }), 1e3))) : this.pending = FF
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(FF) {
        oF.k.YG(kF, FF, !0)
      }
      receiveParty(FF) {
        oF.k.YG(QF, FF, !0)
      }
      setPointer(FF) {
        this.pointer = FF
      }
      afterRender(FF) {
        const cF = this.pointer;
        if (null === cF) return;
        const IF = this.getOneBlockPos(),
          KF = null === IF ? null : FF.projectWorldPosToViewport([IF[0] + .5, IF[1] + 1.9, IF[2] + .5]),
          sF = null !== KF && KF.x >= 0 && KF.x <= 100 && KF.y >= 0 && KF.y <= 100;
        (0, rF.e)(cF, !sF), sF && (0, rF.d)(cF, Math.round(100 * KF.x) / 100, Math.round(100 * KF.y) / 100)
      }
    }
    var zF = IF(2441),
      BF = IF(1710),
      JF = IF(1393),
      SF = IF(1490);
    let VF = 1;

    function tF() {
      const [FF, cF] = (0, KF.useState)([]), [IF, sF] = (0, KF.useState)(null);
      return (0, BF.e)(kF, (() => {
        const FF = {
          id: VF++,
          driftRem: 6 * (Math.random() - .5)
        };
        cF((cF => [...cF.slice(-4), FF])), setTimeout((() => {
          cF((cF => cF.filter((cF => cF.id !== FF.id))))
        }), 900)
      })), (0, BF.e)(QF, (FF => {
        sF({
          id: VF++,
          wire: FF
        })
      })), (0, SF.jsxs)(SF.Fragment, {
        children: [(0, SF.jsx)("div", {
          className: "OBBlockPops",
          children: FF.map((FF => (0, SF.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${FF.driftRem}rem`
            },
            children: (0, SF.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, FF.id)))
        }), null !== IF && (0, SF.jsx)(pF, {
          wire: IF.wire,
          onDone: () => {
            sF((FF => (null === FF || void 0 === FF ? void 0 : FF.id) === IF.id ? null : FF))
          }
        }, IF.id)]
      })
    }
    const RF = {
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

    function pF(FF) {
      let {
        wire: cF,
        onDone: IF
      } = FF;
      const {
        t: sF
      } = (0, JF.F)(), [AF, uF, iF, bF] = cF, oF = Object.hasOwn(RF, AF) ? sF(RF[AF]) : AF, rF = (0, KF.useRef)(IF);
      return rF.current = IF, (0, KF.useEffect)((() => {
        const FF = setTimeout((() => {
          rF.current()
        }), 5200);
        return () => {
          clearTimeout(FF)
        }
      }), []), (0, SF.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, SF.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((FF, cF) => (0, SF.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * cF % 100 + "%",
              "--ob-confetti-delay": cF % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (cF % 2 === 0 ? 1 : -1)
            }
          }, cF)))
        }), (0, SF.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": uF
          },
          children: [(0, SF.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: sF("oneblockGame:obPartyUnlocked", {
              phase: oF
            })
          }), iF.length > 0 && (0, SF.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, SF.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: sF("oneblockGame:obPartyNewBlocks")
            }), iF.map((FF => (0, SF.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, SF.jsx)(zF.c, {
                itemName: FF,
                amount: 1
              })
            }, FF)))]
          }), bF && (0, SF.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, SF.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, SF.jsx)(zF.c, {
                itemName: "Chest",
                amount: 1
              })
            }), sF("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var fF = IF(1294),
      MF = IF.n(fF),
      eF = IF(36654);
    const DF = {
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

    function LF(FF) {
      let {
        hud: cF
      } = FF;
      const IF = (0, BF.g)(GF, cF.getCard());
      if ("none" === IF[0] || void 0 === DF[IF[1]]) return null;
      const [, KF, sF, AF, uF, iF, bF, oF, rF, kF] = IF;
      return (0, SF.jsxs)(SF.Fragment, {
        children: [(0, SF.jsx)(CF, {
          task: DF[KF],
          progress: sF,
          goal: AF,
          completed: uF,
          mineFirst: iF,
          pickBlockKey: kF,
          plains: "reach_plains" === KF ? null : {
            blocksMined: bF,
            plainsAt: oF
          },
          touch: rF
        }, KF), "mine_1" === KF && 0 === sF && !uF && (0, SF.jsx)(aF, {
          hud: cF
        })]
      })
    }

    function CF(FF) {
      let {
        task: cF,
        progress: IF,
        goal: sF,
        completed: AF,
        mineFirst: uF,
        pickBlockKey: iF,
        plains: bF,
        touch: oF
      } = FF;
      const {
        t: rF
      } = (0, JF.F)(), [GF, kF] = (0, KF.useState)(null), QF = (0, eF.n)(GF);
      let YF = rF(oF && cF.touchKey ? cF.touchKey : cF.key);
      return null !== iF ? YF = rF("oneblockGame:obPickABlock", {
        key: iF
      }) : uF > 0 && (YF = rF("oneblockGame:obMineFirst", {
        count: uF
      })), (0, SF.jsx)("div", {
        className: MF()("OBQuestCardContainer", {
          Below: QF
        }),
        children: (0, SF.jsxs)("div", {
          ref: kF,
          className: MF()("OBQuestCard", {
            Completed: AF,
            Short: uF > 0 || null !== iF
          }),
          role: "status",
          children: [(0, SF.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, SF.jsx)(zF.c, {
              itemName: cF.icon,
              amount: 1
            }), AF && (0, SF.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, SF.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, SF.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: YF
            }), sF > 1 && (0, SF.jsx)(xF, {
              className: "OBQuestCardTaskBar",
              progress: IF,
              goal: sF
            }), null !== bF && bF.blocksMined < bF.plainsAt && (0, SF.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, SF.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: rF("oneblockGame:obCardPlainsIn", {
                  count: bF.plainsAt - bF.blocksMined
                })
              }), (0, SF.jsx)(xF, {
                className: "OBQuestCardPlainsBar",
                progress: bF.blocksMined,
                goal: bF.plainsAt,
                hideCount: !0
              })]
            })]
          }), AF && (0, SF.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function xF(FF) {
      let {
        className: cF,
        progress: IF,
        goal: KF,
        hideCount: sF = !1
      } = FF;
      const AF = Math.min(IF, KF);
      return (0, SF.jsxs)("div", {
        className: MF()("OBQuestCardBar", cF),
        children: [(0, SF.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": KF,
          "aria-valuenow": AF,
          children: (0, SF.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${KF>0?AF/KF:0})`
            }
          })
        }), !sF && (0, SF.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [AF, "/", KF]
        })]
      })
    }

    function aF(FF) {
      let {
        hud: cF
      } = FF;
      return (0, SF.jsx)("div", {
        ref: FF => {
          cF.setPointer(FF)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, SF.jsx)("span", {
          className: "OBBlockPointerArrow"
        })
      })
    }
    const qF = {
      Maverick: "Portal Config",
      "Bling Bling": "Bank",
      Fred: "Farmer",
      Spencer: "Painter's Guild",
      Lorenzo: "Monster Hunter's Guild",
      Gill: "Farmer's Guild",
      Wren: "Travelling Trader"
    };
    const PF = 6400;

    function TF(FF, cF) {
      const IF = Math.ceil((FF - 3200) / PF);
      if (IF !== Math.ceil((cF - 3200) / PF) || IF <= 0) return null;
      const KF = IF * PF + 6;
      return [KF, 10, KF]
    }
    const dF = function(FF, cF, IF, AF) {
      let uF, {
          localPlayerId: iF
        } = AF,
        oF = [],
        rF = null,
        GF = null;
      const kF = new YF((() => {
        const FF = uF.getPositionView(iF);
        return null === FF ? null : TF(FF[0], FF[2])
      }));
      return {
        onCreate: FF => {
          uF = FF, rF = new bF(uF), GF = (0, sF.Y)((0, KF.createElement)(KF.Fragment, null, (0, KF.createElement)(LF, {
            hud: kF
          }), (0, KF.createElement)(tF)))
        },
        onClose: () => {
          var FF, cF;
          null === (FF = GF) || void 0 === FF || FF(), kF.dispose(), null === (cF = rF) || void 0 === cF || cF.dispose(), rF = null
        },
        onReceivedMessageFromServer: (FF, cF) => {
          if ("oneBlockNextBlocks" === FF) oF = cF.blocks.map((FF => uF.blockNameToBlockId(FF)));
          else if ("obQuestCard" === FF) kF.receiveCard(cF);
          else if ("obGhostLedge" === FF) {
            var IF;
            null === (IF = rF) || void 0 === IF || IF.OG(cF)
          } else "obBlockPop" === FF ? kF.receivePop(cF) : "obPhaseParty" === FF && kF.receiveParty(cF)
        },
        onAfterRender: (FF, cF) => {
          var IF;
          null === (IF = rF) || void 0 === IF || IF.afterRender(FF), kF.afterRender(cF)
        },
        mG: () => {
          if (0 === oF.length) return;
          const FF = uF.getPositionView(iF),
            cF = TF(FF[0], FF[2]);
          if (!cF) return;
          const [IF, KF, sF] = cF;
          if (uF.isBlockInLoadedChunk(IF, KF, sF) && 0 === uF.getBlockId(IF, KF, sF)) {
            const FF = oF.shift();
            uF.setBlockId(IF, KF, sF, FF)
          }
        },
        onPlayerAltAction: (FF, cF, IF, KF, sF, AF) => {
          ! function(FF, cF, IF, KF) {
            if (!IF || "Mesh" !== FF.getEntityType(IF)) return !1;
            const sF = qF[FF.getEntityName(IF)];
            !!sF && FF.openShop(cF, KF, sF)
          }(uF, FF, AF, !1)
        }
      }
    }
  },
  42658: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => iF,
      i: () => bF,
      l: () => uF,
      o: () => oF,
      s: () => rF
    });
    var KF = IF(42666),
      sF = IF(41536);
    const AF = .35,
      uF = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      iF = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      bF = [.95, .2, .15];
    class oF {
      constructor() {
        this.groups = []
      }
      add(FF, cF, IF, sF, AF) {
        let uF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : KF.e;
        for (const KF of this.groups)
          if (kF(KF, sF, AF)) return KF.cells.push(FF, cF, IF), void KF.boxes.push(uF);
        this.groups.push({
          rgb: sF,
          look: AF,
          cells: [FF, cF, IF],
          boxes: [uF]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class rF {
      constructor(FF) {
        this.api = FF, this.shown = []
      }
      show(FF) {
        const cF = [];
        for (const IF of FF) {
          const FF = this.shown.findIndex((FF => {
            let {
              group: cF
            } = FF;
            return kF(cF, IF.rgb, IF.look) && QF(cF, IF)
          })); - 1 === FF ? cF.push(this.build(IF)) : (cF.push(this.shown[FF]), this.shown.splice(FF, 1))
        }
        this.dispose(), this.shown = cF
      }
      dispose() {
        for (const {
            meshes: FF
          }
          of this.shown)
          for (const cF of FF) this.api.disposeGameMesh(cF);
        this.shown = []
      }
      build(FF) {
        const {
          rgb: cF,
          look: IF,
          boxes: KF
        } = FF, uF = [cF[0] + (1 - cF[0]) * AF, cF[1] + (1 - cF[1]) * AF, cF[2] + (1 - cF[2]) * AF], iF = [this.buildMesh(FF.cells, cF, IF.alpha, ((FF, cF, sF, AF) => {
          GF(FF, cF, sF, KF[AF], IF.size, !1)
        })), this.buildMesh(FF.cells, uF, IF.alpha, ((FF, cF, sF, AF) => {
          GF(FF, cF, sF, KF[AF], IF.size, !0)
        }))];
        return IF.crossed && iF.push(this.buildMesh(FF.cells, cF, .9, ((FF, cF, KF) => {
          (0, sF.j)(FF, cF, KF, IF.size + .01, .12)
        }))), {
          group: FF,
          meshes: iF
        }
      }
      buildMesh(FF, cF, IF, KF) {
        const sF = [FF[0], FF[1], FF[2]],
          AF = [],
          uF = [];
        for (let iF = 0; iF < FF.length; iF += 3) KF(AF, uF, [FF[iF] - sF[0] + .5, FF[iF + 1] - sF[1] + .5, FF[iF + 2] - sF[2] + .5], iF / 3);
        return this.api.createGameMesh({
          positions: AF,
          indices: uF
        }, {
          rgb: [cF[0], cF[1], cF[2]],
          alpha: IF
        }, sF)
      }
    }

    function GF(FF, cF, IF, KF, AF, uF) {
      for (let iF = 0; iF < KF.length; iF += 6) {
        const bF = [0, 0, 0],
          oF = [0, 0, 0];
        for (let FF = 0; FF < 3; FF++) bF[FF] = IF[FF] + ((KF[iF + FF] + KF[iF + FF + 3]) / 2 - .5) * AF, oF[FF] = (KF[iF + FF + 3] - KF[iF + FF]) * AF;
        (0, sF.d)(FF, cF, bF, oF, uF)
      }
    }

    function kF(FF, cF, IF) {
      return FF.rgb[0] === cF[0] && FF.rgb[1] === cF[1] && FF.rgb[2] === cF[2] && FF.look === IF
    }

    function QF(FF, cF) {
      if (FF.cells.length !== cF.cells.length) return !1;
      for (let IF = 0; IF < FF.cells.length; IF++)
        if (FF.cells[IF] !== cF.cells[IF]) return !1;
      return FF.boxes.every(((FF, IF) => FF === cF.boxes[IF]))
    }
  },
  41517: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => uF,
      e: () => AF
    });
    const KF = new WeakMap;

    function sF(FF) {
      let cF = KF.get(FF);
      return cF || (cF = {
        hidden: FF.hidden,
        x: NaN,
        y: NaN
      }, KF.set(FF, cF)), cF
    }

    function AF(FF, cF) {
      const IF = sF(FF);
      IF.hidden !== cF && (IF.hidden = cF, FF.hidden = cF)
    }

    function uF(FF, cF, IF) {
      const KF = sF(FF);
      KF.x === cF && KF.y === IF || (KF.x = cF, KF.y = IF, FF.style.translate = `${cF}vw ${IF}vh`)
    }
  },
  42666: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => uF,
      f: () => GF
    });
    var KF = IF(11284),
      sF = IF(11315),
      AF = IF(11338);
    const uF = [0, 0, 0, 1, 1, 1],
      iF = (0, sF.e)([
        [2, 0, 2, 6, 6, 6]
      ]),
      bF = (0, sF.e)([
        [3, 0, 3, 5, 5, 5]
      ]),
      oF = (0, sF.e)([
        [3, 3, 3, 5, 8, 5]
      ]),
      rF = [0, 1, 2, 3].map((FF => (0, sF.e)((0, sF.q)([
        [3, 2, 0, 5, 7, 3]
      ], FF))));

    function GF(FF) {
      const {
        aB: cF,
        model: IF,
        blockModel: sF,
        meta: GF
      } = KF.g[FF];
      return void 0 !== cF ? cF : "CentreCross" === IF ? iF : null !== sF && void 0 !== sF && sF.startsWith("torch") ? GF.halfblockPlacement === AF.c.side ? rF[GF.rot - 1] : GF.halfblockPlacement === AF.c.top ? oF : bF : uF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);